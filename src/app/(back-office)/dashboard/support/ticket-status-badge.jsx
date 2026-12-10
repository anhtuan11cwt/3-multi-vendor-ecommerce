// Nhãn trạng thái yêu cầu hỗ trợ — dùng chung cho danh sách và trang chi tiết
const styles = {
  ANSWERED: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  CLOSED: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
  OPEN: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300",
};

const labels = {
  ANSWERED: "Đã trả lời",
  CLOSED: "Đã đóng",
  OPEN: "Chờ trả lời",
};

export default function TicketStatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-medium text-xs ${styles[status] ?? styles.CLOSED}`}
    >
      {labels[status] ?? status}
    </span>
  );
}
