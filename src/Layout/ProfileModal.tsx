import { useState, useRef, useEffect } from "react";
// import userImg from "../assets/profile.png";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { MdArrowForwardIos, MdLogout } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import { logout, selectUser } from "../store/Slices/AuthSlice/authSlice";
const ProfileModal = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const user = useAppSelector(selectUser);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  console.log(user);
  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
    setOpen(!open);
  };

  return (
    <div className="fixed top-3 right-[5%] md:right-10  z-50" ref={ref}>
      <button
        className="px-4 py-2 bg-[#323232] text-white rounded-xl focus:outline-none cursor-pointer"
        onClick={() => setOpen((v) => !v)}
      >
        <div className="flex items-center">
          {user?.profilePhoto ? (
            <img
              className="w-8 h-8 rounded-full"
              src={user.profilePhoto}
              alt={user?.fullName}
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-teal-300 to-teal-600 flex items-center justify-center text-white ">
              {user?.fullName
                ?.split(" ")
                .filter(Boolean) // remove extra spaces
                .slice(0, 2) // take max 2 words
                .map((word, i) => word[0]?.toUpperCase())
                .join("")}
            </div>
          )}

          <span className="ml-2">{user?.fullName}</span>
          <span className="ml-2 text-sm text-[#A4A4A4]">
            ({user?.subscriptionName || "Free"})
          </span>
          <span className="ml-2 text-lg text-[#A4A4A4]">
            {" "}
            {open ? <IoIosArrowUp /> : <IoIosArrowDown />}
          </span>
        </div>
      </button>
      {open && (
        <div className="absolute -left-5 mt-1 min-w-max bg-[#232323] rounded-lg shadow-lg py-2 z-50 border border-[#323232]">
          <Link
            to="/dashboard/profile"
            onClick={() => setOpen((v) => !v)}
            className=" w-full text-left px-4 py-2 text-white hover:bg-[#178C91] rounded-t-lg transition-colors flex items-center gap-2"
          >
            <span>View Profile</span> <MdArrowForwardIos />
          </Link>
          <button
            onClick={handleLogout}
            className=" w-full text-left px-4 py-2 text-white hover:bg-[#178C91] cursor-pointer rounded-b-lg transition-colors flex items-center gap-2"
          >
            <MdLogout /> <span>Logout</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileModal;
