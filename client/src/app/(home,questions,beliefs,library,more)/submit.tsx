import { Redirect } from 'expo-router';

import { COMMUNITY } from '@/config';
import { Submit } from '@/screens/community';

export default function Route() {
  return COMMUNITY ? <Submit /> : <Redirect href="/" />;
}
