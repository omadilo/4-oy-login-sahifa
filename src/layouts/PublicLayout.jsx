// import React from "react";
// import Navbar from "../Components/Navbar";
// import Footer from "../Components/Footer";
// import { Outlet } from "react-router-dom";
// function PublicLayout() {
//   return (
//     <>
//       <header>
//         <Navbar />
//       </header>
//       <main>
//         <Outlet />
//       </main>
//       <footer>
//         <Footer />
//       </footer>
//     </>
//   );
// }

// export default PublicLayout;

import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Outlet } from "react-router-dom";

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header>
        <Navbar />
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default PublicLayout;
