import type PostData from '../../models/post';
import { Link } from 'react-router';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

export default function Post({
  id,
  topic_handle,
  title,
  body,
  comment_count,
}: PostData) {
  return (
    <div className="w-full cursor-pointer">
      <Link to={`/z/${topic_handle}/${id}/comments`}>
        <Card
          variant="outlined"
          className="transition-all duration-50 hover:bg-slate-50"
        >
          <CardContent>
            <Typography variant="h5" component="div">
              {title}
            </Typography>
            <Typography
              sx={{ color: 'text.secondary', mb: 1.5 }}
              className="text-ellipsis"
            >
              {body}
            </Typography>
            <Typography
              gutterBottom
              sx={{ color: 'text.secondary', fontSize: 14 }}
            >
              Comments: {comment_count}
            </Typography>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
}
