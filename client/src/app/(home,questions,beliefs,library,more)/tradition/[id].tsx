import { useLocalSearchParams } from 'expo-router';

import { qa } from '@/content';
import { TraditionScreen } from '@/screens/beliefs';

export const generateStaticParams = () => qa.traditions.map(x => ({ id: x.id }));

export default function Route() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <TraditionScreen key={id} id={id} />;
}
