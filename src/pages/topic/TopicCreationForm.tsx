import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import { useState } from 'react';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { addPost } from '../../api/endpoints';
import Tooltip from '@mui/material/Tooltip';

export default function TopicCreationForm({ handle }: { handle: string }) {
  const [open, setOpen] = useState(false);

  function handleClickOpen() {
    setOpen(true);
  }

  function handleClose() {
    setOpen(false);
    formik.resetForm();
  }

  const validationSchema = yup.object({
    title: yup
      .string()
      .max(200, 'Message too long. The maximum is 200 characters.'),
    body: yup.string(),
  });

  const formik = useFormik({
    initialValues: {
      title: '',
      body: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      handleClose();
      await addPost(handle, values.title, values.body);
      window.location.reload();
    },
  });
  const isLoggedIn = Boolean(localStorage.getItem('isLoggedIn'));

  return (
    <>
      <Tooltip
        title={isLoggedIn ? 'Create a new post...' : 'Log in to post...'}
      >
        <span>
          <Fab
            variant="extended"
            color="primary"
            aria-label="create new post"
            size="medium"
            onClick={handleClickOpen}
            disabled={!isLoggedIn}
          >
            <AddIcon sx={{ mr: 1 }} />
            Create new Post
          </Fab>
        </span>
      </Tooltip>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Create new Post</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Fill in the details of your post. Make sure to abide by /z/{handle}
            's rules and regulations!
          </DialogContentText>
          <form
            onSubmit={formik.handleSubmit}
            id="post-creation-form"
            className="flex flex-col gap-4"
          >
            <TextField
              autoFocus
              required
              margin="dense"
              id="title"
              name="title"
              label="Title"
              type="text"
              fullWidth
              variant="standard"
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.title && Boolean(formik.errors.title)}
              helperText={formik.touched.title && formik.errors.title}
            />
            <TextField
              required
              multiline
              rows={4}
              margin="dense"
              id="body"
              name="body"
              label="Body"
              type="text"
              fullWidth
              variant="standard"
              value={formik.values.body}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.body && Boolean(formik.errors.body)}
              helperText={formik.touched.body && formik.errors.body}
              className="whitespace-pre-wrap"
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit" form="post-creation-form">
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
