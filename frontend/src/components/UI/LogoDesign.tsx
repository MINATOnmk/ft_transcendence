import { Link } from "react-router-dom"

function LogoDesign(){
    return(
        <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold text-gray-900">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
            <span className="text-2xl text-white font-bold">+</span>
          </span>
          <span>
            Clinic<span className="text-blue-600">Flow</span>
          </span>
        </Link>
        );
}

export default LogoDesign