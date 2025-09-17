import { Link } from "react-router-dom";
import { CiMenuBurger } from "react-icons/ci";
import { IoCloseOutline } from "react-icons/io5";
import { useState } from "react";

function Header() {
  const [open, setOpen] = useState(false); // <-- Fix: define open state

  return (
    <>
      <div className="px-6 py-4 shadow-md bg-white">
        <div className="flex ml-20 gap-130 items-center">
          <h1 className="text-3xl font-bold">App Finder me</h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 text-lg items-center">
            <li>
              <Link to="/" className="hover:text-red-500 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/Categories" className="hover:text-red-500 transition">
                Category
              </Link>
            </li>
            <li>
              <Link to="/favoritespage" className="hover:text-red-500 transition">
                Favorite
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <div
            className="md:hidden text-3xl cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            {open ? <IoCloseOutline /> : <CiMenuBurger />}
          </div>
        </div>

        {/* Mobile Search + Menu */}
        {open && (
          <div className="md:hidden mt-4">
            <input
              type="search"
              placeholder="Search"
              className="w-full py-2 px-5 mb-4 bg-gray-200 text-black outline-none rounded-full focus:ring-2 focus:ring-red-400"
            />
            <ul className="flex flex-col gap-4 text-lg">
              <li>
                <Link to="/" onClick={() => setOpen(false)} className="hover:text-red-500 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/Categories" onClick={() => setOpen(false)} className="hover:text-red-500 transition">
                  Category
                </Link>
              </li>
              <li>
                <Link to="/favoritespage" onClick={() => setOpen(false)} className="hover:text-red-500 transition">
                  Favorite
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

export default Header;
