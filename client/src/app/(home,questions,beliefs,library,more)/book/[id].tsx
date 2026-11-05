import { useLocalSearchParams } from 'expo-router';

import { qa } from '@/content';
import { BookScreen } from '@/screens/details';

export const generateStaticParams = () => qa.books.map(x => ({ id: x.id }));

export default function Route() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <BookScreen key={id} id={id} />;
}
