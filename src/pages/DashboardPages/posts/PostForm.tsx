import { useState } from "react";
import { set, useForm } from "react-hook-form";
import { FaWandMagicSparkles } from "react-icons/fa6";
import { Camera } from "lucide-react";
import { useCreatePostMutation } from "../../../store/api/post/postApi";
import { toast } from "sonner";

type PostFormValues = {
  postText: string;
  photo?: FileList;
};

export default function PostForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    // watch,
  } = useForm<PostFormValues>();

  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [createPost, { isLoading }] = useCreatePostMutation();
  const onSubmit = async (data: PostFormValues) => {
    console.log("Post submitted:", data);
    const formData = new FormData();
    formData.append("content", data.postText);
    if (file) {
      console.log("Here");
      formData.append("image", file);
    }
    // console.log(data.photo[0]);

    try {
      const result = await createPost(formData).unwrap();
      console.log({ result });
      if (result?.success) {
        toast.success(result?.message || "Post uploaded successfully");
        setPreview(null);
        reset();
      } else {
        throw Error(result?.message || "Failed to upload post");
      }
    } catch (error: any) {
      toast.error(error?.data?.message || error?.message);
      console.log({ error });
    }
  };

  //   const photoFile = watch("photo");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      setFile(file);
    } else {
      setPreview(null);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full">
      {/* Input + Buttons */}
      <div className="flex flex-col sm:flex-row bg-[#232323] rounded-2xl p-3 sm:p-4 items-stretch sm:items-center gap-3 sm:gap-4">
        <input
          type="text"
          placeholder="What is in your mind today?"
          className="flex-1 text-white placeholder-[#A4A4A4] p-3 rounded-xl resize-none border-none outline-none text-sm sm:text-base bg-transparent"
          {...register("postText", {
            required: "Post cannot be empty",
            minLength: {
              value: 3,
              message: "Post must be at least 3 characters",
            },
            maxLength: {
              value: 400,
              message: "Post cannot exceed 400 characters",
            },
          })}
        />
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <button
            type="button"
            className="cursor-pointer flex items-center justify-center gap-2 bg-[#323232] hover:bg-gray-600 px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg transition-colors text-sm sm:text-base"
          >
            <span className="hidden sm:inline">Ask SiPT</span>
            <span className="sm:hidden">SiPT</span>
            <FaWandMagicSparkles className="w-4 h-4 text-teal-400" />
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="cursor-pointer disabled:opacity-70 bg-gradient-to-r from-[#3AADB2] to-[#0D777C] hover:bg-teal-600 px-4 sm:px-6 py-2.5 sm:py-2 rounded-lg font-medium transition-colors text-sm sm:text-base"
          >
            {isLoading ? "Posting..." : "Post"}
          </button>
        </div>
      </div>

      {/* Error Message */}
      {errors.postText && (
        <p className="text-red-500 text-sm mt-1">{errors.postText.message}</p>
      )}

      {/* Add Photos + Preview */}
      <div className="flex items-center  mt-3 gap-8">
        <label className="flex items-center cursor-pointer gap-2 bg-[#323232] p-3 rounded-2xl text-gray-400 hover:text-teal-400 transition-colors text-sm sm:text-base">
          <span>Add Photos</span>
          <Camera className="w-4 h-4 sm:w-5 sm:h-5" />
          <input
            type="file"
            accept="image/*"
            className="hidden"
            {...register("photo")}
            onChange={handleFileChange}
          />
        </label>

        {/* Image Preview */}
        {preview && (
          <div className="w-24 h-12 rounded-lg overflow-hidden border border-gray-600">
            <img
              src={preview}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>
    </form>
  );
}
