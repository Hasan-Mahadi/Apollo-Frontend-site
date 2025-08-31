/* eslint-disable @typescript-eslint/no-explicit-any */
import Line2 from "../assets/Line2.svg";
import gogool from "../assets/gogool.svg";
import apple from "../assets/apple.svg";

import { X } from "lucide-react";

interface RegisterProps {
  onClose: () => void;
}
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRegisterUserMutation } from "../store/api/auth/authApi";
import { toast } from "sonner";
// import { useNavigate } from "react-router-dom";

// ✅ Zod Schema
const registerSchema = z
  .object({
    fullName: z.string().min(1, "Full name is required"),
    username: z.string().min(3, "Username must be at least 3 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Confirm your password"),
    rememberMe: z.boolean().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function Register({ onClose }: RegisterProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });
  const [registerUser, { isLoading }] = useRegisterUserMutation();
  // const navigate = useNavigate();
  const onSubmit = async (data: RegisterFormValues) => {
    console.log("Form Data:", data);
    const registerData = {
      fullName: data?.fullName,
      userName: data?.username,
      password: data?.password,
      email: data?.email,
    };
    try {
      const result = await registerUser(registerData).unwrap();
      console.log({ result });
      if (result?.success) {
        toast.success("Register successfully\n Please Login now");
        onClose();
      } else {
        throw Error(result?.message || "Failed to sign up");
      }
    } catch (error: any) {
      toast.error(
        error?.data?.message || error?.message || "Failed to sign up"
      );
      console.log({ error });
    }
  };

  return (
    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg md:p-8 absolute">
      {/* CardHeader */}
      <div className="relative flex flex-col items-center space-y-2 pb-6">
        <button
          onClick={onClose}
          className="absolute right-0 top-0 text-gray-400 hover:text-gray-600"
          aria-label="Close"
        >
          <X className="h-6 w-6" />
        </button>
        <h1 className="text-3xl font-bold text-gray-800">Register</h1>
        <p className="text-sm text-gray-600">
          Register and get{" "}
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
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Full Name */}
          <div>
            <label
              htmlFor="fullName"
              className="text-sm font-medium text-gray-700 block mb-1"
            >
              Full Name *
            </label>
            <input
              id="fullName"
              placeholder="Name"
              type="text"
              {...register("fullName")}
              className="w-full bg-gray-200 rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-teal-500 focus:ring-teal-500 outline-none"
            />
            {errors.fullName && (
              <p className="text-red-500 text-sm">{errors.fullName.message}</p>
            )}
          </div>

          {/* Username */}
          <div>
            <label
              htmlFor="username"
              className="text-sm font-medium text-gray-700 block mb-1"
            >
              Username *
            </label>
            <input
              id="username"
              placeholder="username"
              type="text"
              {...register("username")}
              className="w-full bg-gray-200 rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-teal-500 focus:ring-teal-500 outline-none"
            />
            {errors.username && (
              <p className="text-red-500 text-sm">{errors.username.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="text-sm font-medium text-gray-700 block mb-1"
            >
              Email *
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
          <div>
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700 block mb-1"
            >
              Password *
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

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="text-sm font-medium text-gray-700 block mb-1"
            >
              Confirm Password *
            </label>
            <input
              id="confirmPassword"
              placeholder="*******"
              type="password"
              {...register("confirmPassword")}
              className="w-full bg-gray-200 rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-teal-500 focus:ring-teal-500 outline-none"
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Remember Me */}
          <div className="flex items-center justify-between text-sm">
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
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            style={{
              background:
                "linear-gradient(270deg, #3AADB2 0.23%, #0D777C 99.77%)",
            }}
            className="w-full disabled:opacity-70 disabled:cursor-not-allowed rounded-md py-2 text-lg font-semibold text-white hover:bg-teal-700 transition-colors"
          >
            {isLoading ? "Loading..." : " Register"}
          </button>
        </form>
        {/* <div className="space-y-4">
          <div>
            <label
              htmlFor="username"
              className="text-sm font-medium text-gray-700 block mb-1"
            >
              Full Name
            </label>
            <input
              id="username"
              placeholder="Name"
              type="text"
              className="w-full bg-gray-200 rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-teal-500 focus:ring-teal-500 outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="username"
              className="text-sm font-medium text-gray-700 block mb-1"
            >
              Username *
            </label>
            <input
              id="username"
              placeholder="username"
              type="text"
              className="w-full bg-gray-200 rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-teal-500 focus:ring-teal-500 outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700 block mb-1"
            >
              Password *
            </label>
            <input
              id="password"
              placeholder="123*******"
              type="password"
              className="w-full bg-gray-200 rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-teal-500 focus:ring-teal-500 outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700 block mb-1"
            >
              Confirm Password *
            </label>
            <input
              id="password"
              placeholder="*******"
              type="password"
              className="w-full bg-gray-200 rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-teal-500 focus:ring-teal-500 outline-none"
            />
          </div>
        </div> */}
        {/* <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="remember-me"
              className="h-4 w-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
            />
            <label htmlFor="remember-me" className="text-gray-700">
              Remember me
            </label>
          </div>
        </div>

        <button
          style={{
            background:
              "linear-gradient(270deg, #3AADB2 0.23%, #0D777C 99.77%)",
          }}
          className="w-full rounded-md bg-teal-600 py-2 text-lg font-semibold text-white hover:bg-teal-700 transition-colors"
        >
          Register
        </button> */}
        <div className="relative flex items-center justify-center">
          <span className="absolute px-2 text-sm text-gray-500">or</span>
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
        </div>
      </div>

      {/* CardFooter */}
      <div className="flex flex-col items-center space-y-4 pt-6">
        <p className="text-sm text-gray-600">
          Already have an account?{" "}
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
            Log in!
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
