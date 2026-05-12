import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const MONTHS = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function SalesChart({ data = [] }) {
  const chartData = data.map((d) => ({
    name: `${MONTHS[d.month] || d.month} ${d.year}`,
    sales: d.total ?? 0,
    orders: d.orders ?? 0,
  }));

  if (!chartData.length) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-neutral-200 text-sm text-neutral-500">
        No sales data for this period yet.
      </div>
    );
  }

  return (
    <div className="h-72 w-full rounded-2xl border border-neutral-200 bg-white p-4">
      <p className="mb-2 text-sm font-semibold text-neutral-900">Monthly sales (last 6 months)</p>
      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
          <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#737373" />
          <YAxis tick={{ fontSize: 11 }} stroke="#737373" tickFormatter={(v) => `$${v}`} />
          <Tooltip
            formatter={(value) => [`$${Number(value).toFixed(2)}`, "Revenue"]}
            contentStyle={{ borderRadius: "12px", border: "1px solid #e5e5e5" }}
          />
          <Line type="monotone" dataKey="sales" stroke="#f97316" strokeWidth={2} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
