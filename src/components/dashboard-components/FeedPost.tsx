import { MessageCircle, Share } from "lucide-react";
import image from "../../assets/supportbanner.png";

// import type { FeedPostProps } from "../../pages/DashboardPages/DashboardCommunity";
import type { IPost } from "../../types/post.type";
import {
  useCreateCommentMutation,
  useCreateReactionMutation,
  useGetAllCommentQuery,
} from "../../store/api/comment/commentApi";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";
import { useState } from "react";
import CommentCard from "./CommentCard";
interface IProps {
  post: IPost;
}

const reactions = [
  { id: "CARE", label: "🥰" },
  { id: "LOVE", label: "❤️" },
  { id: "HAHA", label: "😂" },
  { id: "ANGRY", label: "😡" },
];

const FeedPost: React.FC<IProps> = ({ post }) => {
  const [createComment, { isLoading }] = useCreateCommentMutation();
  const [showComment, setShowComment] = useState(false);
  const { data } = useGetAllCommentQuery({ postId: post?.id });
  const [showReactions, setShowReactions] = useState(false);
  const [createReaction] = useCreateReactionMutation();
  const handleSelect = async (reactionId: string) => {
    // console.log("Selected reaction:", reactionId);
    const reactionData = {
      postId: post?.id,
      type: reactionId,
    };
    try {
      const result = await createReaction(reactionData).unwrap();
      console.log({ result });
      if (result?.success) {
        setShowReactions(false);
      } else {
        throw Error(result?.message);
      }
    } catch (error) {
      console.log({ error });
    }
    // Here you can call your API to save the reaction
  };

  const comments = data?.data?.comments;
  // console.log({ comments, postId: post?.id });
  const handleComment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const comment = (form.elements.namedItem("comment") as HTMLTextAreaElement)
      .value;
    const commentData = {
      content: comment,
      postId: post?.id,
    };
    try {
      const result = await createComment(commentData).unwrap();
      console.log({ result });
      if (result?.success) {
        toast.success(result?.message || "Comment added");
        form.reset();
      } else {
        throw Error(result?.message || "Failed to Comment");
      }
    } catch (error: any) {
      toast.error(error?.data?.message || error?.message);
      console.log({ error });
    }
    console.log({ comment });
  };

  return (
    <div key={post.id} className="bg-[#232323] rounded-2xl p-4 sm:p-6">
      <div className="flex items-center gap-3 pb-4 border-b border-[#373737]">
        <img
          src={image}
          alt={"fdvdvb"}
          className="w-6 h-6 sm:w-7 sm:h-7 rounded-full"
        />
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
          <h3 className="font-semibold text-sm sm:text-base">
            {post?.user?.fullName}
          </h3>
          <span className="text-gray-400 text-xs sm:text-sm">
            {formatDistanceToNow(new Date(post?.createdAt), {
              addSuffix: true,
            }).replace("about ", "")}
          </span>
        </div>
      </div>

      <div className="py-3 sm:py-4">
        <p className="mb-2 text-sm sm:text-base">{post?.content}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {["#ProductLaunch", "#TechUpdate", "#Teamwork"].map(
            (hashtag, index) => (
              <span key={index} className="text-teal-400 text-xs sm:text-sm">
                {hashtag}
              </span>
            )
          )}
        </div>

        {post?.image && (
          <img
            src={post?.image as string}
            alt={"dgdfd"}
            className="w-full h-[200px] sm:h-[300px]   rounded-xl object-fill"
          />
        )}
      </div>

      <div className="flex items-center justify-between border-t border-gray-700 pt-4">
        <div className="flex items-center gap-3 sm:gap-6">
          {/* <button className="flex items-center gap-1 sm:gap-2 text-gray-400 hover:text-red-400 transition-colors">
            <div className="flex items-center z-20">
              <FaHeart className="w-4 h-4 sm:w-5 sm:h-5 text-red-400" />
              <BsEmojiGrinFill className="w-4 h-4 sm:w-5 sm:h-5 -z-10 -ml-1 text-yellow-400" />
              <BsEmojiSunglassesFill className="w-4 h-4 sm:w-5 sm:h-5 -z-20 -ml-1 text-yellow-400" />
            </div>
            <span className="text-sm sm:text-base">{post?.totalReaction}</span>
          </button> */}
          <div
            className="relative flex items-center"
            onMouseEnter={() => setShowReactions(true)}
            onMouseLeave={() => setShowReactions(false)}
          >
            <button className="flex items-center gap-1 sm:gap-2 text-gray-400 hover:text-red-400 transition-colors">
              <div className="flex items-center cursor-pointer z-20">
                ❤️😂
                {/* <FaHeart className="w-4 h-4 sm:w-5 sm:h-5 text-red-400" />
                <BsEmojiGrinFill className="w-4 h-4 sm:w-5 sm:h-5 -z-10 -ml-1 text-yellow-400" />
                <BsEmojiSunglassesFill className="w-4 h-4 sm:w-5 sm:h-5 -z-20 -ml-1 text-yellow-400" /> */}
              </div>
              <span className="text-sm sm:text-base">
                {post?.totalReaction}
              </span>
            </button>

            {/* Hover reaction picker */}
            {showReactions && (
              <div className="absolute bottom-[70%] mb-2 left-0 flex gap-2 bg-gray-800 p-2 rounded-xl shadow-lg">
                {reactions.map((reaction) => (
                  <button
                    key={reaction.id}
                    onClick={() => handleSelect(reaction.id)}
                    className="p-1 cursor-pointer rounded-full hover:bg-gray-700 transition-colors"
                  >
                    {reaction.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={() => setShowComment(!showComment)}
            className="cursor-pointer flex items-center gap-1 sm:gap-2 text-gray-400 hover:text-teal-400 transition-colors"
          >
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-sm sm:text-base">{post?.totalComments}</span>
          </button>
          <button className="cursor-pointer flex items-center gap-1 sm:gap-2 text-gray-400 hover:text-blue-400 transition-colors">
            <Share className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline text-sm sm:text-base">Share</span>
          </button>
        </div>
      </div>
      {showComment && (
        <div className="mt-4 space-y-3 ml-6">
          {comments?.map((comment: any) => (
            <CommentCard postId={post?.id} comment={comment} />
          ))}
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-gray-700">
        <form
          onSubmit={handleComment}
          className="flex flex-col sm:flex-row gap-3 bg-[#232323] p-2 rounded-2xl border border-[#414141]"
        >
          <textarea
            required
            name="comment"
            placeholder="Write comment here..."
            className="flex-1 text-white placeholder-gray-200 p-3 rounded-lg resize-none h-12 border-none outline-none text-sm sm:text-base bg-transparent"
          />
          <button
            type="submit"
            className="cursor-pointer bg-gradient-to-r from-[#3AADB2] to-[#0D777C] hover:bg-teal-600 px-4 sm:px-6 py-3 rounded-lg font-medium transition-colors text-sm sm:text-base self-end sm:self-auto"
          >
            {isLoading ? "Commenting..." : "Comment"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeedPost;

//  <div key={post.id} className="bg-[#232323] rounded-2xl p-4 sm:p-6">
//     <div className="flex items-center gap-3 pb-4 border-b border-[#373737]">
//       <img
//         src={post.author.avatar}
//         alt={post.author.name}
//         className="w-6 h-6 sm:w-7 sm:h-7 rounded-full"
//       />
//       <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
//         <h3 className="font-semibold text-sm sm:text-base">
//           {post.name}
//         </h3>
//         <span className="text-gray-400 text-xs sm:text-sm">
//           {post.author.timeAgo}
//         </span>
//       </div>
//     </div>

//     <div className="py-3 sm:py-4">
//       <p className="mb-2 text-sm sm:text-base">{post.content.text}</p>
//       <p className="text-gray-300 mb-4 text-sm sm:text-base leading-relaxed">
//         {post.content.description}
//       </p>

//       <div className="flex flex-wrap gap-2 mb-4">
//         {post.content.hashtags.map((hashtag, index) => (
//           <span key={index} className="text-teal-400 text-xs sm:text-sm">
//             {hashtag}
//           </span>
//         ))}
//       </div>

//       <img
//         src={post.content.image}
//         alt={post.content.imageAlt}
//         className="w-full h-[200px] sm:h-[250px] object-cover rounded-xl"
//       />
//     </div>

//     <div className="flex items-center justify-between border-t border-gray-700 pt-4">
//       <div className="flex items-center gap-3 sm:gap-6">
//         <button className="flex items-center gap-1 sm:gap-2 text-gray-400 hover:text-red-400 transition-colors">
//           <div className="flex items-center z-20">
//             <FaHeart className="w-4 h-4 sm:w-5 sm:h-5 text-red-400" />
//             <BsEmojiGrinFill className="w-4 h-4 sm:w-5 sm:h-5 -z-10 -ml-1 text-yellow-400" />
//             <BsEmojiSunglassesFill className="w-4 h-4 sm:w-5 sm:h-5 -z-20 -ml-1 text-yellow-400" />
//           </div>
//           <span className="text-sm sm:text-base">
//             {post.engagement.likes}
//           </span>
//         </button>
//         <button className="cursor-pointer flex items-center gap-1 sm:gap-2 text-gray-400 hover:text-teal-400 transition-colors">
//           <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
//           <span className="text-sm sm:text-base">
//             {post.engagement.comments}
//           </span>
//         </button>
//         <button className="cursor-pointer flex items-center gap-1 sm:gap-2 text-gray-400 hover:text-blue-400 transition-colors">
//           <Share className="w-4 h-4 sm:w-5 sm:h-5" />
//           <span className="hidden sm:inline text-sm sm:text-base">Share</span>
//         </button>
//       </div>
//     </div>

//     <div className="mt-4 pt-4 border-t border-gray-700">
//       <div className="flex flex-col sm:flex-row gap-3 bg-[#232323] p-2 rounded-2xl border border-[#414141]">
//         <textarea
//           value={commentText}
//           onChange={(e) => setCommentText(e.target.value)}
//           placeholder="Write comment here..."
//           className="flex-1 text-white placeholder-gray-200 p-3 rounded-lg resize-none h-12 border-none outline-none text-sm sm:text-base bg-transparent"
//         />
//         <button className="cursor-pointer bg-gradient-to-r from-[#3AADB2] to-[#0D777C] hover:bg-teal-600 px-4 sm:px-6 py-3 rounded-lg font-medium transition-colors text-sm sm:text-base self-end sm:self-auto">
//           Comment
//         </button>
//       </div>
//     </div>
//   </div>
