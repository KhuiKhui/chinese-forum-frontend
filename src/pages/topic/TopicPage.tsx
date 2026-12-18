import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import type PostData from '../../models/post';
import Typography from '@mui/material/Typography';
import Post from '../../components/content/Post';
import { getPostsFromHandle } from '../../api/endpoints';

export default function TopicPage() {
  const params = useParams();
  const handle = params.handle!;
  const [posts, setPosts] = useState<PostData[]>([]);
  useEffect(() => {
    async function fetchPosts() {
      await getPostsFromHandle(handle);
      const fetchedPosts = localStorage.getItem(handle);
      if (!fetchedPosts) {
        return;
      }
      setPosts(JSON.parse(fetchedPosts));
    }

    fetchPosts();
  }, []);

  return (
    <div className="flex size-full flex-col gap-4">
      <Typography variant="h5" component="div" className="px-4 font-bold">
        Welcome to z/{handle}.
      </Typography>

      <div className="flex size-full flex-col items-center justify-start gap-2 px-4 py-2">
        {posts &&
          posts.map((post) => {
            return <Post key={`Post - ${post.id}`} {...post} />;
          })}
      </div>
    </div>
  );
}
