import { Redirect } from 'expo-router';

import { COMMUNITY } from '@/config';
import { Contributions } from '@/screens/community';

export default function Route() {
  return COMMUNITY ? <Contributions /> : <Redirect href="/" />;
}
