import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import {
  addComment,
  getCommentsFromPostID,
  getPostFromID,
} from '../../api/endpoints';
import Comment from '../../components/content/Comment';
import type CommentData from '../../models/comment';
import type PostData from '../../models/post';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useFormik } from 'formik';
import * as yup from 'yup';
import Divider from '@mui/material/Divider';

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

  const validationSchema = yup.object({
    body: yup.string(),
  });

  const formik = useFormik({
    initialValues: {
      body: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      formik.resetForm();
      await addComment(handle, values.body, postID);
      window.location.reload();
    },
  });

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
      <form
        onSubmit={formik.handleSubmit}
        id="comment-form"
        className="flex w-full items-center justify-between gap-4"
      >
        <TextField
          autoFocus
          required
          fullWidth
          multiline
          margin="dense"
          type="text"
          label="What do you think?"
          name="body"
          id="comment-body"
          variant="standard"
          value={formik.values.body}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.body && Boolean(formik.errors.body)}
          // helperText={formik.touched.body && formik.errors.body}
        />
        <Button
          disabled={!formik.values.body.trim()}
          type="submit"
          variant="contained"
          form="comment-form"
        >
          Comment
        </Button>
      </form>
      <Typography variant="h6" component="div" className="self-start">
        Comments
      </Typography>
      <div className="flex size-full flex-col items-center justify-start gap-2 overflow-auto">
        {comments &&
          comments.map((comment: CommentData) => {
            return <Comment key={`Comment - ${comment.id}`} {...comment} />;
          })}
      </div>
    </div>
  );
}
