import React from "react";
export default function About() {
  const team = [
    { name: "👩‍💻 Aishwarya Bhandari", email: "22c03@sdmit.in" },
    { name: "👨‍💻 Lipika Subhash K", email: "22c26@sdmit.in" },
    { name: "👨‍💻 N Nishmitha ", email: "22c29@sdmit.in" },
    { name: "👩‍💻 Navya Naik", email: "22c31@sdmit.in" },
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto text-gray-800 dark:text-gray-200">
      <h1 className="text-3xl font-bold mb-4">About Cow Health Monitoring System</h1>

      <p className="mb-4">
        The <strong>Cow Health Monitoring System using IoT</strong> is designed to 
        continuously track the vital health parameters of cattle such as 
        <span className="font-medium"> temperature</span> and 
        <span className="font-medium"> heart rate</span>. Using sensors, 
        NodeMCU/ESP8266, and the ThingSpeak cloud platform, the system ensures 
        that farmers can remotely monitor their cattle’s health in real time.
      </p>
      <h2 className="text-2xl font-semibold mt-6 mb-2">Why It Matters</h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>Helps in early detection of diseases.</li>
        <li>Improves milk productivity and animal welfare.</li>
        <li>Reduces the need for constant physical inspection.</li>
        <li>Provides real-time alerts for abnormal conditions.</li>
      </ul>
      <h2 className="text-2xl font-semibold mt-6 mb-2">System Overview</h2>
      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-bold text-green-600">⚙ Hardware Used</h3>
          <ul className="list-disc ml-6 mt-2 space-y-1">
            <li>Arduino Nano</li>
            <li>Heart Pulse Sensor</li>
            <li>Temperature Sensor</li>
            <li>ESP8266 Wi-Fi Module</li>
            <li>LCD Display</li>
            <li>
      💻 <a
        href="http://localhost:5173"  // replace with your deployed site later
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 dark:text-blue-400 underline hover:text-blue-800"
      >
        Website Dashboard 
      </a>
    </li>
    <li>
      🛒 <a
        href="https://www.robocraze.com"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 dark:text-blue-400 underline hover:text-blue-800"
      >
        Buy Hardware Components – Robu.in
      </a>
    </li>
                      </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold text-green-600">💻 Software Used</h3>
          <ul className="list-disc ml-6 mt-2 space-y-1">
            <li>ThingSpeak Cloud</li>
            <li>Arduino IDE</li>
            <li>C/C++ for microcontrollers</li>
            <li>vite+React + Tailwind CSS </li>
          </ul>
        </div>
      </div>
      <h2 className="text-2xl font-semibold mt-6 mb-2">How It Works</h2>
      <p className="mb-4">
        Sensors measure vital signs and send data to the Arduino/ESP module. 
        Data is uploaded to the cloud (ThingSpeak), visualized on the Dashboard, 
        and alerts are generated if abnormalities are detected. 
        Reports can be generated in chart or PDF format for further analysis.
        Sensors → Arduino → Wi-Fi (ESP8266) → ThingSpeak Cloud → Farmer Dashboard

Data is displayed both on an LCD (local monitoring) and the web dashboard (remote monitoring).
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Features</h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>Continuous monitoring of cattle health.</li>
        <li>Automatic alerts for abnormal readings.</li>
        <li>Reports & data visualization (charts/graphs).</li>
        <li>Settings to manage Wi-Fi, API keys, and user details.</li>
        <li>Dark mode support for better user experience.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Future Scope</h2>
      <ul className="list-disc ml-6 space-y-2 mb-6">
        <li>Integration with GPS tracking for cattle movement.</li>
        <li>Predictive analytics using machine learning to forecast diseases.</li>
        <li>Mobile application for farmers with instant notifications.</li>
        <li>Integration with veterinary hospital systems for quick consultation.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-4">Team Members</h2>

      {/* ✅ Team Members Grid with Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {team.map((member, index) => (
          <div
            key={index}
            className="p-4 border rounded-lg shadow-md bg-white dark:bg-gray-800"
          >
            <h3 className="text-lg font-bold text-green-600 dark:text-green-400">
              {member.name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              📧 {member.email}
            </p>
          </div>
        ))}
      </div>

      <footer className="mt-8 text-sm text-gray-500 dark:text-gray-400">
        © 2025 Cow Health Monitoring System – Developed as part of IoT-based 
        Smart Farming Project.
      </footer>
    </div>
  );
}