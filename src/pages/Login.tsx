/* eslint-disable @typescript-eslint/no-explicit-any */
import Line2 from "../assets/Line2.svg";
// import gogool from "../assets/gogool.svg";
// import apple from "../assets/apple.svg";

import { X } from "lucide-react";
import { jwtDecode } from "jwt-decode";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { useLoginUserMutation } from "../store/api/auth/authApi";
import { useAppDispatch } from "../hooks/useRedux";
import { toast } from "sonner";
import { login } from "../store/Slices/AuthSlice/authSlice";

// ✅ Zod Schema
const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rememberMe: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;
interface LoginProps {
  onClose: () => void;
}
export default function Login({ onClose }: LoginProps) {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });
  const [loginUser, { isLoading }] = useLoginUserMutation();
  const dispatch = useAppDispatch();

  const onSubmit = async (data: LoginFormValues) => {
    console.log("Login Data:", data);
    const loginData = {
      email: data?.email,
      password: data?.password,
    };
    try {
      const result = await loginUser(loginData).unwrap();
      console.log({ result });
      if (result?.success) {
        toast.success("Login successfull");
        const accessToken = result?.data?.accessToken;
        const decoded = jwtDecode(accessToken);
        dispatch(login({ user: decoded, accessToken }));
        navigate("/dashboard/home");
      } else {
        throw Error(result?.message || "Failed to Login");
      }
    } catch (error: any) {
      toast.error(error?.data?.message || error?.message);
      console.log({ error });
    }
  };

  return (
    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg md:p-8 absolute">
      {/* CardHeader */}
      <div className="relative flex flex-col items-center space-y-2 pb-6">
        <Link to="/">
          <button
            onClick={onClose}
            className="absolute right-0 top-0 text-gray-400 hover:text-gray-600"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
        </Link>
        <h1 className="text-3xl font-bold text-gray-800">Sign in</h1>
        <p className="text-sm text-gray-600">
          Log in to get{" "}
          <a
            style={{
              backgroundImage:
                "linear-gradient(270deg, #0D777C 0.23%, #3AADB2 99.77%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
            href="#"
            className="text-teal-600 underline hover:text-teal-700"
          >
            30 free credit
          </a>{" "}
          everyday
        </p>
        <img className="w-40 ml-20 -mt-2" src={Line2} alt="" />
      </div>

      {/* CardContent */}
      <div className="space-y-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="text-sm font-medium text-gray-700 block mb-2"
            >
              Email
            </label>
            <input
              id="email"
              placeholder="example@mail.com"
              type="email"
              {...register("email")}
              className="w-full bg-gray-200 rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-teal-500 focus:ring-teal-500 outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="">
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700 block mb-2"
            >
              Password
            </label>
            <input
              id="password"
              placeholder="123*******"
              type="password"
              {...register("password")}
              className="w-full bg-gray-200 rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-teal-500 focus:ring-teal-500 outline-none"
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>

          {/* Remember Me + Forget Password */}
          <div className="flex items-center justify-between text-sm ">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="remember-me"
                {...register("rememberMe")}
                className="h-4 w-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
              />
              <label htmlFor="remember-me" className="text-gray-700">
                Remember me
              </label>
            </div>
            <Link
              style={{
                backgroundImage:
                  "linear-gradient(270deg, #0D777C 0.23%, #3AADB2 99.77%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
              to={"/forget-password"}
              className="text-teal-600 hover:text-teal-700"
            >
              Forget Password
            </Link>
          </div>

          {/* Submit Button */}
          <button
            disabled={isLoading}
            type="submit"
            style={{
              background:
                "linear-gradient(270deg, #3AADB2 0.23%, #0D777C 99.77%)",
            }}
            className="w-full disabled:opacity-70 disabled:cursor-not-allowed rounded-md bg-teal-600 py-2 text-lg font-semibold text-white hover:bg-teal-700 transition-colors"
          >
            {isLoading ? "Logging..." : "Login"}
          </button>
        </form>
        {/* <div className="relative flex items-center justify-center">
          <span className="absolute  px-2 text-sm text-gray-500">or</span>
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="space-y-3 ">
          <button className="w-full bg-gray-200 flex items-center justify-center space-x-2 rounded-md border border-gray-300  py-2 text-gray-700 hover:bg-gray-50 transition-colors">
            <img src={gogool} alt="" />
            <span>Continue with Google</span>
          </button>
          <button className="w-full bg-gray-200 flex items-center justify-center space-x-2 rounded-md border border-gray-300  py-2 text-gray-700 hover:bg-gray-50 transition-colors">
            <img src={apple} alt="" />
            <span>Continue with Apple ID</span>
          </button>
        </div> */}
      </div>

      {/* CardFooter */}
      <div className="flex flex-col items-center space-y-4 pt-6">
        <p className="text-sm text-gray-600">
          Don&apos;t have an account?{" "}
          <a
            style={{
              backgroundImage:
                "linear-gradient(270deg, #0D777C 0.23%, #3AADB2 99.77%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
            href="/auth/register"
            className="text-teal-600 underline hover:text-teal-700"
          >
            Register for Free!
          </a>
        </p>
        <p className="text-center text-xs text-gray-500">
          We securely process your info and never share your data - privacy and
          sass, both respected.
        </p>
      </div>
    </div>
  );
}
