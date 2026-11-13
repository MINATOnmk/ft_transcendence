import MainSearch from "./MainSearch";

function SearchPage({ profilePathPrefix = "/doctors" }: { profilePathPrefix?: string }){
    return(
        <div className="flex min-h-screen flex-col">
            <MainSearch profilePathPrefix={profilePathPrefix} />
        </div>
    );
}

export default SearchPage