// export default function Home() {
//   return (
//     <div>
//       <h1 className="text-3xl font-bold text-green-700">Home</h1>
//       <p>Welcome to Cow Health Monitoring System.</p>
//     </div>
//   );
// }


export default function Home() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <section className="text-center py-10 bg-green-50 rounded-lg shadow">
        <h1 className="text-4xl font-bold text-green-700">
          🐄 Welcome to Cow Health Monitoring System
        </h1>
        <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
          A smart IoT-based solution to monitor cattle health, improve feeding, 
          and ensure better living conditions for cows.
        </p>
      </section>

      {/* About Cattle Health */}
      <section className="p-6 bg-white shadow rounded-lg">
        <h2 className="text-2xl font-bold text-green-600 mb-3">Why Cow Health Matters</h2>
        <p className="text-gray-700">
          Healthy cows mean healthy milk and better productivity. Our system 
          helps farmers track vital signs like temperature, heartbeat, and 
          activity to detect health issues early.
        </p>
      </section>

      {/* Feeding */}
      <section className="p-6 bg-green-50 shadow rounded-lg">
        <h2 className="text-2xl font-bold text-green-600 mb-3">Feeding & Nutrition</h2>
        <p className="text-gray-700">
          Balanced nutrition ensures cows stay active and produce high-quality milk. 
          Farmers can track feed intake and adjust diets to maintain cattle health.
        </p>
      </section>

      {/* Living Conditions */}
      <section className="p-6 bg-white shadow rounded-lg">
        <h2 className="text-2xl font-bold text-green-600 mb-3">Living Environment</h2>
        <p className="text-gray-700">
          Proper shelter, clean water, and hygienic living conditions reduce 
          diseases and stress in cattle, improving overall well-being.
        </p>
      </section>
    </div>
  );
}