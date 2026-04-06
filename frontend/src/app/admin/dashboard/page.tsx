'use client';
import { useEffect, useState } from 'react';

// ==============================
// 👤 Muhammad Faris Alfaqih (Dashboard)
// ==============================
// PBI #1: Melihat total event
// PBI #2: Melihat jumlah relawan
// PBI #3: Melihat total sampah
// PBI #17: Enhancement dashboard

export default function DashboardPage() {
  const [data, setData] = useState({ totalEvents: 0, totalVolunteers: 0, totalTrashKg: 0 });

  useEffect(() => {
    // Mocking fetch request to /api/dashboard/summary
    // fetch('/api/dashboard/summary').then(res => res.json()).then(data => setData(data.data));
    setData({
      totalEvents: 24,
      totalVolunteers: 150,
      totalTrashKg: 12500,
    });
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-500">
          <h2 className="text-gray-500 text-sm font-semibold">TOTAL EVENT</h2>
          <p className="text-4xl font-bold text-gray-800">{data.totalEvents}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-green-500">
          <h2 className="text-gray-500 text-sm font-semibold">TOTAL RELAWAN</h2>
          <p className="text-4xl font-bold text-gray-800">{data.totalVolunteers}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-red-500">
          <h2 className="text-gray-500 text-sm font-semibold">TOTAL SAMPAH (KG)</h2>
          <p className="text-4xl font-bold text-gray-800">{data.totalTrashKg}</p>
        </div>
      </div>
    </div>
  );
}
