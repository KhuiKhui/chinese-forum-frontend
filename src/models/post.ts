export default interface PostData {
  id: number;
  topic_handle: string;
  title: string;
  body: string;
  user_id: number;
  status: string;
  created_at: Date;
}
