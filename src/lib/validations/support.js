import { z } from "zod";

// Tiêu đề yêu cầu hỗ trợ
export const subjectSchema = z
  .string()
  .trim()
  .min(5, "Tiêu đề tối thiểu 5 ký tự")
  .max(200, "Tiêu đề tối đa 200 ký tự");

// Nội dung tin nhắn / yêu cầu hỗ trợ
export const messageContentSchema = z
  .string()
  .trim()
  .min(1, "Nội dung không được để trống")
  .max(5000, "Nội dung tối đa 5000 ký tự");

// Nông dân tạo yêu cầu mới: tiêu đề + tin nhắn đầu tiên
export const ticketCreateSchema = z.object({
  message: messageContentSchema,
  subject: subjectSchema,
});

// Thêm tin nhắn vào yêu cầu hỗ trợ (trả lời)
export const ticketReplySchema = z.object({
  content: messageContentSchema,
});

// Đóng / mở yêu cầu hỗ trợ
export const ticketStatusSchema = z.object({
  status: z.enum(["OPEN", "CLOSED"], { error: "Trạng thái không hợp lệ" }),
});
