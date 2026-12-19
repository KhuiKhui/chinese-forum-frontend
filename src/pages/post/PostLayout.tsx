import { Outlet } from 'react-router';

export default function PostLayout() {
  return (
    <div className="size-full">
      <Outlet />
    </div>
  );
}
