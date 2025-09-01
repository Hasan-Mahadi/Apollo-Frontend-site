import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector } from "../hooks/useRedux";
import {
  selectAccessToken,
  selectUser,
} from "../store/Slices/AuthSlice/authSlice";

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const user = useAppSelector(selectUser);

  const token = useAppSelector(selectAccessToken);
  const location = useLocation();

  // if the user get no token and no user, redirect to the login immediately
  if (!token || !user) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  return children;
};

export default PrivateRoute;
