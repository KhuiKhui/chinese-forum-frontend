import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import type TopicData from '../../models/topic';
import { Link } from 'react-router';

export default function Topic({
  title,
  description,
  handle,
  post_count,
}: TopicData) {
  return (
    <div className="w-full cursor-pointer">
      <Link to={`/z/${handle}`}>
        <Card
          variant="outlined"
          className="transition-all duration-50 hover:bg-slate-50"
        >
          <CardContent>
            <Typography variant="h5" component="div">
              {title}
            </Typography>
            <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>
              {description}
            </Typography>
            <Typography
              gutterBottom
              sx={{ color: 'text.secondary', fontSize: 14 }}
            >
              Posts: {post_count}
            </Typography>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
}
