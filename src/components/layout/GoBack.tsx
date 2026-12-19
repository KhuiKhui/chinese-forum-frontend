import { Link, useNavigate } from 'react-router';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import Typography from '@mui/material/Typography';
import { cn } from '../../utils/cn';

export default function GoBack({
  to = '/',
  text = '',
  isPrevious = false,
  className = '',
}: {
  to?: string;
  text?: string;
  isPrevious?: boolean;
  className?: string;
}) {
  const navigate = useNavigate();

  return (
    <>
      {!isPrevious ? (
        <Link
          to={to}
          className={cn(
            'flex w-fit cursor-pointer items-center gap-2 self-start font-bold text-blue-500 transition-all hover:-translate-x-1',
            className,
          )}
        >
          <ArrowBackRoundedIcon className="size-8" />
          {text}
        </Link>
      ) : (
        <Typography
          onClick={() => navigate(-1)}
          className={cn(
            'flex w-fit cursor-pointer items-center gap-2 self-start font-bold text-blue-500 transition-all hover:-translate-x-1',
            className,
          )}
        >
          <ArrowBackRoundedIcon className="size-8" />
          {text}
        </Typography>
      )}
    </>
  );
}
