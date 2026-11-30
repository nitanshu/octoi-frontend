export type VoteDirection = "upvote" | "downvote";

export type EventItem = {
  id: number;
  title: string;
  upvotes_count: number;
  downvotes_count: number;
  total_votes_count: number;
  current_user_vote: VoteDirection | null;
};

export type FilterMode = "all" | "voted" | "top";