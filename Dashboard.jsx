

import { useState, useEffect } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";

export default function Dashboard() {
  const [data, setData] = useState([]);

  // Replace with your channel details
  const CHANNEL_ID = "3033303";
  const READ_API_KEY = "8I9IH5WOOU2VANQO"; // optional, if private channel

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(
          `https://api.thingspeak.com/channels/3033303/feeds.json?results=10&api_key=8I9IH5WOOU2VANQO&result=10`
        );
        const json = await res.json();

        // Convert ThingSpeak feeds → chart data
        const formatted = json.feeds.map((entry, i) => ({
          name: `Entry ${i + 1}`,
          temp: parseFloat(entry.field1),   // assume field1 = Temperature
          heart: parseFloat(entry.field2),  // assume field2 = Heart Rate
        }));

        setData(formatted);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    }

    fetchData();

    // Refresh every 15 sec
    const interval = setInterval(fetchData, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-green-700">📊 Dashboard</h1>
      <p className="text-gray-600">Real-time cattle health monitoring overview.</p>

      {/* Cards (last entry values) */}
      {data.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white shadow rounded-lg">
            <h2 className="text-xl font-bold text-green-600">🌡 Temperature</h2>
            <p className="text-gray-700 mt-2">{data[data.length - 1].temp} °C</p>
          </div>

          <div className="p-6 bg-white shadow rounded-lg">
            <h2 className="text-xl font-bold text-green-600">❤ Heart Rate</h2>
            <p className="text-gray-700 mt-2">{data[data.length - 1].heart} bpm</p>
          </div>

          <div className="p-6 bg-white shadow rounded-lg">
            <h2 className="text-xl font-bold text-green-600">🐄 Activity</h2>
            <p className="text-gray-700 mt-2">Active & Healthy</p>
          </div>
        </div>
      )}

      {/* Chart */}
      <div className="p-6 bg-white shadow rounded-lg">
        <h2 className="text-xl font-bold text-green-600 mb-4">Health Trends</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="temp" stroke="#10b981" strokeWidth={2} name="Temperature (°C)" />
            <Line type="monotone" dataKey="heart" stroke="#ef4444" strokeWidth={2} name="Heart Rate (bpm)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

