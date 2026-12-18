import { Outlet } from 'react-router';

export default function TopicLayout() {
  return (
    <div className="size-full">
      <Outlet />
    </div>
  );
}
