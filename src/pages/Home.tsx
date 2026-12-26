import Typography from '@mui/material/Typography';
import Topic from '../components/content/Topic';
import { useEffect, useState } from 'react';
import { getTopics } from '../api/endpoints';
import type TopicData from '../models/topic';
import { useTranslation } from 'react-i18next';
export default function Home() {
  const [topics, setTopics] = useState<TopicData[]>([]);
  useEffect(() => {
    async function fetchTopics() {
      const fetchedtopics = await getTopics();
      if (!fetchedtopics) {
        return;
      }

      setTopics(fetchedtopics);
    }

    fetchTopics();
  }, []);
  const { t } = useTranslation();

  return (
    <div className="flex size-full flex-col gap-4">
      <Typography variant="h5" component="div" className="px-4 font-bold">
        {t('topics')}
      </Typography>

      <div className="flex size-full flex-col items-center justify-start gap-2 px-4 py-2">
        {topics &&
          topics.map((topic) => (
            <Topic key={`Topic - ${topic.handle}`} {...topic} />
          ))}
      </div>
    </div>
  );
}
