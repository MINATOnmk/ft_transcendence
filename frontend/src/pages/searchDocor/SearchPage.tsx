import HeaderBooking from "@/components/layouts/HeaderSearch"
import MainSearch from "./MainSearch";

function SearchPage(){
    return(
        <div className="flex min-h-screen flex-col">
            <HeaderBooking />

            <MainSearch />
            
            <footer className="flex flex-wrap justify-between gap-3 border-t border-[#e8eef9] bg-white px-6 py-[18px] text-[13px] text-ink-muted md:px-12">
                <span>© 2026 ClinicFlow. All rights reserved.</span>
            </footer>
        </div>
    );
}


export default SearchPage