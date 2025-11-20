import { Outlet } from "react-router-dom";

import Footer from "../components/Footer";

export default function Layout() {
  return (
    <>
      <div className="bg-neutral-900">
        <Outlet />
        <Footer />
      </div>
    </>
  );
}
