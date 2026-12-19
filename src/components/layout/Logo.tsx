import { Link } from 'react-router';
import Typography from '@mui/material/Typography';
import Tooltip from '@mui/material/Tooltip';

export default function Logo() {
  return (
    <Tooltip title="Hanzi Market">
      <Link to="/">
        <Typography
          variant="h6"
          component="div"
          className="font-bold text-white"
        >
          Hanzi Market
        </Typography>
      </Link>
    </Tooltip>
  );
}
