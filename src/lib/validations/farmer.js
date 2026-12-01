import { z } from "zod";
import { vietnamesePhoneSchema } from "./common";

const fullNameSchema = z
  .string({ error: "Họ tên không hợp lệ" })
  .trim()
  .min(1, "Họ tên không được để trống")
  .max(100, "Họ tên tối đa 100 ký tự")
  .regex(
    /^(?:[a-zA-ZÀ-ỹ]|Đ)+(?:\s+(?:[a-zA-ZÀ-ỹ]|Đ)+)*$/,
    "Họ tên chỉ được chứa chữ cái và khoảng trắng giữa các từ",
  );

export const farmerSchema = z.object({
  contactPerson: z.string().trim().optional(),
  contactPersonPhone: z.string().trim().optional(),
  email: z
    .string()
    .trim()
    .email("Email không hợp lệ")
    .optional()
    .or(z.literal("")),
  fullName: fullNameSchema,
  isActive: z.boolean().default(false),
  landSize: z.coerce
    .number()
    .positive("Diện tích phải lớn hơn 0")
    .optional()
    .or(z.nan()),
  mainCrop: z.string().trim().optional(),
  notes: z.string().trim().optional(),
  paymentTerms: z.string().trim().optional(),
  phone: vietnamesePhoneSchema,
  physicalAddress: z.string().trim().optional(),
  products: z.array(z.string().trim()).default([]),
  profileImageUrl: z.string().trim().optional(),
});

export const farmerApiSchema = farmerSchema.extend({
  code: z.string().min(1, "Mã nông dân không hợp lệ"),
  // userId có thể bỏ qua: API sẽ tự tạo tài khoản farmer mới
  userId: z.string().min(1, "User ID không hợp lệ").optional(),
});

// Dùng cho PUT: mọi trường đều không bắt buộc
export const farmerUpdateSchema = farmerSchema.partial();
