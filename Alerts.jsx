

// import { useCattle } from "../context/CattleContext";

// export default function Alerts() {
//   const { cows } = useCattle();

//   const getAlert = (cow) => {
//     if (cow.temp > 39) return `⚠ High Temperature (${cow.temp} °C)`;
//     if (cow.heart > 90) return `⚠ High Heart Rate (${cow.heart} bpm)`;
//     if (cow.heart < 60) return `⚠ Low Heart Rate (${cow.heart} bpm)`;
//     return null;
//   };

//   const alerts = cows
//     .map((cow) => ({ ...cow, alert: getAlert(cow) }))
//     .filter((cow) => cow.alert !== null);

//   return (
//     <div className="space-y-6">
//       <h1 className="text-3xl font-bold text-red-600">🚨 Alerts</h1>
//       <p className="text-gray-600">Health warnings for abnormal readings.</p>

//       {alerts.length === 0 ? (
//         <p className="text-green-600 font-semibold">✅ All cattle are healthy.</p>
//       ) : (
//         alerts.map((cow) => (
//           <div key={cow.id} className="p-6 bg-red-50 border-l-4 border-red-600 shadow rounded-lg">
//             <h2 className="text-xl font-bold text-red-700">🐄 {cow.name}</h2>
//             <p>{cow.alert}</p>
//             <p>🌡 Temp: {cow.temp} °C | ❤ {cow.heart} bpm</p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }


import { useCattle } from "../context/CattleContext";
import { useEffect } from "react";

export default function Alerts() {
  const { cows } = useCattle();

  // ✅ Function to check cattle health
  const checkHealth = (cow) => {
    const normalTemp = cow.temp >= 36.7 && cow.temp <= 39.3;
    const normalHeart = cow.heart >= 40 && cow.heart <= 80;

    if (normalTemp && normalHeart) {
      return { status: "healthy", message: "✅ Cattle is Healthy" };
    } else {
      return {
        status: "unhealthy",
        message: `⚠ Cattle ${cow.name} is Unhealthy! Take Action!,`
      };
    }
  };

  const results = cows.map((cow) => ({ ...cow, health: checkHealth(cow) }));

  // ✅ Auto-send SMS for unhealthy cows
  useEffect(() => {
    results.forEach((cow) => {
      if (cow.health.status === "unhealthy") {
        fetch("http://localhost:5000/send-sms", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            to: "+919876543210", // 👉 Farmer’s phone number
            message: `⚠ Alert: Cattle ${cow.name} has abnormal vitals! Temp: ${cow.temp}°C, Heart: ${cow.heart} bpm.,`
          }),
        })
          .then((res) => res.json())
          .then((data) => console.log("📲 SMS sent:", data))
          .catch((err) => console.error("❌ SMS Error:", err));
      }
    });
  }, [results]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-red-600">🚨 Alerts</h1>
      <p className="text-gray-600">Health check based on real cattle vital signs.</p>

      {results.map((cow) => (
        <div
          key={cow.id}
          className={`p-6 shadow rounded-lg ${
            cow.health.status === "healthy"
              ? "bg-green-50 border-l-4 border-green-600"
              : "bg-red-50 border-l-4 border-red-600"
          }`}
        >
          <h2 className="text-xl font-bold">🐄 {cow.name} ({cow.age} yrs)</h2>
          <p>🌡 Temp: {cow.temp} °C | ❤ {cow.heart} bpm</p>
          <p className="font-semibold mt-2">{cow.health.message}</p>
          <p className="text-sm text-gray-500 mt-1">
            (Normal: Temp 36.7°C – 39.3°C | Heart 40 – 80 bpm)
          </p>
        </div>
      ))}
    </div>
  );
}