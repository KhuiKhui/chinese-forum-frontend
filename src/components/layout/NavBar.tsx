import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Search from './Search';
import Profile from './Profile';
import { Link } from 'react-router';

export default function NavBar() {
  return (
    <Box sx={{ flexGrow: 1, width: '100%' }}>
      <AppBar position="static" className="h-full bg-red-500">
        <Toolbar className="flex h-full items-center justify-between">
          <Link to="/">
            <Typography
              variant="h6"
              component="div"
              className="font-bold text-white"
            >
              Hanzi Market
            </Typography>
          </Link>
          <Search />
          <Profile />
        </Toolbar>
      </AppBar>
    </Box>
  );
}
