
import { useState } from "react";
import { useCattle } from "../context/CattleContext";

export default function CattleRecords() {
  const { cows, setCows } = useCattle();
  const [form, setForm] = useState({
    name: "",
    age: "",
    breed: "",
    lastCheckup: "",
    temp: "",
    heart: "",
  });

  // ✅ Function to check health condition
  const checkHealth = (temp, heart) => {
    const normalTemp = temp >= 36.7 && temp <= 39.3;
    const normalHeart = heart >= 40 && heart <= 80;
    return normalTemp && normalHeart;
  };

  const addRecord = () => {
    const { name, age, breed, lastCheckup, temp, heart } = form;
    const t = parseFloat(temp);
    const h = parseFloat(heart);

    if (!name || !age || !breed || !lastCheckup || isNaN(t) || isNaN(h)) {
      alert("⚠ Please fill all fields correctly.");
      return;
    }

    const newCow = {
      id: Date.now(),
      name,
      age,
      breed,
      lastCheckup,
      temp: t,
      heart: h,
    };

    setCows([...cows, newCow]);

    // Reset form
    setForm({
      name: "",
      age: "",
      breed: "",
      lastCheckup: "",
      temp: "",
      heart: "",
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-green-700">🐄 Cattle Records</h1>
      <p className="text-gray-600">Profiles and health history of all cattle.</p>

      {/* Add form */}
      <div className="p-6 bg-white shadow rounded-lg">
        <h2 className="text-xl font-bold text-green-600 mb-4">➕ Add Cattle Record</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input className="border p-2 rounded" placeholder="Name"
            value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input className="border p-2 rounded" placeholder="Age"
            value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} />
          <input className="border p-2 rounded" placeholder="Breed"
            value={form.breed} onChange={e => setForm({ ...form, breed: e.target.value })} />
          <input type="date" className="border p-2 rounded"
            value={form.lastCheckup} onChange={e => setForm({ ...form, lastCheckup: e.target.value })} />
          <input type="number" className="border p-2 rounded" placeholder="Temperature (°C)"
            value={form.temp} onChange={e => setForm({ ...form, temp: e.target.value })} />
          <input type="number" className="border p-2 rounded" placeholder="Heart Rate (bpm)"
            value={form.heart} onChange={e => setForm({ ...form, heart: e.target.value })} />
        </div>

        <button onClick={addRecord}
          className="mt-4 px-4 py-2 bg-green-600 text-white rounded">
          Add Record
        </button>
      </div>

      {/* Records list */}
      <div className="space-y-4">
        {cows.map(cow => {
          const isHealthy = checkHealth(cow.temp, cow.heart);

          return (
            <div
              key={cow.id}
              className={`p-4 shadow rounded ${
                isHealthy
                  ? "bg-green-50 border-l-4 border-green-600"
                  : "bg-red-50 border-l-4 border-red-600"
              }`}
            >
              <h3 className="font-bold">{cow.name}</h3>
              <p>Breed: {cow.breed}</p>
              <p>Age: {cow.age} years</p>
              <p>Last Checkup: {cow.lastCheckup}</p>
              <p>🌡 Temp: {cow.temp} °C | ❤ {cow.heart} bpm</p>
              <p className="mt-2 font-semibold">
                {isHealthy ? "✅ Healthy" : "⚠ Unhealthy – Take Action!"}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}