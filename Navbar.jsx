
// // import {Link} from "react-router-dom";
// // import { useState } from "react";

// // export default function Navbar() {
// //   const [open, setOpen] = useState(false);
  
// //   return (
// //     <>
// //       <header className="app-header">
// //         <div className="app-header-inner">
// //           <div className="logo">
// //             <span style={{fontSize:22}}>🐄</span>
// //             <span>Cow Health</span>
// //           </div>

// //           <div className="search-wrap">
// //             <input type="text" placeholder="Search cows, reports, alerts..." />
// //             <button>🔍</button>
// //           </div>

// //           <nav className="header-links hidden md:flex space-x-6">
// //             <Link to="/">Home</Link>
// //             <Link to="/dashboard">Dashboard</Link>
// //             <Link to="/cattle-records">Cattle Records</Link>
// //             <Link to="/alerts">Alerts</Link>
// //             <Link to="/reports">Reports</Link>
// //             {/* <Link to="/doctor">Doctor</Link> */}
// //             <Link to="/settings">Settings</Link>
// //             <Link to="/about">About</Link>
// //           </nav>

// //           <div className="header-hamburger" onClick={() => setOpen(!open)}>
// //             ☰
// //           </div>
// //         </div>
// //       </header>

// //       {/* Mobile dropdown */}
// //       <div className={`mobile-menu ${open ? "open" : ""}`}>
// //         <a href="#">Home</a>
// //         <a href="#">Dashboard</a>
// //         <a href="#">Cattle Records</a>
// //         <a href="#">Alerts</a>
// //         <a href="#">Reports</a>
        
// //         <a href="#">Settings</a>
// //         <a href="#">About</a>
// //       </div>
// //     </>
// //   );
// // }



// import { Link } from "react-router-dom";
// import { useState } from "react";
// import { useUser } from "../context/UserContext";

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const { user, setUser } = useUser();

//   const handleLogout = () => {
//     setUser(null); // clear user → go back to Login
//   };

//   return (
//     <>
//       <header className="fixed top-0 left-0 w-full bg-green-700 text-white shadow z-50">
//         <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          
//           {/* Logo */}
//           <div className="logo flex items-center space-x-2 font-bold text-xl">
//             <span>🐄</span>
//             <span>Cow Health</span>
//           </div>

//           {/* Links */}
//           <nav className="hidden md:flex space-x-6">
//             <Link to="/" className="hover:text-yellow-300">Home</Link>
//             <Link to="/dashboard" className="hover:text-yellow-300">Dashboard</Link>
//             <Link to="/records" className="hover:text-yellow-300">Cattle Records</Link>
//             <Link to="/alerts" className="hover:text-yellow-300">Alerts</Link>
//             <Link to="/reports" className="hover:text-yellow-300">Reports</Link>
//             <Link to="/settings" className="hover:text-yellow-300">Settings</Link>
//             <Link to="/about" className="hover:text-yellow-300">About</Link>
//           </nav>

//           {/* User Info + Logout */}
//           <div className="flex items-center space-x-4">
//             {user && (
//               <>
//                 <span className="font-semibold">👤 {user.name}</span>
//                 <button
//                   onClick={handleLogout}
//                   className="bg-red-500 px-3 py-1 rounded text-sm hover:bg-red-600"
//                 >
//                   Logout
//                 </button>
//               </>
//             )}
//           </div>

//           {/* Hamburger for mobile */}
//           <div
//             className="md:hidden cursor-pointer text-2xl"
//             onClick={() => setOpen(!open)}
//           >
//             ☰
//           </div>
//         </div>
//       </header>

//       {/* Mobile menu */}
//       {open && (
//         <div className="md:hidden bg-green-800 text-white flex flex-col space-y-2 p-4">
//           <Link to="/" onClick={() => setOpen(false)}>Home</Link>
//           <Link to="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
//           <Link to="/records" onClick={() => setOpen(false)}>Cattle Records</Link>
//           <Link to="/alerts" onClick={() => setOpen(false)}>Alerts</Link>
//           <Link to="/reports" onClick={() => setOpen(false)}>Reports</Link>
//           <Link to="/settings" onClick={() => setOpen(false)}>Settings</Link>
//           <Link to="/about" onClick={() => setOpen(false)}>About</Link>
//           {user && (
//             <button
//               onClick={() => { setUser(null); setOpen(false); }}
//               className="bg-red-500 px-3 py-1 rounded text-sm mt-2"
//             >
//               Logout
//             </button>
//           )}
//         </div>
//       )}
//     </>
//   );
// }
import { Link } from "react-router-dom";
import { useState } from "react";
import { useUser } from "../context/UserContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, setUser } = useUser();

  const handleLogout = () => {
    setUser(null); // clear login → go back to login page
  };

  return (
    <>
      <header className="app-header fixed top-0 left-0 w-full bg-green-700 text-white shadow z-50">
        <div className="app-header-inner max-w-7xl mx-auto flex justify-between items-center p-4">
          
          {/* Logo */}
          <div className="logo flex items-center space-x-2 font-bold text-xl">
            <span style={{ fontSize: 22 }}>🐄</span>
            <span>Cow Health</span>
          </div>

          {/* Nav links */}
          <nav className="header-links hidden md:flex space-x-6">
            <Link to="/">Home</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/cattle-records">Cattle Records</Link>
            <Link to="/alerts">Alerts</Link>
            <Link to="/reports">Reports</Link>
            <Link to="/settings">Settings</Link>
            <Link to="/about">About</Link>
          </nav>

          {/* User info + logout */}
          <div className="flex items-center space-x-4">
            {user && (
              <>
                <span className="font-semibold">👤 {user.name}</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 px-3 py-1 rounded text-sm hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Hamburger (mobile) */}
          <div
            className="header-hamburger md:hidden cursor-pointer text-2xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </div>
        </div>
      </header>

      {/* Mobile dropdown */}
      {open && (
        <div className="mobile-menu md:hidden bg-green-800 text-white flex flex-col space-y-2 p-4">
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
          <Link to="/cattle-records" onClick={() => setOpen(false)}>Cattle Records</Link>
          <Link to="/alerts" onClick={() => setOpen(false)}>Alerts</Link>
          <Link to="/reports" onClick={() => setOpen(false)}>Reports</Link>
          <Link to="/settings" onClick={() => setOpen(false)}>Settings</Link>
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
          {user && (
            <button
              onClick={() => { setUser(null); setOpen(false); }}
              className="bg-red-500 px-3 py-1 rounded text-sm mt-2"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </>
  );
}