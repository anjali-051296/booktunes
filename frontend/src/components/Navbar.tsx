
import { Search } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex w-full flex-nowrap items-center justify-between gap-3 border-b border-[rgba(245,240,232,0.12)] px-12 py-4 max-[1100px]:gap-2.5 max-[1100px]:px-6 max-[768px]:gap-2 max-[768px]:px-4 max-[480px]:gap-1 max-[480px]:px-2 max-[400px]:gap-0.5 max-[400px]:px-1">

      {/* Logo and Branding */}
      <div className="flex shrink-0 items-center">
        <img
          className="block h-12 w-12 object-contain max-[1100px]:h-10 max-[1100px]:w-10 max-[768px]:h-[34px] max-[768px]:w-[34px] max-[480px]:h-[30px] max-[480px]:w-[30px] max-[400px]:h-6 max-[400px]:w-6"
          src="/icons/booktunes-logo.svg"
          alt="BookTunes logo"
        />

        <h2 className="m-0 whitespace-nowrap pl-2.5 text-[28px] font-bold max-[1100px]:pl-1.5 max-[1100px]:text-2xl max-[768px]:pl-1 max-[768px]:text-xl max-[480px]:pl-[3px] max-[480px]:text-[17px] max-[400px]:pl-[2px] max-[400px]:text-[13px]">
          Book<span className="text-[#c16432]">Tunes</span>
        </h2>
      </div>

      {/* Navigation Links */}
      <div className="flex min-w-0 flex-1 flex-nowrap items-center justify-center gap-9 whitespace-nowrap max-[1100px]:gap-5 max-[768px]:gap-3 max-[480px]:gap-[5px] max-[400px]:gap-[3px]">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `whitespace-nowrap text-base font-medium transition-colors duration-200 ${
              isActive
                ? "text-[#e87532]"
                : "text-[#b8b5b2] hover:text-[#f5f0e8]"
            } max-[1100px]:text-sm max-[768px]:text-xs max-[480px]:text-[11px] max-[400px]:text-[8px]`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/browse"
          className={({ isActive }) =>
            `whitespace-nowrap text-base font-medium transition-colors duration-200 ${
              isActive
                ? "text-[#e87532]"
                : "text-[#b8b5b2] hover:text-[#f5f0e8]"
            } max-[1100px]:text-sm max-[768px]:text-xs max-[480px]:text-[11px] max-[400px]:text-[8px]`
          }
        >
          Browse
        </NavLink>

        <NavLink
          to="/my-library"
          className={({ isActive }) =>
            `whitespace-nowrap text-base font-medium transition-colors duration-200 ${
              isActive
                ? "text-[#e87532]"
                : "text-[#b8b5b2] hover:text-[#f5f0e8]"
            } max-[1100px]:text-sm max-[768px]:text-xs max-[480px]:text-[11px] max-[400px]:text-[8px]`
          }
        >
          My Library
        </NavLink>
      </div>

      {/* Search, Login and Signup */}
      <div className="flex shrink-0 items-center gap-4 max-[1100px]:gap-2.5 max-[768px]:gap-2 max-[480px]:gap-[4px] max-[400px]:gap-[3px]">
        <Search
          size={24}
          strokeWidth={2}
          className="h-[22px] w-[22px] shrink-0 cursor-pointer text-[#f5f0e8] max-[768px]:h-[19px] max-[768px]:w-[19px] max-[480px]:h-[17px] max-[480px]:w-[17px] max-[400px]:h-3 max-[400px]:w-3"
        />

        <button className="cursor-pointer whitespace-nowrap rounded-lg border border-[#f5f0e8] bg-transparent px-6 py-3 text-base font-medium text-[#f5f0e8] max-[1100px]:px-4 max-[1100px]:py-2.5 max-[1100px]:text-sm max-[768px]:px-2.5 max-[768px]:py-2 max-[768px]:text-xs max-[480px]:rounded-md max-[480px]:px-2 max-[480px]:py-[7px] max-[480px]:text-[10px] max-[400px]:px-1 max-[400px]:py-1 max-[400px]:text-[8px]">
          Log in
        </button>

        <button className="cursor-pointer whitespace-nowrap rounded-lg border border-[#e87532] bg-[#e87532] px-6 py-3 text-base font-medium text-[#0d0e0e] max-[1100px]:px-4 max-[1100px]:py-2.5 max-[1100px]:text-sm max-[768px]:px-2.5 max-[768px]:py-2 max-[768px]:text-xs max-[480px]:rounded-md max-[480px]:px-2 max-[480px]:py-[7px] max-[480px]:text-[10px] max-[400px]:px-1 max-[400px]:py-1 max-[400px]:text-[8px]">
          Sign Up
        </button>
      </div>
    </nav>
  );
}
