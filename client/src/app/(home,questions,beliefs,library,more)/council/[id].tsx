import { useLocalSearchParams } from 'expo-router';

import { qa } from '@/content';
import { CouncilScreen } from '@/screens/beliefs';

export const generateStaticParams = () => qa.councils.map(x => ({ id: x.id }));

export default function Route() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <CouncilScreen key={id} id={id} />;
}
