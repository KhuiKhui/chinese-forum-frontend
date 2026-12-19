import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import type CommentData from '../../models/comment';

export default function Comment({
  title,
  body,
  upvote_count,
  downvote_count,
}: CommentData) {
  return (
    <div className="w-full">
      <Card variant="outlined">
        <CardContent className="flex flex-col gap-2">
          <Typography component="div" sx={{ color: 'text.secondary' }}>
            by Username
          </Typography>
          <Typography className="text-ellipsis" variant="body1">
            {body}
          </Typography>
          <Typography
            gutterBottom
            sx={{ color: 'text.secondary', fontSize: 14 }}
          >
            Upvotes: {upvote_count}, Downvotes: {downvote_count}
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
