import { Formik, Form, Field, ErrorMessage } from 'formik';
import { authenticate } from '../../api/endpoints';
import { useNavigate } from 'react-router';
import Button from '@mui/material/Button';

export default function Login() {
  const navigate = useNavigate();
  return (
    <Formik
      initialValues={{ username: '', password: '' }}
      validate={(values) => {
        const errors: { username?: string } = {};
        if (!values.username) {
          errors.username = 'Required';
        } else if (!/^[A-Z0-9._%+-]/i.test(values.username)) {
          errors.username = 'Invalid email address';
        }
        return errors;
      }}
      onSubmit={(values, { setSubmitting }) => {
        authenticate(values.username, values.password);
        navigate('/');
        // setTimeout(() => {
        //   alert(JSON.stringify(values, null, 2));
        //   setSubmitting(false);
        // }, 400);
      }}
    >
      {({ isSubmitting }) => (
        <Form className="flex flex-col items-center gap-4 rounded-md border-2 border-gray-500 p-4">
          <span className="font-bold">Login</span>
          <Field
            type="text"
            name="username"
            className="border-2 border-black"
          />
          <ErrorMessage name="username" component="div" />
          <Field
            type="password"
            name="password"

            className="border-2 border-black"
          />
          <ErrorMessage name="password" component="div" />
          <Button variant="contained" type="submit" disabled={isSubmitting}>
            Submit
          </Button>
        </Form>
      )}
    </Formik>
  );
}
