import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  isPositive?: boolean;
}

export default function StatCard({
  title,
  value,
  change,
  isPositive = true,
}: StatCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition-all">
      <p className="text-gray-500 text-sm">{title}</p>
      <h3 className="text-2xl font-semibold mt-2">{value}</h3>

      <div
        className={`flex items-center gap-2 mt-2 text-sm font-medium ${
          isPositive ? "text-green-600" : "text-red-600"
        }`}
      >
        {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        <span>{change}</span>
      </div>
    </div>
  );
}
