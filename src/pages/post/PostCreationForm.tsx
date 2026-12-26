import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { addComment } from '../../api/endpoints';
import Tooltip from '@mui/material/Tooltip';

export default function PostCreationForm({
  handle,
  postID,
}: {
  handle: string;
  postID: number;
}) {
  const isLoggedIn = Boolean(localStorage.getItem('isLoggedIn'));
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
      <Tooltip title={isLoggedIn ? 'Add a comment...' : 'Log in to comment...'}>
        <span>
          <Button
            disabled={!formik.values.body.trim() || !isLoggedIn}
            type="submit"
            variant="contained"
            form="comment-form"
          >
            Comment
          </Button>
        </span>
      </Tooltip>
    </form>
  );
}
