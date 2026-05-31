// import {
//   LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
// } from "recharts";
// import { useCattle } from "../context/CattleContext";

// export default function Reports() {
//   const { cows } = useCattle();

//   // Prepare data for chart (temperature + heart rate per cow)
//   const chartData = cows.map((cow, index) => ({
//     name: cow.name ||` Cow ${index + 1}`,
//     temp: cow.temp,
//     heart: cow.heart,
//   }));

//   return (
//     <div className="space-y-6">
//       <h1 className="text-3xl font-bold text-green-700">📑 Reports</h1>
//       <p className="text-gray-600">Charts and graphs of cattle health history.</p>

//       {/* Trend Line Chart */}
//       <div className="p-6 bg-white shadow rounded-lg">
//         <h2 className="text-xl font-bold text-green-600 mb-4">Temperature & Heart Rate Trends</h2>
//         {chartData.length > 0 ? (
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={chartData}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="name" />
//               <YAxis />
//               <Tooltip />
//               <Legend />
//               <Line type="monotone" dataKey="temp" stroke="#10b981" strokeWidth={2} name="Temperature (°C)" />
//               <Line type="monotone" dataKey="heart" stroke="#ef4444" strokeWidth={2} name="Heart Rate (bpm)" />
//             </LineChart>
//           </ResponsiveContainer>
//         ) : (
//           <p className="text-gray-500">No cattle records available to show reports.</p>
//         )}
//       </div>
//     </div>
//   );
// }



import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { useCattle } from "../context/CattleContext";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { useRef } from "react";

export default function Reports() {
  const { cows } = useCattle();
  const reportRef = useRef();

  // Prepare chart data
  const chartData = cows.map((cow, index) => ({
    name: cow.name ||` Cow ${index + 1}`,
    temp: cow.temp,
    heart: cow.heart,
  }));

  // ✅ Export PDF
  const downloadPDF = async () => {
    const input = reportRef.current;
    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("Cattle_Report.pdf");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-green-700">📑 Reports</h1>
      <p className="text-gray-600">Charts and graphs of cattle health history.</p>

      {/* ✅ Download Button */}
      <button
        onClick={downloadPDF}
        className="px-4 py-2 bg-green-600 text-white rounded shadow"
      >
        ⬇ Download Report (PDF)
      </button>

      {/* Report Content */}
      <div ref={reportRef} className="p-6 bg-white shadow rounded-lg">
        <h2 className="text-xl font-bold text-green-600 mb-4">Temperature & Heart Rate Trends</h2>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="temp" stroke="#10b981" strokeWidth={2} name="Temperature (°C)" />
              <Line type="monotone" dataKey="heart" stroke="#ef4444" strokeWidth={2} name="Heart Rate (bpm)" />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-500">No cattle records available to show reports.</p>
        )}
      </div>
    </div>
  );
}