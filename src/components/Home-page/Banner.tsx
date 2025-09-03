// import { useState } from "react";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";

// import logo from "../../assets/line.svg";
// import bgVideo from "../../assets/Sipt.mp4";
// import frame from "../../assets/Frame.svg";
// import fileImg from "../../assets/file.svg";
// import galimg from "../../assets/gellary.svg";
// import freeImg from "../../assets/Free.svg";
// import type { RootState } from "../../store/store";
// import Login from "../../pages/Login"; // ✅ import login modal

// const Banner: React.FC = () => {
//   const [activeMode, setActiveMode] = useState("Pitch Polisher");
//   const [postContent, setPostContent] = useState("");
//   const [loginModalOpen, setLoginModalOpen] = useState(false); // ✅ modal state

//   const navigate = useNavigate();
//   const user = useSelector((state: RootState) => state.auth.user); // ✅ redux user

//   const modes = [
//     "Roast Mode",
//     "Brutal Truth",
//     "Pitch Polisher",
//     "Petty Mode",
//     "Drama Queen",
//     "Too Real",
//     "Nic",
//   ];

//   const handleModeChange = (mode: string) => {
//     setActiveMode(mode);
//   };

//   const handleTryForFree = () => {
//     if (user) {
//       // ✅ user exists
//       navigate("/dashboard");
//     } else {
//       // ❌ user not logged in → open modal
//       setLoginModalOpen(true);
//     }
//   };

//   return (
//     <div
//       className="relative flex items-center justify-center border border-white overflow-hidden"
//       style={{ borderRadius: "0 0 80px 80px" }}
//     >
//       {/* ✅ Background Video */}
//       <video
//         autoPlay
//         loop
//         muted
//         playsInline
//         className="absolute top-0 left-0 w-full h-full object-cover z-0"
//       >
//         <source src={bgVideo} type="video/mp4" />
//         Your browser does not support the video tag.
//       </video>

//       {/* ✅ Gradient Overlay */}
//       <div
//         className="absolute top-0 left-0 w-full h-full z-10"
//         style={{
//           background:
//             "linear-gradient(180deg, rgba(255, 255, 255, 0.98) 18.86%, rgba(212, 241, 243, 0.69) 100%)",
//           borderRadius: "0 0 80px 80px",
//         }}
//       ></div>

//       {/* ✅ Foreground Content */}
//       <div className="relative z-20 w-full ">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
//           <div className="text-center">
//             {/* Main Heading */}
//             <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
//               Your Social Post Gut Check
//             </h1>

//             <div className="mb-8 relative inline-block">
//               <h2
//                 className="text-4xl min-w-max sm:text-5xl lg:text-6xl font-bold inline-block bg-clip-text text-transparent"
//                 style={{
//                   backgroundImage:
//                     "linear-gradient(270deg, #0D777C 0.23%, #3AADB2 99.77%)",
//                   WebkitBackgroundClip: "text",
//                   WebkitTextFillColor: "transparent",
//                 }}
//               >
//                 Made Easy With SiPT
//               </h2>
//               <img
//                 className="absolute right-0  w-40 sm:w-44 md:w-48 lg:w-56 xl:w-64 ml-2"
//                 src={logo}
//                 alt="decorative line"
//               />
//             </div>

//             {/* Description */}
//             <p className="text-lg pt-2 sm:text-xl text-gray-700 mb-12 max-w-2xl mx-auto">
//               Write your social posts in the tone that actually works.
//             </p>

//             {/* Mode Selection */}
//             <div className="mb-8 overflow-hidden">
//               <div className="relative">
//                 <div className="animate-marquee whitespace-nowrap inline-block">
//                   {modes.map((mode) => (
//                     <button
//                       key={`first-${mode}`}
//                       onClick={() => handleModeChange(mode)}
//                       className="inline-block mx-2 px-4 py-2 text-sm sm:text-base font-medium transition-all duration-200"
//                       style={
//                         activeMode === mode
//                           ? {
//                               borderRadius: "8px",
//                               border: "0.8px solid #178C91",
//                               background: "rgba(230, 239, 239, 0.5)",
//                             }
//                           : {
//                               borderRadius: "8px",
//                               background: "#E6F0F3",
//                             }
//                       }
//                     >
//                       {mode === "Pitch Polisher" ? (
//                         <span className="inline-flex items-center">
//                           {mode}
//                           <img src={frame} alt="" />
//                         </span>
//                       ) : (
//                         mode
//                       )}
//                     </button>
//                   ))}
//                 </div>

//                 {/* Duplicate Marquee for infinite loop */}
//                 <div className="animate-marquee2 whitespace-nowrap inline-block absolute top-0">
//                   {modes.map((mode) => (
//                     <button
//                       key={`second-${mode}`}
//                       onClick={() => handleModeChange(mode)}
//                       className="inline-block mx-2 px-4 py-2 text-sm sm:text-base font-medium transition-all duration-200"
//                       style={
//                         activeMode === mode
//                           ? {
//                               borderRadius: "8px",
//                               border: "0.8px solid #178C91",
//                               background: "rgba(230, 239, 239, 0.5)",
//                             }
//                           : {
//                               borderRadius: "8px",
//                               background: "#E6F0F3",
//                             }
//                       }
//                     >
//                       {mode === "Pitch Polisher" ? (
//                         <span className="inline-flex items-center">
//                           {mode}
//                           <img src={frame} alt="" />
//                         </span>
//                       ) : (
//                         mode
//                       )}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Input Area */}
//             <div className="max-w-4xl mx-auto">
//               <div
//                 className="p-1"
//                 style={{
//                   borderRadius: "21px",
//                   border: "6px solid #178C91",
//                   background: "rgba(255, 255, 255, 0.81)",
//                   boxShadow: "0 6px 10px 0 rgba(21, 64, 66, 0.10)",
//                 }}
//               >
//                 <div className="relative">
//                   <textarea
//                     value={postContent}
//                     onChange={(e) => setPostContent(e.target.value)}
//                     placeholder="Paste your tweet, caption, or idea here..."
//                     className="w-full h-20 sm:h-30 p-4 sm:p-6 rounded-xl border-none resize-none focus:outline-none text-gray-700 placeholder-gray-400 text-base sm:text-lg"
//                   />

//                   {/* Bottom toolbar */}
//                   <div className="flex items-center justify-between p-4 sm:p-6 pt-0">
//                     <div className="flex items-center space-x-2">
//                       <button>
//                         <img src={fileImg} alt="" />
//                       </button>
//                       <button>
//                         <img src={galimg} alt="" />
//                       </button>
//                     </div>

//                     <button
//                       style={{
//                         background:
//                           "linear-gradient(270deg, #0D777C 0.23%, #3AADB2 99.77%)",
//                       }}
//                       onClick={handleTryForFree}
//                       className="bg-teal-600 hover:bg-teal-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-2"
//                     >
//                       <span>Try For Free</span>
//                       <img src={freeImg} alt="" />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ✅ Login Modal */}
//       {loginModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 bg-opacity-50">
//           <Login onClose={() => setLoginModalOpen(false)} />
//         </div>
//       )}
//     </div>
//   );
// };

// export default Banner;

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import logo from "../../assets/line.svg";
import bgVideo from "../../assets/Sipt.mp4";
import frame from "../../assets/Frame.svg";
import fileImg from "../../assets/file.svg";
import galimg from "../../assets/gellary.svg";
import freeImg from "../../assets/Free.svg";
import Login from "../../pages/Login";
import Register from "../../pages/Register";

const Banner: React.FC = () => {
  const [activeMode, setActiveMode] = useState("Pitch Polisher");
  const [postContent, setPostContent] = useState("");

  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showModal, setShowModal] = useState<"login" | "register" | null>(null);

  // Get authentication state from Redux
  const authState = useSelector((state: any) => state.auth);

  // Update local state when Redux state changes
  useEffect(() => {
    if (authState.user && authState.accessToken) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
  }, [authState]);

  const handleStartForFree = () => {
    // Check both local state and Redux state for authentication
    const userIsAuthenticated =
      isAuthenticated || (authState.user && authState.accessToken);

    if (userIsAuthenticated) {
      navigate("/dashboard");
    } else {
      // Show login modal instead of navigating to login page
      setShowModal("login");
    }
  };

  const closeModal = () => {
    setShowModal(null);
  };

  const modes = [
    "Roast Mode",
    "Brutal Truth",
    "Pitch Polisher",
    "Petty Mode",
    "Drama Queen",
    "Too Real",
    "Nic",
  ];

  const handleModeChange = (mode: string) => {
    setActiveMode(mode);
  };

  return (
    <>
      <div
        className="relative flex items-center justify-center border border-white overflow-hidden"
        style={{ borderRadius: "0 0 80px 80px" }}
      >
        {/* ✅ Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src={bgVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* ✅ Gradient Overlay */}
        <div
          className="absolute top-0 left-0 w-full h-full z-10"
          style={{
            background:
              "linear-gradient(180deg, rgba(255, 255, 255, 0.98) 18.86%, rgba(212, 241, 243, 0.69) 100%)",
            borderRadius: "0 0 80px 80px",
          }}
        ></div>

        {/* ✅ Foreground Content */}
        <div className="relative z-20 w-full ">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="text-center">
              {/* Main Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                Your Social Post Gut Check
              </h1>

              <div className="mb-8 relative inline-block">
                <h2
                  className="text-4xl min-w-max sm:text-5xl lg:text-6xl font-bold inline-block bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(270deg, #0D777C 0.23%, #3AADB2 99.77%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Made Easy With SiPT
                </h2>
                <img
                  className="absolute right-0  w-40 sm:w-44 md:w-48 lg:w-56 xl:w-64 ml-2"
                  src={logo}
                  alt="decorative line"
                />
              </div>

              {/* Description */}
              <p className="text-lg pt-2 sm:text-xl text-gray-700 mb-12 max-w-2xl mx-auto">
                Write your social posts in the tone that actually works.
              </p>

              {/* Mode Selection */}
              <div className="mb-8 overflow-hidden">
                <div className="relative">
                  <div className="animate-marquee whitespace-nowrap inline-block">
                    {modes.map((mode) => (
                      <button
                        key={`first-${mode}`}
                        onClick={() => handleModeChange(mode)}
                        className="inline-block mx-2 px-4 py-2 text-sm sm:text-base font-medium transition-all duration-200"
                        style={
                          activeMode === mode
                            ? {
                                borderRadius: "8px",
                                border: "0.8px solid #178C91",
                                background: "rgba(230, 239, 239, 0.5)",
                              }
                            : {
                                borderRadius: "8px",
                                background: "#E6F0F3",
                              }
                        }
                      >
                        {mode === "Pitch Polisher" ? (
                          <span className="inline-flex items-center">
                            {mode}
                            <img src={frame} alt="" />
                          </span>
                        ) : (
                          mode
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Duplicate Marquee for infinite loop */}
                  <div className="animate-marquee2 whitespace-nowrap inline-block absolute top-0">
                    {modes.map((mode) => (
                      <button
                        key={`second-${mode}`}
                        onClick={() => handleModeChange(mode)}
                        className="inline-block mx-2 px-4 py-2 text-sm sm:text-base font-medium transition-all duration-200"
                        style={
                          activeMode === mode
                            ? {
                                borderRadius: "8px",
                                border: "0.8px solid #178C91",
                                background: "rgba(230, 239, 239, 0.5)",
                              }
                            : {
                                borderRadius: "8px",
                                background: "#E6F0F3",
                              }
                        }
                      >
                        {mode === "Pitch Polisher" ? (
                          <span className="inline-flex items-center">
                            {mode}
                            <img src={frame} alt="" />
                          </span>
                        ) : (
                          mode
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Input Area */}
              <div className="max-w-4xl mx-auto">
                <div
                  className="p-1"
                  style={{
                    borderRadius: "21px",
                    border: "6px solid #178C91",
                    background: "rgba(255, 255, 255, 0.81)",
                    boxShadow: "0 6px 10px 0 rgba(21, 64, 66, 0.10)",
                  }}
                >
                  <div className="relative">
                    <textarea
                      value={postContent}
                      onChange={(e) => setPostContent(e.target.value)}
                      placeholder="Paste your tweet, caption, or idea here..."
                      className="w-full h-20 sm:h-30 p-4 sm:p-6 rounded-xl border-none resize-none focus:outline-none text-gray-700 placeholder-gray-400 text-base sm:text-lg"
                    />

                    {/* Bottom toolbar */}
                    <div className="flex items-center justify-between p-4 sm:p-6 pt-0">
                      <div className="flex items-center space-x-2">
                        <button>
                          <img src={fileImg} alt="" />
                        </button>
                        <button>
                          <img src={galimg} alt="" />
                        </button>
                      </div>

                      <button
                        onClick={handleStartForFree}
                        style={{
                          background:
                            "linear-gradient(270deg, #0D777C 0.23%, #3AADB2 99.77%)",
                        }}
                        className="bg-teal-600 hover:bg-teal-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-2"
                      >
                        <span>Try For Free</span>
                        <img src={freeImg} alt="" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Auth Modals */}
        {(showModal === "login" || showModal === "register") && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="fixed inset-0 bg-black/20 transition-opacity"></div>
            <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
              <div className="inline-block align-middle rounded-lg text-left overflow-hidden transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                {showModal === "login" ? (
                  <Login
                    onClose={closeModal}
                    onSwitchToRegister={() => setShowModal("register")}
                  />
                ) : (
                  <Register
                    onClose={closeModal}
                    onSwitchToLogin={() => setShowModal("login")}
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Banner;
