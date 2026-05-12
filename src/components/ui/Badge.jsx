const styles = {
  Pending: "bg-amber-100 text-amber-900",
  Processing: "bg-sky-100 text-sky-900",
  Shipped: "bg-violet-100 text-violet-900",
  Delivered: "bg-emerald-100 text-emerald-900",
  Cancelled: "bg-red-100 text-red-900",
  default: "bg-neutral-100 text-neutral-800",
};

export default function Badge({ children, status }) {
  const key = status && styles[status] ? status : "default";
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[key]}`}
    >
      {children}
    </span>
  );
}
