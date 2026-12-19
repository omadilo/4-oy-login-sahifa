// import React from "react";
// import { Outlet } from "react-router-dom";

// function AuthLayout() {
//   return (
//     <div>
//       <Outlet />
//     </div>
//   );
// }

// export default AuthLayout;

import React from "react";
import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="min-h-screen w-full bg-[#1D1015]">
      <Outlet />
    </div>
  );
}

export default AuthLayout;
