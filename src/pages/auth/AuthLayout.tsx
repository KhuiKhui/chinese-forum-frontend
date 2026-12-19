import { Outlet } from 'react-router';
import GoBack from '../../components/layout/GoBack';

export default function AuthLayout() {
  return (
    <div className="relative size-full p-4">
      <GoBack to="/" text="Return to Home" />
      <div className="absolute top-1/2 left-1/2 -translate-1/2">
        <Outlet />
      </div>
    </div>
  );
}
