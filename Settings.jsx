import { useState } from "react";

export default function Settings() {
  const [wifi, setWifi] = useState({ ssid: "", password: "" });
  const [api, setApi] = useState({ channel: "", readKey: "", writeKey: "" });
  const [user, setUser] = useState({ name: "", email: "", phone: "" });
  const [preferences, setPreferences] = useState({ notifications: true, darkMode: false });

  const handleSave = () => {
    alert("✅ Settings saved successfully!");
    console.log({ wifi, api, user, preferences });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-green-700">⚙ Settings</h1>
      <p className="text-gray-600">Manage Wi-Fi, API keys, user details, and system preferences.</p>

      {/* Wi-Fi Config */}
      <div className="p-6 bg-white shadow rounded-lg">
        <h2 className="text-xl font-bold text-green-600 mb-4">📶 Wi-Fi Configuration</h2>
        <input
          type="text"
          placeholder="SSID"
          className="border p-2 w-full mb-2"
          value={wifi.ssid}
          onChange={(e) => setWifi({ ...wifi, ssid: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-2"
          value={wifi.password}
          onChange={(e) => setWifi({ ...wifi, password: e.target.value })}
        />
      </div>

      {/* API Keys */}
      <div className="p-6 bg-white shadow rounded-lg">
        <h2 className="text-xl font-bold text-green-600 mb-4">🔑 ThingSpeak API Keys</h2>
        <input
          type="text"
          placeholder="Channel ID"
          className="border p-2 w-full mb-2"
          value={api.channel}
          onChange={(e) => setApi({ ...api, channel: e.target.value })}
        />
        <input
          type="text"
          placeholder="Read API Key"
          className="border p-2 w-full mb-2"
          value={api.readKey}
          onChange={(e) => setApi({ ...api, readKey: e.target.value })}
        />
        <input
          type="text"
          placeholder="Write API Key"
          className="border p-2 w-full mb-2"
          value={api.writeKey}
          onChange={(e) => setApi({ ...api, writeKey: e.target.value })}
        />
      </div>

      {/* User Info */}
      <div className="p-6 bg-white shadow rounded-lg">
        <h2 className="text-xl font-bold text-green-600 mb-4">👤 User Profile</h2>
        <input
          type="text"
          placeholder="Name"
          className="border p-2 w-full mb-2"
          value={user.name}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-2"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />
        <input
          type="text"
          placeholder="Phone"
          className="border p-2 w-full mb-2"
          value={user.phone}
          onChange={(e) => setUser({ ...user, phone: e.target.value })}
        />
      </div>

      {/* Preferences */}
      <div className="p-6 bg-white shadow rounded-lg">
        <h2 className="text-xl font-bold text-green-600 mb-4">⚡ Preferences</h2>
        <label className="block mb-2">
          <input
            type="checkbox"
            checked={preferences.notifications}
            onChange={(e) => setPreferences({ ...preferences, notifications: e.target.checked })}
          /> Enable Notifications
        </label>
        <label className="block">
          <input
            type="checkbox"
            checked={preferences.darkMode}
            onChange={(e) => setPreferences({ ...preferences, darkMode: e.target.checked })}
          /> Enable Dark Mode
        </label>
      </div>

      <button
        onClick={handleSave}
        className="px-4 py-2 bg-green-600 text-white rounded shadow"
      >
        💾 Save Settings
      </button>
    </div>
  );
}