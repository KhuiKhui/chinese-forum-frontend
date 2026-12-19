import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Search from './Search';
import Profile from './Profile';
import Logo from './Logo';

export default function NavBar() {
  return (
    <Box sx={{ flexGrow: 1, width: '100%' }}>
      <AppBar position="static" className="h-full bg-red-500">
        <Toolbar className="relative flex h-full items-center justify-between">
          <Logo />
          <Search />
          <Profile />
        </Toolbar>
      </AppBar>
    </Box>
  );
}
