import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import {
  getCommentsFromPostID,
  getPostFromID,
  getReactionsFromID,
} from '../../api/endpoints';
import Comment from '../../components/content/Comment';
import type CommentData from '../../models/comment';
import type ReactionData from '../../models/reaction';
import type PostData from '../../models/post';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import PostCreationForm from './PostCreationForm';

export default function PostPage() {
  const params = useParams();
  const handle = params.handle!;
  const postID = parseInt(params.postID!);
  const [comments, setComments] = useState<CommentData[]>([]);
  const [reactions, setReactions] = useState<ReactionData[]>([]);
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
    async function fetchReactionsFromID() {
      const fetchedReactions = await getReactionsFromID(handle, postID);
      if (!fetchedReactions) {
        return;
      }
      console.log(fetchedReactions);
      setReactions(fetchedReactions);
    }

    fetchReactionsFromID();
    fetchPostFromID();
    fetchComments();
  }, []);
  return (
    <div className="flex size-full flex-col gap-4 px-4 py-2">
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
      <Divider variant="fullWidth" />
      <PostCreationForm handle={handle} postID={postID} />

      <Typography variant="h6" component="div" className="self-start">
        Comments
      </Typography>
      <div className="flex size-full flex-col items-center justify-start gap-2 overflow-auto">
        {comments &&
          comments.map((comment: CommentData) => {
            return (
              <Comment
                key={`Comment - ${comment.id}`}
                {...comment}

                reaction={
                  reactions.find(
                    (reaction) => reaction.comment_id === comment.id,
                  )?.reaction
                }
              />
            );
          })}
      </div>
    </div>
  );
}
