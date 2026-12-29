import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import type CommentData from '../../models/comment';
import { useEffect, useState } from 'react';
import {
  deleteDownvoteWithID,
  deleteUpvoteWithID,
  downvote,
  getUserFromID,
  upvote,
} from '../../api/endpoints';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import { useParams } from 'react-router';
import { cn } from '../../utils/cn';

interface CommentProps extends CommentData {
  reaction?: string;
}

export default function Comment({
  id,
  body,
  user_id,
  upvote_count,
  downvote_count,
  reaction = '',
}: CommentProps) {
  const params = useParams();
  const handle = params.handle!;
  const postID = parseInt(params.postID!);
  const [username, setUsername] = useState<string>('');
  const [reacted, hasReacted] = useState<string>(reaction);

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
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <IconButton
                  onClick={async () => {
                    if (reacted) {
                      await deleteUpvoteWithID(handle, postID, id);
                      hasReacted('');
                    } else {
                      await upvote(handle, postID, id);
                      hasReacted('UPVOTE');
                    }
                    window.location.reload();
                  }}
                  className={cn({
                    'text-blue-600': reacted === 'UPVOTE',
                  })}
                >
                  <ThumbUpIcon />
                </IconButton>
                {upvote_count}
              </div>
              <Divider orientation="vertical" className="h-6" />
              <div className="flex items-center gap-2">
                <IconButton
                  onClick={async () => {
                    if (reacted) {
                      await deleteDownvoteWithID(handle, postID, id);
                      hasReacted('');
                    } else {
                      await downvote(handle, postID, id);
                      hasReacted('DOWNVOTE');
                    }
                    window.location.reload();
                  }}
                  className={cn({
                    'text-red-600': reacted === 'DOWNVOTE',
                  })}
                >
                  <ThumbDownIcon />
                </IconButton>
                {downvote_count}
              </div>
            </div>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
