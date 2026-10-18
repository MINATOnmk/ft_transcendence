import { Outlet } from "react-router-dom";
import { Footer } from "../UI/Footer";
import { Navbare } from "../UI/NavBar";

export default function PublicLayout() {
    return (<>
        <Navbare />
        <Outlet />
        <Footer />
    </>);
}