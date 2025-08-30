import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { useCreateCommentMutation } from "../../store/api/comment/commentApi";
import { toast } from "sonner";

type UserProfile = {
  profilePhoto?: string;
};

type User = {
  fullName: string;
  userName: string;
  email: string;
  userProfile: UserProfile;
};

type CommentType = {
  id: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  parentId: string | null;
  postId: string;
  replies: CommentType[];
  user: User;
  userId: string;
};

function CommentCard({
  comment,
  postId,
}: {
  comment: CommentType;
  postId: string;
}) {
  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [replyComment, { isLoading }] = useCreateCommentMutation();
  const timeAgo = formatDistanceToNow(new Date(comment.createdAt), {
    addSuffix: true,
  }).replace("about ", "");

  const handleReplySubmit = async () => {
    if (!replyText.trim()) return;

    const commentData = {
      content: replyText,
      postId,
      parentId: comment?.id,
    };
    try {
      const result = await replyComment(commentData).unwrap();
      //   console.log({ result });
      if (result?.success) {
        setReplyText("");
        setShowReply(false);
      } else {
        throw Error(result?.message || "Failed to Comment");
      }
    } catch (error: any) {
      toast.error(error?.data?.message || error?.message);
      console.log({ error });
    }
  };

  return (
    <div className="flex flex-col gap-2 p-3 bg-[#1a1a11] rounded-md">
      <div className="flex items-start gap-3">
        {/* Avatar */}
        {comment?.user?.userProfile?.profilePhoto ? (
          <img
            src={comment.user.userProfile?.profilePhoto}
            alt={comment.user.fullName}
            className="w-8 h-8 rounded-full object-cover"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-teal-300 to-teal-600 flex items-center justify-center text-white">
            {comment?.user?.fullName
              ?.split(" ")
              .filter(Boolean)
              .slice(0, 2)
              .map((word) => word[0]?.toUpperCase())
              .join("")}
          </div>
        )}

        {/* Content */}
        <div className="flex flex-col flex-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold">{comment.user.fullName}</span>
            <span className="text-gray-400 text-xs">{timeAgo}</span>
          </div>
          <p className="text-gray-100">{comment?.content}</p>

          {/* Actions */}
          <div className="flex w-full gap-4 mt-2">
            <button
              className="text-sm cursor-pointer text-gray-500 gap-1 "
              onClick={() => setShowReply((prev) => !prev)}
            >
              Reply
            </button>
          </div>

          {/* Reply input */}
          {showReply && (
            <div className="mt-2 flex gap-2">
              <input
                type="text"
                placeholder="Write a reply..."
                value={replyText}
                required
                onChange={(e) => setReplyText(e.target.value)}
                className="flex-1 p-2 rounded-lg bg-gray-800 text-white outline-none text-sm"
              />
              <button
                onClick={handleReplySubmit}
                className="px-3 py-1 rounded-lg bg-teal-600 text-white text-sm hover:bg-teal-700 transition-colors"
              >
                {isLoading ? "Replying..." : "Reply"}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Nested replies */}
      {comment.replies?.length > 0 && (
        <div className="ml-10 mt-2 flex flex-col gap-2">
          {comment.replies.map((reply) => (
            <CommentCard postId={postId} key={reply.id} comment={reply} />
          ))}
        </div>
      )}
    </div>
  );
}

export default CommentCard;
