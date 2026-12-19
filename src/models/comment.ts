export default interface CommentData {
  id: number;
  title: string;
  body: string;
  user_id: number;
  post_id: number;
  status: string;
  upvote_count: number;
  downvote_count: number;
  created_at: Date;
}
