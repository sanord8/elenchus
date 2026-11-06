import { useLocalSearchParams } from 'expo-router';

import { qa } from '@/content';
import { QuestionScreen } from '@/screens/question';

export const generateStaticParams = () => qa.questions.map(q => ({ id: q.id }));

export default function Q() {
  const { id, path } = useLocalSearchParams<{ id: string; path?: string }>();
  return <QuestionScreen key={id} id={id} path={path} />;
}
