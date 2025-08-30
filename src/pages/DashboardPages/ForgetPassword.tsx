import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useForgetPasswordMutation } from "../../store/api/auth/authApi";
import { toast } from "sonner";
// import { useRouter } from "next/navigation"; // For Next.js App Router

// Zod schema for validation
const forgetPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email"),
});

type ForgetPasswordFormValues = z.infer<typeof forgetPasswordSchema>;

export default function ForgetPasswordPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ForgetPasswordFormValues>({
    resolver: zodResolver(forgetPasswordSchema),
  });
  const [forgetPassword] = useForgetPasswordMutation();

  const onSubmit = async (data: ForgetPasswordFormValues) => {
    try {
      const result = await forgetPassword(data).unwrap();
      console.log({ result });
      if (result?.success) {
        toast.success(result?.message || "Reset link sned to your email");
        reset();
      } else {
        throw Error(result?.message || "Failed to Send Email");
      }
    } catch (error: any) {
      toast.error(error?.data?.message || error?.message);
      console.log({ error });
    }
    console.log("Send reset email to:", data.email);
    // Call your API here to send reset password email
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        {/* Go Back Button */}
        <button
          onClick={() => navigate(-1)} // or router.push("/login") to go explicitly to login page
          className="mb-4 text-teal-600 hover:underline"
        >
          &larr; Go Back
        </button>

        <h2 className="text-2xl font-semibold mb-6 text-center">
          Forget Password
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="text-sm font-medium text-gray-700 block mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              {...register("email")}
              className="w-full bg-gray-200 rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-teal-500 focus:ring-teal-500 outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-md bg-teal-600 py-2 text-lg font-semibold text-white hover:bg-teal-700 transition-colors"
          >
            {isSubmitting ? "Sending..." : "Send Reset Link"}
          </button>
        </form>
      </div>
    </div>
  );
}
