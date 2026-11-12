import { Outlet } from "react-router-dom";
import { Footer } from "../custom-ui/Footer";
import { Navbare } from "../custom-ui/NavBar";

export default function PublicLayout() {
  return (
    <>
      <Navbare />
      <Outlet />
      <Footer />
    </>
  );
}
