import { createBrowserRouter } from 'react-router';
import Signup from './pages/auth/Signup.tsx';
import Login from './pages/auth/Login.tsx';
import { RouterProvider } from 'react-router';
import MainLayout from './pages/MainLayout.tsx';
import Home from './pages/Home.tsx';
import AuthLayout from './pages/auth/AuthLayout.tsx';

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [{ index: true, element: <Home /> }],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/signup',
        element: <Signup />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
