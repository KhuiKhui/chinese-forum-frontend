import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import type CommentData from '../../models/comment';
import { useEffect, useState } from 'react';
import { getUserFromID } from '../../api/endpoints';

export default function Comment({
  body,
  user_id,
  upvote_count,
  downvote_count,
}: CommentData) {
  const [username, setUsername] = useState<string>('');
  useEffect(() => {
    async function fetchUserFromID() {
      const fetchedUser = await getUserFromID(user_id);
      setUsername(fetchedUser.username);
    }
    fetchUserFromID();
  }, []);
  return (
    <div className="w-full">
      <Card variant="outlined">
        <CardContent className="flex flex-col gap-2">
          <Typography component="div" sx={{ color: 'text.secondary' }}>
            by {username}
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
