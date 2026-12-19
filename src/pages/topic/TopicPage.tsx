import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import type PostData from '../../models/post';
import Typography from '@mui/material/Typography';
import Post from '../../components/content/Post';
import { getPostsFromHandle } from '../../api/endpoints';
import TopicCreationForm from './TopicCreationForm';

export default function TopicPage() {
  const params = useParams();
  const handle = params.handle!;
  const [posts, setPosts] = useState<PostData[]>([]);
  useEffect(() => {
    async function fetchPosts() {
      const fetchedPosts = await getPostsFromHandle(handle);
      if (!fetchedPosts) {
        return;
      }
      setPosts(fetchedPosts);
    }

    fetchPosts();
  }, []);

  return (
    <div className="flex size-full flex-col gap-8 px-4">
      <div className="flex w-full items-center justify-between">
        <Typography variant="h5" component="div" className="font-bold">
          Welcome to z/{handle}.
        </Typography>
        <TopicCreationForm handle={handle} />
      </div>
      <div className="flex size-full flex-col items-center justify-start gap-2 overflow-auto py-2">
        {posts &&
          posts.map((post: PostData) => {
            return <Post key={`Post - ${post.id}`} {...post} />;
          })}
      </div>
    </div>
  );
}
