import { Outlet } from 'react-router';
import NavBar from '../components/layout/NavBar';

export default function MainLayout() {
  return (
    <div className="flex size-full flex-col items-center justify-center">
      <NavBar />
      <div className="size-full overflow-scroll p-8">
        <Outlet />
      </div>
    </div>
  );
}
