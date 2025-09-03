import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import Login from "../pages/Login";
import Register from "../pages/Register";
import logo from "../assets/logo.svg";
import type { RootState } from "../store/store";
import { logout } from "../store/Slices/AuthSlice/authSlice";

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showModal, setShowModal] = useState<"login" | "register" | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const location = useLocation();
  const dispatch = useDispatch();

  // ✅ Grab user from redux
  const user = useSelector((state: RootState) => state.auth.user);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Feed", href: "#feed" },
    { name: "Examples", href: "#examples" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
    { name: "Pricing", href: "#pricing" },
  ];

  const handleNavClick = (href: string, event: React.MouseEvent) => {
    event.preventDefault();

    if (location.pathname !== "/") {
      window.location.href = "/" + href;
      return;
    }

    const sectionId = href.replace("#", "");
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    setIsMenuOpen(false);
  };

  const openModal = (type: "login" | "register") => {
    setShowModal(type);
    setIsMenuOpen(false);
  };

  const closeModal = () => setShowModal(null);

  const handleLogout = () => {
    dispatch(logout());
    setDropdownOpen(false);
  };

  return (
    <>
      <nav className="fixed w-full mx-auto z-50 bg-white pt-2">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <a href="/">
                <img
                  className="h-10 sm:12 md:h-12 lg:h-14"
                  src={logo}
                  alt="logo"
                />
              </a>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:block">
              <div className="lg:ml-10 flex items-baseline lg:space-x-8">
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={(e) => handleNavClick(item.href, e)}
                    className="px-3 py-2 text-sm font-medium transition-colors duration-200 text-gray-700 hover:text-teal-600"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Side */}
            <div className="hidden md:flex items-center space-x-4 relative">
              {!user ? (
                <>
                  <button
                    onClick={() => openModal("login")}
                    className="px-3 py-2 text-sm font-medium transition-colors duration-200 text-gray-700 hover:text-teal-600"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => openModal("register")}
                    className="w-full min-w-max mt-2 mx-3 text-white px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-[8px] border border-[#3AADB2]"
                    style={{
                      background:
                        "linear-gradient(270deg, #0D777C 0.23%, #3AADB2 99.77%)",
                    }}
                  >
                    Free Register
                  </button>
                </>
              ) : (
                <div className="relative">
                  {/* Avatar Circle */}
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center font-bold"
                  >
                    {user.fullName?.charAt(0).toUpperCase() || "U"}
                  </button>

                  {/* Dropdown */}
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-md border border-gray-400 py-2">
                      <p
                        style={{
                          backgroundImage:
                            "linear-gradient(270deg, #0D777C 0.23%, #3AADB2 99.77%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                        className="px-4 py-2 text-sm font-bold "
                      >
                        {user.fullName}
                      </p>
                      <hr className="text-gray-400" />
                      <p
                        onClick={() => {
                          setDropdownOpen(false);
                          navigate("/dashboard");
                        }}
                        style={{
                          backgroundImage:
                            "linear-gradient(270deg, #0D777C 0.23%, #3AADB2 99.77%)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                        className="px-4 py-2 text-sm  font-bold cursor-pointer "
                      >
                        Dashboard
                      </p>
                      <hr className="text-gray-400" />
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm font-bold text-red-400 cursor-pointer hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-teal-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-teal-500"
              >
                <svg
                  className="h-6 w-6"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  {isMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-6 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={(e) => handleNavClick(item.href, e)}
                  className="w-full text-left px-3 py-2 text-base font-medium transition-colors duration-200 text-gray-700 hover:text-teal-600"
                >
                  {item.name}
                </button>
              ))}

              <div className="border-t pt-4 mt-4">
                {!user ? (
                  <>
                    <button
                      onClick={() => openModal("login")}
                      className="block px-3 py-2 text-base font-medium transition-colors duration-200 text-gray-700 hover:text-teal-600"
                    >
                      Login
                    </button>
                    <button
                      onClick={() => openModal("register")}
                      className="w-full mt-2 mx-3 text-white px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-[8px] border border-[#3AADB2]"
                      style={{
                        background:
                          "linear-gradient(270deg, #0D777C 0.23%, #3AADB2 99.77%)",
                      }}
                    >
                      Free Register
                    </button>
                  </>
                ) : (
                  <>
                    <p className="px-3 py-2 text-base font-medium text-gray-700">
                      Hello, {user.fullName}
                    </p>
                    <button
                      onClick={handleLogout}
                      className="block px-3 py-2 text-base font-medium text-red-600 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Modal */}
      {(showModal === "login" || showModal === "register") && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black/20 transition-opacity"></div>
          <div className="flex items-start justify-center min-h-screen pt-16 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="inline-block align-bottom rounded-lg text-left overflow-hidden transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              {showModal === "login" ? (
                <Login  onSwitchToRegister={() => setShowModal("register")}  onClose={closeModal} />
              ) : (
                <Register   onSwitchToLogin={() => setShowModal("login")}  onClose={closeModal} />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
