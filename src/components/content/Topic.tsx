import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';

interface TopicProps {
  title: string;
  description: string;
  handle: string;
  numberOfPosts: number;
  id: number;
}

export default function Topic({
  title,
  description,
  handle,
  numberOfPosts,
}: TopicProps) {
  return (
    <div className="w-full cursor-pointer hover:scale-101">
      <Link underline="none" href={`/z/${handle}`}>
        <Card variant="outlined">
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
              Posts: {numberOfPosts}
            </Typography>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
}
