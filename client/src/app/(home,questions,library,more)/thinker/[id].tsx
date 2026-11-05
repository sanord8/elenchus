import { useLocalSearchParams } from 'expo-router';

import { qa } from '@/content';
import { ThinkerScreen } from '@/screens/details';

export const generateStaticParams = () => [...qa.thinkers, ...qa.authors].map(x => ({ id: x.id }));

export default function Route() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ThinkerScreen key={id} id={id} />;
}
