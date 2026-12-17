import Typography from '@mui/material/Typography';
import Topic from './Topic';
import { useEffect, useState } from 'react';
import { getTopics } from '../../api/endpoints';
import type TopicData from '../../models/topic';

export default function Wall() {
  const [topics, setTopics] = useState<TopicData[]>([]);
  useEffect(() => {
    async function fetchTopics() {
      await getTopics();
      const fetchedtopics = localStorage.getItem('topics');
      if (!fetchedtopics) {
        return;
      }

      setTopics(JSON.parse(fetchedtopics));
    }

    fetchTopics();
  }, []);
  return (
    <div className="flex h-full w-3/4 flex-col gap-4">
      <Typography variant="h5" component="div" className="px-4 font-bold">
        Topics
      </Typography>

      <div className="flex size-full flex-col items-center justify-start gap-2 px-4 py-2">
        {topics.map((topic) => (
          <Topic key={topic.handle} {...topic} numberOfPosts={10} />
        ))}
      </div>
    </div>
  );
}
