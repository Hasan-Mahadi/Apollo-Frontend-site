import { createBrowserRouter, useNavigate } from "react-router-dom";

import NotFound from "../pages/NotFound";

import Home from "../pages/Home";
import MainLayout from "../Layout/MainLayout";
import DashboardLayout from "../Layout/DashboardLayout";
import DashboardHome from "../pages/DashboardPages/DashboardHome";
import DashboardCommunity from "../pages/DashboardPages/DashboardCommunity";
import DashboardPAckageandPricing from "../pages/DashboardPages/DashboardPAckageandPricing";
import DasboardDisclaimer from "../pages/DashboardPages/DasboardDisclaimer";
import DashboardSupportCenter from "../pages/DashboardPages/DashboardSupportCenter";

import PremiumCheckout from "../pages/DashboardPages/PremiumCheckout";
import Profile from "../pages/DashboardPages/Profile";
import ContactForm from "../components/ContactForm";
import HowItWorks from "../components/Home-page/HowItWorks";
import SocialPostsMarquee from "../components/Home-page/PostCard";
import ForgetPasswordPage from "../pages/DashboardPages/ForgetPassword";
import ResetPasswordPage from "../pages/DashboardPages/ResetPassword";
import PrivateRoute from "./PrivateRoute";
import Login from "../pages/Login";
import Register from "../pages/Register";
// import SubscriptionCheck from "../pages/SubscriptionCheck/SubscriptionCheck";

const LoginPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Login
        onClose={() => navigate("/")}
        onSwitchToRegister={() => navigate("/auth/register")}
      />
    </div>
  );
};

const RegisterPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen overflow-y-scroll bg-gray-50">
      <Register
        onClose={() => navigate("/")}
        onSwitchToLogin={() => navigate("/auth/login")}
      />
    </div>
  );
};

const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
    ],
  },

  {
    path: "/auth/login",
    element: <LoginPage />,
  },
  {
    path: "/auth/register",
    element: <RegisterPage />,
  },

  {
    path: "/forget-password",
    element: <ForgetPasswordPage />,
  },
  {
    path: "/reset-password",
    element: <ResetPasswordPage />,
  },

  {
    path: "/about",
    element: <HowItWorks />,
  },
  {
    path: "/feed",
    element: <SocialPostsMarquee />,
  },
  {
    path: "/contact",
    element: <ContactForm />,
  },

  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),

    children: [
      {
        index: true,
        path: "/dashboard",
        element: <DashboardHome />,
      },
      {
        index: true,
        path: "/dashboard/home",
        element: <DashboardHome />,
      },
      {
        path: "/dashboard/profile",
        element: <Profile />,
      },
      // {
      //   path: "/dashboard/community",
      //   element: <DashboardCommunity></DashboardCommunity>,
      // },

      {
        path: "/dashboard/community",
        element: (
          // <PrivateRoute>
          //   <SubscriptionCheck>
              <DashboardCommunity />
          //   </SubscriptionCheck>
          // </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/package",
        element: <DashboardPAckageandPricing />,
      },
      {
        path: "/dashboard/package/premium-checkout/:planId",
        element: <PremiumCheckout />,
      },
      {
        path: "/dashboard/disclaimer",

        element: <DasboardDisclaimer />,
      },
      {
        path: "/dashboard/support",
        element: <DashboardSupportCenter />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default routes;
