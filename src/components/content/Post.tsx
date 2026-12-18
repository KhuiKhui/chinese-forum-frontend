import type PostData from '../../models/post';
import Link from '@mui/material/Link';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

export default function Post({
  id,
  topic_handle,
  title,
  body,
  user_id,
  status,
}: PostData) {
  return (
    <div className="w-full cursor-pointer">
      <Link underline="none" href={`/z/${topic_handle}/comments`}>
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
              Comments: {0}
            </Typography>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
}
