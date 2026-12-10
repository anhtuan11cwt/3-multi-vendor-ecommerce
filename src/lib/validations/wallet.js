import { z } from "zod";

// Nông dân gửi yêu cầu rút tiền
export const withdrawalSchema = z.object({
  amount: z.coerce
    .number({ error: "Số tiền không hợp lệ" })
    .positive("Số tiền phải lớn hơn 0"),
  note: z
    .string()
    .trim()
    .max(500, "Ghi chú tối đa 500 ký tự")
    .optional()
    .or(z.literal("")),
});

// Quản trị viên duyệt / từ chối yêu cầu rút tiền
export const withdrawalReviewSchema = z.object({
  note: z
    .string()
    .trim()
    .max(500, "Ghi chú tối đa 500 ký tự")
    .optional()
    .or(z.literal("")),
  status: z.enum(["APPROVED", "REJECTED"], {
    error: "Trạng thái không hợp lệ",
  }),
});
