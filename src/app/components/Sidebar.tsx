"use client";
import { useState } from "react";
import { Home, BarChart3, Settings } from "lucide-react";

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: <Home size={20} /> },
    { name: "Analytics", icon: <BarChart3 size={20} /> },
    { name: "Settings", icon: <Settings size={20} /> },
  ];

  return (
    <div className="bg-gray-900 text-white w-64 h-screen p-5 flex flex-col">
      <h2 className="text-2xl font-bold mb-10">My Dashboard</h2>
      <ul className="space-y-4">
        {menuItems.map((item) => (
          <li
            key={item.name}
            className={`flex items-center gap-3 cursor-pointer px-3 py-2 rounded-xl transition-all ${
              active === item.name ? "bg-gray-700" : "hover:bg-gray-800"
            }`}
            onClick={() => setActive(item.name)}
          >
            {item.icon}
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
