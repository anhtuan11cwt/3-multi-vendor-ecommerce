import { NextResponse } from "next/server";
import { deleteCloudinaryImages } from "@/lib/cloudinary";
import db from "@/lib/db";
import { sendMail } from "@/lib/mailer";
import { farmerUpdateSchema } from "@/lib/validations/farmer";

export async function GET(_request, { params }) {
  try {
    const { id } = await params;

    const farmer = await db.user.findUnique({
      include: { farmerProfile: true },
      where: { id },
    });

    if (!farmer) {
      return NextResponse.json(
        { message: "Không tìm thấy nông dân" },
        { status: 404 },
      );
    }

    return NextResponse.json(farmer);
  } catch (error) {
    return NextResponse.json(
      { error: error.message, message: "Không thể lấy nông dân" },
      { status: 500 },
    );
  }
}

// Cập nhật hồ sơ nông dân theo userId (id trong route)
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Duyệt/từ chối tài khoản nông dân: cập nhật User.status và
    // emailVerified (chỉ xử lý approval, không đụng tới hồ sơ)
    if (Object.hasOwn(body, "status")) {
      const { status, emailVerified } = body;

      if (typeof status !== "boolean") {
        return NextResponse.json(
          { message: "Trạng thái không hợp lệ", status: 400 },
          { status: 400 },
        );
      }

      const existingUser = await db.user.findUnique({
        include: { farmerProfile: { select: { userId: true } } },
        where: { id },
      });

      if (!existingUser) {
        return NextResponse.json(
          { message: "Không tìm thấy nông dân", status: 404 },
          { status: 404 },
        );
      }

      const updatedUser = await db.user.update({
        data: {
          emailVerified:
            typeof emailVerified === "boolean"
              ? emailVerified
              : status
                ? true
                : existingUser.emailVerified,
          status,
        },
        where: { id },
      });

      // Đồng bộ FarmerProfile.isActive với User.status để 2 cột
      // trạng thái trong bảng không mâu thuẫn nhau
      if (existingUser.farmerProfile) {
        await db.farmerProfile.update({
          data: { isActive: status },
          where: { userId: id },
        });
      }

      // Gửi email thông báo duyệt/từ chối — chỉ khi trạng thái thực sự đổi
      // để tránh gửi lặp mỗi lần bấm lưu cùng trạng thái.
      // Lỗi email chỉ log, không làm hỏng response duyệt.
      if (existingUser.status !== status) {
        try {
          await sendMail({
            description: status
              ? "Tài khoản nông dân của bạn đã được quản trị viên phê duyệt. Bạn có thể đăng nhập và bắt đầu quản lý cửa hàng ngay bây giờ:"
              : "Rất tiếc, hồ sơ nông dân của bạn chưa được phê duyệt. Bạn có thể gửi yêu cầu hỗ trợ để được giải đáp thêm:",
            linkText: status ? "Đi đến bảng điều khiển" : "Gửi yêu cầu hỗ trợ",
            name: existingUser.name,
            redirectUrl: status ? "/dashboard" : "/dashboard/support",
            subject: status
              ? "Tài khoản nông dân đã được phê duyệt"
              : "Hồ sơ nông dân chưa được phê duyệt",
            to: existingUser.email,
          });
          console.log("Đã gửi email thông báo duyệt:", existingUser.id);
        } catch (mailError) {
          console.log(
            "Không thể gửi email thông báo duyệt:",
            mailError.message,
          );
        }
      }

      console.log("Đã cập nhật trạng thái nông dân:", updatedUser.id);

      return NextResponse.json({
        data: updatedUser,
        message: "Cập nhật trạng thái nông dân thành công",
      });
    }

    const parsed = farmerUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          data: null,
          errors: parsed.error.flatten().fieldErrors,
          message: "Dữ liệu không hợp lệ",
          status: 400,
        },
        { status: 400 },
      );
    }

    const existingUser = await db.user.findUnique({
      include: { farmerProfile: true },
      where: { id },
    });

    if (!existingUser?.farmerProfile) {
      return NextResponse.json(
        { message: "Không tìm thấy hồ sơ nông dân", status: 404 },
        { status: 404 },
      );
    }

    const data = parsed.data;

    // Chỉ cập nhật những trường thực sự có trong nội dung yêu cầu
    const provided = (key) => Object.hasOwn(body, key);
    const updateData = {};

    if (provided("contactPerson")) {
      updateData.contactPerson = data.contactPerson || null;
    }
    if (provided("contactPersonPhone")) {
      updateData.contactPersonPhone = data.contactPersonPhone || null;
    }
    if (provided("fullName")) {
      updateData.fullName = data.fullName || null;
    }
    if (provided("landSize")) {
      updateData.landSize = data.landSize ? Number(data.landSize) : null;
    }
    if (provided("mainCrop")) {
      updateData.mainCrop = data.mainCrop || null;
    }
    if (provided("notes")) {
      updateData.notes = data.notes || null;
    }
    if (provided("paymentTerms")) {
      updateData.paymentTerms = data.paymentTerms || null;
    }
    if (provided("phone")) {
      updateData.phone = data.phone || null;
    }
    if (provided("physicalAddress")) {
      updateData.physicalAddress = data.physicalAddress || null;
    }
    if (provided("products")) {
      updateData.products = data.products ?? [];
    }
    if (provided("profileImageUrl")) {
      updateData.profileImageUrl = data.profileImageUrl || null;
    }
    if (provided("isActive")) {
      updateData.isActive = data.isActive ?? false;
    }

    const updatedProfile = await db.farmerProfile.update({
      data: updateData,
      where: { userId: id },
    });

    if (provided("fullName") && data.fullName) {
      await db.user.update({ data: { name: data.fullName }, where: { id } });
    }

    return NextResponse.json({
      data: updatedProfile,
      message: "Cập nhật hồ sơ nông dân thành công",
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: error.message,
        message: "Không thể cập nhật hồ sơ nông dân",
        status: 500,
      },
      { status: 500 },
    );
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = await params;

    const existingUser = await db.user.findUnique({
      include: { farmerProfile: true },
      where: { id },
    });

    if (!existingUser) {
      return NextResponse.json(
        { message: "Không tìm thấy nông dân" },
        { status: 404 },
      );
    }

    const profile = existingUser.farmerProfile;
    const imageUrls = [];

    if (profile) {
      const products = await db.product.findMany({
        select: { imageUrl: true },
        where: { farmerId: profile.id },
      });

      await db.product.deleteMany({ where: { farmerId: profile.id } });

      const deletedProfile = await db.farmerProfile.delete({
        where: { id: profile.id },
      });

      imageUrls.push(deletedProfile.profileImageUrl);
      imageUrls.push(...products.map((product) => product.imageUrl));
    }

    const deletedUser = await db.user.delete({ where: { id } });

    await deleteCloudinaryImages(imageUrls);

    console.log("Đã xóa nông dân:", deletedUser.id);

    return NextResponse.json(deletedUser);
  } catch (error) {
    return NextResponse.json(
      { error: error.message, message: "Không thể xóa nông dân" },
      { status: 500 },
    );
  }
}
