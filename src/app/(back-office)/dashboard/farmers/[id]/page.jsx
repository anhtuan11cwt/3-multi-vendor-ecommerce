import { ArrowLeft, Download, Eye, Pencil, Sprout } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import db from "@/lib/db";
import { getRoleLabel } from "@/lib/role-labels";

const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

function formatDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("vi-VN");
}

function formatLandSize(value) {
  if (value === null || value === undefined || value === "") return "—";
  return `${value} ha`;
}

function Field({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="mb-1 text-slate-500 text-xs dark:text-slate-400">{label}</p>
      <p className="break-words font-medium text-slate-700 text-sm dark:text-slate-200">
        {value || "—"}
      </p>
    </div>
  );
}

function StatusBadge({ active, children }) {
  return (
    <span
      className={`inline-flex w-fit items-center rounded-full px-3 py-1 font-medium text-xs max-[319px]:px-2.5 ${
        active
          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
          : "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300"
      }`}
    >
      {children}
    </span>
  );
}

function NotFoundState({ message }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-8 text-center sm:px-4 sm:py-10 dark:border-slate-700 dark:bg-slate-800">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400">
        <Sprout size={28} />
      </span>
      <p className="font-medium text-slate-700 text-sm dark:text-slate-300">
        {message}
      </p>
      <Link
        className="rounded-lg bg-lime-600 px-5 py-2.5 font-medium text-sm text-white transition-colors hover:bg-lime-700 max-[319px]:px-4"
        href="/dashboard/farmers"
      >
        Quay lại danh sách nông dân
      </Link>
    </div>
  );
}

export default async function FarmerDetailPage({ params }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center max-[319px]:p-5 dark:border-slate-700 dark:bg-slate-800">
        <p className="text-slate-600 text-sm dark:text-slate-400">
          Vui lòng đăng nhập để xem hồ sơ nông dân.
        </p>
      </div>
    );
  }

  if (!OBJECT_ID_REGEX.test(id)) {
    return <NotFoundState message="Không tìm thấy nông dân" />;
  }

  const farmer = await db.user.findUnique({
    include: { farmerProfile: true },
    where: { id },
  });

  if (farmer?.role !== "FARMER") {
    return <NotFoundState message="Không tìm thấy nông dân" />;
  }

  const profile = farmer.farmerProfile;
  const profileImageUrl = profile?.profileImageUrl;

  return (
    <div className="space-y-4 max-[319px]:space-y-3 sm:space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <Link
            className="mb-2 inline-flex items-center gap-1 text-lime-600 text-sm hover:text-lime-700"
            href="/dashboard/farmers"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại danh sách
          </Link>
          <h1 className="min-w-0 break-words font-bold text-slate-800 text-xl max-[319px]:text-lg sm:text-2xl dark:text-slate-100">
            {profile?.fullName ?? farmer.name ?? "Hồ sơ nông dân"}
          </h1>
          <p className="break-words text-slate-500 text-sm dark:text-slate-400">
            {farmer.email}
            {profile?.code ? ` — Mã: ${profile.code}` : ""}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2 max-[319px]:gap-1.5">
          <StatusBadge active={farmer.status}>
            {farmer.status ? "Đã phê duyệt" : "Chờ duyệt"}
          </StatusBadge>
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 font-medium text-xs max-[319px]:px-2.5 ${
              profile?.isActive
                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
            }`}
          >
            {profile?.isActive ? "Hoạt động" : "Không hoạt động"}
          </span>
        </div>
      </div>

      {/* Thông tin tài khoản */}
      <section className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm max-[319px]:p-2.5 sm:p-4 dark:border-slate-700 dark:bg-slate-800">
        <p className="mb-3 font-medium text-slate-800 text-sm dark:text-slate-100">
          Thông tin tài khoản
        </p>
        <div className="grid grid-cols-1 gap-x-4 gap-y-3 max-[319px]:gap-x-3 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Họ và tên" value={farmer.name} />
          <Field label="Email" value={farmer.email} />
          <Field label="Vai trò" value={getRoleLabel(farmer.role)} />
          <Field label="Gói dịch vụ" value={farmer.plan} />
          <Field
            label="Xác minh email"
            value={farmer.emailVerified ? "Đã xác minh" : "Chưa xác minh"}
          />
          <Field label="Ngày tạo" value={formatDate(farmer.createdAt)} />
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Hồ sơ onboarding */}
        <section className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4 lg:col-span-2 dark:border-slate-700 dark:bg-slate-800">
          <p className="mb-3 font-medium text-slate-800 text-sm dark:text-slate-100">
            Hồ sơ nông dân đã nộp
          </p>
          {profile ? (
            <div className="grid grid-cols-1 gap-x-4 gap-y-3 max-[319px]:gap-x-3 sm:grid-cols-2">
              <Field label="Họ và tên" value={profile.fullName} />
              <Field label="Mã nông dân" value={profile.code} />
              <Field label="Số điện thoại" value={profile.phone} />
              <Field label="Địa chỉ" value={profile.physicalAddress} />
              <Field label="Người liên hệ" value={profile.contactPerson} />
              <Field
                label="SĐT người liên hệ"
                value={profile.contactPersonPhone}
              />
              <Field
                label="Diện tích đất"
                value={formatLandSize(profile.landSize)}
              />
              <Field label="Cây trồng chính" value={profile.mainCrop} />
              <div className="sm:col-span-2">
                <Field
                  label="Điều khoản thanh toán"
                  value={profile.paymentTerms}
                />
              </div>
              <div className="sm:col-span-2">
                <Field label="Ghi chú" value={profile.notes} />
              </div>
            </div>
          ) : (
            <p className="text-slate-500 text-sm dark:text-slate-400">
              Nông dân chưa hoàn thành hồ sơ onboarding.
            </p>
          )}
        </section>

        {/* Tài liệu / ảnh đại diện trang trại */}
        <section className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm max-[319px]:p-2.5 sm:p-4 dark:border-slate-700 dark:bg-slate-800">
          <p className="mb-3 font-medium text-slate-800 text-sm dark:text-slate-100">
            Tài liệu đã nộp
          </p>
          {profileImageUrl ? (
            <div className="space-y-3">
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-700">
                <Image
                  alt="Ảnh đại diện trang trại"
                  className="object-cover"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  src={profileImageUrl}
                />
              </div>
              <p className="break-all text-slate-500 text-xs dark:text-slate-400">
                Ảnh đại diện trang trại
              </p>
              <div className="flex flex-col gap-2">
                <a
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 font-medium text-slate-600 text-sm transition-colors hover:border-slate-400 hover:text-slate-800 max-[319px]:px-3 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-slate-100"
                  href={profileImageUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  <Eye className="h-4 w-4" />
                  Xem tài liệu
                </a>
                <a
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-lime-600 px-4 py-2 font-medium text-sm text-white transition-colors hover:bg-lime-700 max-[319px]:px-3"
                  download
                  href={profileImageUrl}
                >
                  <Download className="h-4 w-4" />
                  Tải xuống
                </a>
              </div>
            </div>
          ) : (
            <p className="text-slate-500 text-sm dark:text-slate-400">
              Nông dân chưa tải lên tài liệu nào.
            </p>
          )}
        </section>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Link
          className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-center font-medium text-slate-600 text-sm transition-colors hover:border-slate-400 hover:text-slate-800 max-[319px]:w-full max-[319px]:px-3 sm:px-6 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-slate-100"
          href="/dashboard/farmers"
        >
          Quay lại danh sách
        </Link>
        <Link
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-lime-600 px-4 py-2.5 font-medium text-sm text-white transition-colors hover:bg-lime-700 max-[319px]:w-full max-[319px]:px-3 sm:px-6"
          href={`/dashboard/farmers/update/${farmer.id}`}
        >
          <Pencil className="h-4 w-4" />
          Chỉnh sửa hồ sơ
        </Link>
      </div>
    </div>
  );
}
