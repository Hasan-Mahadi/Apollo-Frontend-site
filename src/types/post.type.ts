export type UserProfile = {
  profilePhoto: string | null;
};

export type User = {
  id: string;
  fullName: string;
  userName: string;
  email: string;
  userProfile: UserProfile;
};

export type Reaction = {
  id: string;
  type: string; // e.g. "like", "love", "haha" etc.
  userId: string;
};

export interface IPost {
  id: string;
  content: string;
  image: string | null;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  userId: string;
  user: User;
  reactions: Reaction[];
  totalComments: number;
  totalReaction: number;
}
