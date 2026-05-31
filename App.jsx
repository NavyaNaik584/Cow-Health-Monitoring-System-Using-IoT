



import { Routes,Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import CattleRecords from "./pages/CattleRecords";
import Alerts from "./pages/Alerts";
import Report from "./pages/Reports";
import Settings from "./pages/Settings";
import About from "./pages/About";
import Login from "./pages/Login";
import { useUser }  from "./context/UserContext";
 function App() {
  const{ user } = useUser();
  if (! user){
    return <Login />;
  }
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 72,  padding: 58 }}>
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/cattle-records" element={<CattleRecords />} />
  <Route path="/alerts" element={<Alerts />} />
  <Route path="/reports" element={<Report />} />
  <Route path="/settings" element={<Settings />} />
  <Route path="/about" element={<About /> } />
   
</Routes>
      </main>
    </>
  );
}
export default App;

