// Nhãn tiếng Việt cho các vai trò người dùng
export const ROLE_LABELS = {
  ADMIN: "Quản trị viên",
  FARMER: "Nông dân",
  MODERATOR: "Điều hành viên",
  USER: "Khách hàng",
};

// Trả về nhãn tiếng Việt, fallback "Không xác định"
export function getRoleLabel(role) {
  return ROLE_LABELS[role] ?? "Không xác định";
}
