import { Outlet } from 'react-router';

export default function AuthLayout() {
  return (
    <div className="flex size-full flex-col items-center justify-center">
      <Outlet />
    </div>
  );
}
