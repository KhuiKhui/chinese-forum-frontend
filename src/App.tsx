import { createBrowserRouter } from 'react-router';
import Signup from './pages/auth/Signup.tsx';
import Login from './pages/auth/Login.tsx';
import { RouterProvider } from 'react-router';
import MainLayout from './pages/MainLayout.tsx';
import Home from './pages/Home.tsx';
import AuthLayout from './pages/auth/AuthLayout.tsx';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import TopicLayout from './pages/topic/TopicLayout.tsx';
import TopicPage from './pages/topic/TopicPage.tsx';
import PostPage from './pages/post/PostPage.tsx';
import PostLayout from './pages/post/PostLayout.tsx';
import './utils/i18n.ts';

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      {
        element: <TopicLayout />,
        path: '/z',
        children: [
          {
            path: ':handle',
            element: <TopicPage />,
            children: [],
          },
        ],
      },
      {
        element: <PostLayout />,
        path: '/z/:handle/:postID',
        children: [
          {
            path: 'comments',
            element: <PostPage />,
          },
        ],
      },
    ],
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

const theme = createTheme({
  typography: {
    fontFamily: 'Ubuntu',
  },
});

function App() {
  return (
    <div className="size-full overflow-hidden">
      <ThemeProvider theme={theme}>
        <RouterProvider router={router} />;
      </ThemeProvider>
    </div>
  );
}

export default App;
