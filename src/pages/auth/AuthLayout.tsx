import Link from '@mui/material/Link';
import { Outlet } from 'react-router';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';

export default function AuthLayout() {
  return (
    <div className="relative size-full p-4">
      <Link
        href="/"
        className="mb-auto flex items-center gap-2 self-start font-bold transition-all hover:-translate-x-1"
        underline="none"
      >
        <ArrowBackRoundedIcon className="size-8" />
        Return to home
      </Link>
      <div className="absolute top-1/2 left-1/2 -translate-1/2">
        <Outlet />
      </div>
    </div>
  );
}
