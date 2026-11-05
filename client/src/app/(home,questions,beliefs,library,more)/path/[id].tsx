import { useLocalSearchParams } from 'expo-router';

import { qa } from '@/content';
import { PathScreen } from '@/screens/details';

export const generateStaticParams = () => qa.paths.map(x => ({ id: x.id }));

export default function Route() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <PathScreen key={id} id={id} />;
}
