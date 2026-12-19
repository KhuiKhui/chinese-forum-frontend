import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { getCommentsFromPostID, getPostFromID } from '../../api/endpoints';
import Comment from '../../components/content/Comment';
import type CommentData from '../../models/comment';
import type PostData from '../../models/post';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';

export default function PostPage() {
  const params = useParams();
  const handle = params.handle!;
  const postID = parseInt(params.postID!);
  const [comments, setComments] = useState<CommentData[]>([]);
  const [currentPost, setCurrentPost] = useState<PostData>();
  useEffect(() => {
    async function fetchComments() {
      const fetchedComments = await getCommentsFromPostID(handle, postID);
      if (!fetchedComments) {
        return;
      }
      setComments(fetchedComments);
    }
    async function fetchPostFromID() {
      const fetchedPost = await getPostFromID(handle, postID);
      if (!fetchedPost) {
        return;
      }
      setCurrentPost(fetchedPost);
    }

    fetchComments();
    fetchPostFromID();
  }, []);

  return (
    <div className="flex size-full flex-col gap-8 px-4 py-2">
      {currentPost && (
        <div className="flex min-h-36 w-full flex-col justify-between">
          <div className="block">
            <Typography variant="h5" component="div">
              {currentPost.title}
            </Typography>
            <Typography
              sx={{ color: 'text.secondary', mb: 1.5 }}
              className="text-ellipsis"
            >
              {currentPost.body}
            </Typography>
          </div>
          <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>
            {currentPost.comment_count} replies
          </Typography>
        </div>
      )}
      <Divider variant="middle" component="div" className="my-2">
        <ArrowDownwardIcon className="size-8 rounded-full bg-slate-50 p-2" />
      </Divider>
      <div className="flex size-full flex-col items-center justify-start gap-2">
        <Typography variant="h6" component="div" className="self-start">
          Comments
        </Typography>
        {comments &&
          comments.map((comment: CommentData) => {
            return <Comment key={`Comment - ${comment.id}`} {...comment} />;
          })}
      </div>
    </div>
  );
}
