import Button from "@mui/material/Button";
import MenuIcon from "@mui/icons-material/Menu";
import Person2Icon from "@mui/icons-material/Person2";
import CloseIcon from "@mui/icons-material/Close";
import { useContext, useState } from "react";
import { AuthContext } from "../context/auth.jsx";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const { isAuthenticated, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const id=(JSON.parse(localStorage.getItem("profile")))?.id||"";
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <>
      {/* Main Navbar */}
      <header className="bg-orange-800 shadow-md sticky top-0 w-full z-50">
        <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          
          {/* Logo */}
          <h1
            className="text-white text-xl font-bold cursor-pointer"
            onClick={() => navigate("/")}
          >
            Recipe Manager
          </h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-8 text-white font-medium">
            <li
              className="hover:text-yellow-300 cursor-pointer transition"
              onClick={() => navigate("/")}
            >
              Home
            </li>
            <li
              className="hover:text-yellow-300 cursor-pointer transition"
              onClick={() => navigate("/newrecipe")}
            >
              Add Recipe
            </li>
            <li className="hover:text-yellow-300 cursor-pointer transition">
              About
            </li>
          </ul>

          {/* Right Section */}
          <div className="hidden md:flex items-center space-x-3">
            {isAuthenticated ? (
              <>
                <Button
                  variant="contained"
                  size="small"
                  sx={{ backgroundColor: "#ef4444" }}
                  onClick={logout}
                >
                  Logout
                </Button>

                <Button onClick={() => navigate("/profile/"+id)}>
                  <Person2Icon sx={{ color: "white" }} />
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outlined"
                  sx={{ color: "white", borderColor: "white" }}
                  onClick={() => navigate("/auth")}
                >
                  Login
                </Button>

                <Button
                  variant="contained"
                  sx={{ backgroundColor: "#ef4444" }}
                  onClick={() => navigate("/auth")}
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button onClick={toggleMenu}>
              {menuOpen ? (
                <CloseIcon sx={{ color: "white" }} />
              ) : (
                <MenuIcon sx={{ color: "white" }} />
              )}
            </Button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-orange-900 text-white transform ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-40 md:hidden`}
      >
        <div className="p-6 space-y-6">
          <h2 className="text-lg font-bold border-b pb-3">
            Recipe Manager
          </h2>

          <div className="flex flex-col space-y-4">
            <button onClick={() => navigate("/")} className="text-left hover:text-yellow-300">
              Home
            </button>

            <button onClick={() => navigate("/newrecipe")} className="text-left hover:text-yellow-300">
              Add Recipe
            </button>

            <button className="text-left hover:text-yellow-300">
              About
            </button>
          </div>

          <div className="border-t pt-4">
            {isAuthenticated ? (
              <div className="flex flex-col space-y-3">
                <button onClick={() => navigate("/profile/"+id)} className="hover:text-yellow-300">
                  Profile
                </button>
                <button onClick={logout} className="hover:text-yellow-300">
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col space-y-3">
                <button onClick={() => navigate("/auth")} className="hover:text-yellow-300">
                  Login
                </button>
                <button onClick={() => navigate("/auth")} className="hover:text-yellow-300">
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}