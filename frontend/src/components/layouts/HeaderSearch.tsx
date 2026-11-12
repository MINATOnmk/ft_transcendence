import LogoDesign from "../custom-ui/LogoDesign";
import LogoutButton from "../custom-ui/LogoutButton";
import NavSearchBar from "./NavSearchBar";

function HeaderBooking() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e8eef9] bg-white px-6 py-3.5 md:px-12">
      <LogoDesign />
      <NavSearchBar />
      <LogoutButton />
    </header>
  );
}

export default HeaderBooking;
