// import React, { useEffect, useState } from "react";
// import how1 from "../../assets/how-1.svg";
// import start1 from "../../assets/Star1.svg";
// import howit2 from "../../assets/howit-2.svg";
// import how3 from "../../assets/how-3.svg";
// import howicon from "../../assets/howicon.svg";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";

// const HowItWorks: React.FC = () => {
//   const navigate = useNavigate();
//   const [isAuthenticated, setIsAuthenticated] = useState(false);

//   // Get authentication state from Redux
//   const authState = useSelector((state: any) => state.auth);

//   // Update local state when Redux state changes
//   useEffect(() => {
//     if (authState.user && authState.accessToken) {
//       setIsAuthenticated(true);
//     } else {
//       setIsAuthenticated(false);
//     }
//   }, [authState]);

//   const scrollToFeed = () => {
//     const feedSection = document.getElementById("feed");
//     if (feedSection) {
//       const offset = 120;
//       const elementPosition = feedSection.offsetTop - offset;

//       window.scrollTo({
//         top: elementPosition,
//         behavior: "smooth",
//       });
//     }
//   };

//   const handleStartForFree = () => {
//     // Check both local state and Redux state for authentication
//     const userIsAuthenticated =
//       isAuthenticated || (authState.user && authState.accessToken);

//     if (userIsAuthenticated) {
//       navigate("/dashboard");
//     } else {
//       navigate("/auth/login");
//     }
//   };

//   return (
//     <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl font-bold text-gray-900 mb-4">
//             How It Works?
//           </h2>
//         </div>

//         {/* Steps Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
//           {/* Step 1 */}
//           <div className="flex flex-col items-center text-center">
//             <img src={how1} alt="" />
//             <div className="flex items-center gap-3 pt-2 mb-4">
//               <img src={start1} alt="" />

//               <h3 className="text-xl min-w-max font-semibold text-gray-900">
//                 Paste your draft or write a quick thought
//               </h3>
//             </div>

//             <p className="text-gray-600 text-sm leading-relaxed">
//               Got a messy, cringey, or just plain boring idea? Drop it into SIPT
//               and pick the tone you wish you could naturally write in - Savage,
//               Professional, Sad, Flirty, and more.
//             </p>
//           </div>

//           {/* Step 2 */}
//           <div className="flex flex-col items-center text-center">
//             {/* Processing Mockup */}
//             <img src={howit2} alt="" />
//             <div className="flex items-center gap-3 pt-2 mb-4">
//               <img src={start1} alt="" />

//               <h3 className="text-xl font-semibold text-gray-900">
//                 Let SIPT handle the hard part
//               </h3>
//             </div>

//             <p className="text-gray-600 text-sm leading-relaxed">
//               Our brutally honest (but helpful) AI rewrites your post to match
//               the tone you picked - so you don't accidentally sound like a
//               try-hard, a jerk, or a confused philosopher.
//             </p>
//           </div>

//           {/* Step 3 */}
//           <div className="flex flex-col items-center text-center">
//             {/* Output Mockup */}
//             <img src={how3} alt="" />
//             <div className="flex items-center gap-3 pt-2 mb-4">
//               <img src={start1} alt="" />

//               <h3 className="text-xl font-semibold text-gray-900">
//                 Get ready to share output in seconds
//               </h3>
//             </div>

//             <p className="text-gray-600 text-sm leading-relaxed">
//               Copy it. Post it on your socials. Or share it with the SIPT
//               community feed for some upvotes, laughs, or savage roasts. Your
//               voice, only better.
//             </p>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
//           <button
//             onClick={handleStartForFree}
//             style={{
//               background:
//                 "linear-gradient(270deg, #0D777C 0.23%, #3AADB2 99.77%)",
//             }}
//             className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700  shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
//           >
//             Start For Free
//           </button>
//           <button
//             onClick={scrollToFeed}
//             style={{
//               background:
//                 "linear-gradient(270deg, #0D777C 0.23%, #3AADB2 99.77%)",
//             }}
//             className="text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-200 transition-colors flex items-center gap-2 border border-teal-200"
//           >
//             <img src={howicon} alt="" />
//             See Examples
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HowItWorks;


import React, { useEffect, useState } from "react";
import how1 from "../../assets/how-1.svg";
import start1 from "../../assets/Star1.svg";
import howit2 from "../../assets/howit-2.svg";
import how3 from "../../assets/how-3.svg";
import howicon from "../../assets/howicon.svg";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Login from "../../pages/Login";


const HowItWorks: React.FC = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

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

  const scrollToFeed = () => {
    const feedSection = document.getElementById("feed");
    if (feedSection) {
      const offset = 120;
      const elementPosition = feedSection.offsetTop - offset;

      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });
    }
  };

  const handleStartForFree = () => {
    // Check both local state and Redux state for authentication
    const userIsAuthenticated =
      isAuthenticated || (authState.user && authState.accessToken);

    if (userIsAuthenticated) {
      navigate("/dashboard");
    } else {
      // Show login modal instead of navigating to login page
      setShowLoginModal(true);
    }
  };

  const closeLoginModal = () => {
    setShowLoginModal(false);
  };

  return (
    <>
      <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works?
            </h2>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center">
              <img src={how1} alt="" />
              <div className="flex items-center gap-3 pt-2 mb-4">
                <img src={start1} alt="" />

                <h3 className="text-xl min-w-max font-semibold text-gray-900">
                  Paste your draft or write a quick thought
                </h3>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed">
                Got a messy, cringey, or just plain boring idea? Drop it into SIPT
                and pick the tone you wish you could naturally write in - Savage,
                Professional, Sad, Flirty, and more.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center">
              {/* Processing Mockup */}
              <img src={howit2} alt="" />
              <div className="flex items-center gap-3 pt-2 mb-4">
                <img src={start1} alt="" />

                <h3 className="text-xl font-semibold text-gray-900">
                  Let SIPT handle the hard part
                </h3>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed">
                Our brutally honest (but helpful) AI rewrites your post to match
                the tone you picked - so you don't accidentally sound like a
                try-hard, a jerk, or a confused philosopher.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center">
              {/* Output Mockup */}
              <img src={how3} alt="" />
              <div className="flex items-center gap-3 pt-2 mb-4">
                <img src={start1} alt="" />

                <h3 className="text-xl font-semibold text-gray-900">
                  Get ready to share output in seconds
                </h3>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed">
                Copy it. Post it on your socials. Or share it with the SIPT
                community feed for some upvotes, laughs, or savage roasts. Your
                voice, only better.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleStartForFree}
              style={{
                background:
                  "linear-gradient(270deg, #0D777C 0.23%, #3AADB2 99.77%)",
              }}
              className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700  shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Start For Free
            </button>
            <button
              onClick={scrollToFeed}
              style={{
                background:
                  "linear-gradient(270deg, #0D777C 0.23%, #3AADB2 99.77%)",
              }}
              className="text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-200 transition-colors flex items-center gap-2 border border-teal-200"
            >
              <img src={howicon} alt="" />
              See Examples
            </button>
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black/20 transition-opacity"></div>
          <div className="flex items-start justify-center min-h-screen pt-16 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="inline-block align-bottom rounded-lg text-left overflow-hidden transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <Login onClose={closeLoginModal} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HowItWorks;