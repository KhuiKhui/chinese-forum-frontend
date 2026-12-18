import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { getPostsFromHandle } from '../../api/endpoints';
import type PostData from '../../models/post';

export default function TopicPage() {
  const params = useParams();
  const handle = params.handle!;
  const [posts, setPosts] = useState<PostData[]>([]);

  useEffect(() => {
    async function fetchPosts() {
      await getPostsFromHandle(handle);
      setPosts(JSON.parse(localStorage.getItem(handle)!));
    }
    fetchPosts();
  }, []);
  return (
    <div className="size-full">
      {posts.map((post) => {
        return <div>{post.title}</div>;
      })}
    </div>
  );
}
