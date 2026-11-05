import { useLocalSearchParams } from 'expo-router';

import { qa } from '@/content';
import { ArgScreen } from '@/screens/details';

export const generateStaticParams = () => qa.args.map(x => ({ id: x.id }));

export default function Route() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ArgScreen key={id} id={id} />;
}
