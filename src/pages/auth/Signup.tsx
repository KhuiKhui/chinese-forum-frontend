import { useFormik } from 'formik';
import { signup } from '../../api/auth';
import { useNavigate } from 'react-router';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import * as yup from 'yup';
import { useState } from 'react';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';

const validationSchema = yup.object({
  username: yup
    .string()
    .matches(/^[a-z0-9_]+$/, 'Only letters, numbers, and underscores allowed')
    .required('Username is required'),
  password: yup
    .string()
    .min(8, 'Password should be of minimum 8 characters length')
    .required('Password is required'),
});

export default function Signup() {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      username: '',
      password: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      if (await signup(values.username, values.password)) {
        navigate('/');
      }
    },
  });
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Card className="p-8" raised variant="outlined" sx={{ width: 350 }}>
      <CardContent className="flex size-full flex-col items-center gap-8">
        <Typography className="font-bold" variant="h6">
          Sign up
        </Typography>
        <form
          className="flex size-full flex-col items-center gap-8 text-wrap"
          onSubmit={formik.handleSubmit}
        >
          <TextField
            className="size-full"
            type="text"
            name="username"
            id="outlined-basic"
            label="Username"
            variant="outlined"
            value={formik.values.username}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.username && Boolean(formik.errors.username)}
            helperText={formik.touched.username && formik.errors.username}
          />
          <FormControl
            variant="outlined"
            error={formik.touched.password && Boolean(formik.errors.password)}
          >
            <InputLabel htmlFor="login-pw">Password</InputLabel>
            <OutlinedInput
              itemID="login-pw"
              type={showPassword ? 'text' : 'password'}
              name="password"
              id="outlined-basic"
              label="Password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              aria-describedby="login-pw-error"
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label={
                      showPassword
                        ? 'hide the password'
                        : 'display the password'
                    }
                    onClick={() => {
                      setShowPassword((show) => !show);
                    }}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
            />
            <FormHelperText id="login-pw-error">
              {formik.errors.password}
            </FormHelperText>
          </FormControl>
          <Button variant="contained" type="submit">
            Submit
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
