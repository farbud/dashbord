"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", revenue: 4000, users: 2400 },
  { month: "Feb", revenue: 3000, users: 1398 },
  { month: "Mar", revenue: 5000, users: 2800 },
  { month: "Apr", revenue: 4780, users: 3908 },
  { month: "May", revenue: 5890, users: 4800 },
  { month: "Jun", revenue: 6490, users: 5000 },
  { month: "Jul", revenue: 7000, users: 5200 },
];

export default function RevenueBarChart() {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow mt-8">
      <h2 className="text-lg font-semibold mb-4">Revenue vs New Users</h2>

      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="revenue" fill="#3b82f6" name="Revenue ($)" />
            <Bar dataKey="users" fill="#10b981" name="New Users" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
