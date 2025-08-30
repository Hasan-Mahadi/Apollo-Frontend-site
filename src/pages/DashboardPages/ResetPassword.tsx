import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { useResetPasswordMutation } from "../../store/api/auth/authApi";
// import { useRouter } from "next/navigation"; // For Next.js App Router

// Zod schema for reset password
const resetPasswordSchema = z
  .object({
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z
      .string()
      .min(6, "Confirm Password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

export default function ResetPasswordPage() {
  //   const router = useRouter();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const [searchParam] = useSearchParams();
  const token = searchParam.get("token");
  const [resetPassword] = useResetPasswordMutation();

  const onSubmit = async (data: ResetPasswordFormValues) => {
    console.log("Reset password to:", data.password);
    const resetData = {
      password: data?.password,
      token,
    };
    try {
      const result = await resetPassword(resetData).unwrap();
      console.log({ result });
      if (result?.success) {
        toast.success(
          `${
            result?.message || "Password Reset Successfully"
          }.\n Plaese Login Again`
        );
        navigate("/");
      } else {
        throw Error(result?.message || "Failed to Reset Password");
      }
    } catch (error: any) {
      toast.error(error?.data?.message || error?.message);
      console.log({ error });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        {/* Go Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-4 text-teal-600 hover:underline"
        >
          &larr; Go Back
        </button>

        <h2 className="text-2xl font-semibold mb-6 text-center">
          Reset Password
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* New Password */}
          <div>
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700 block mb-1"
            >
              New Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter new password"
              {...register("password")}
              className="w-full bg-gray-200 rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-teal-500 focus:ring-teal-500 outline-none"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="text-sm font-medium text-gray-700 block mb-1"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm new password"
              {...register("confirmPassword")}
              className="w-full bg-gray-200 rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-teal-500 focus:ring-teal-500 outline-none"
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-md bg-teal-600 py-2 text-lg font-semibold text-white hover:bg-teal-700 transition-colors"
          >
            {isSubmitting ? "Resetting..." : "Reset Password"}
          </button>
        </form>
      </div>
    </div>
  );
}
