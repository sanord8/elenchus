import { Redirect } from 'expo-router';

import { COMMUNITY } from '@/config';
import { Moderation } from '@/screens/community';

export default function Route() {
  return COMMUNITY ? <Moderation /> : <Redirect href="/" />;
}
