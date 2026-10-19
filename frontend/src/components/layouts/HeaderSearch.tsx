import LogoDesign from "../UI/LogoDesign"
import LogoutButton from "../UI/LogoutButton"
import NavSearchBar from "./NavSearchBar"

function HeaderBooking(){
    return(
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e8eef9] bg-white px-6 py-3.5 md:px-12">
            <LogoDesign />
            <NavSearchBar />
            <LogoutButton />
        </header>
    )
}

export default HeaderBooking