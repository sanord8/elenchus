import { Redirect } from 'expo-router';

import { COMMUNITY } from '@/config';
import { Account } from '@/screens/community';

export default function Route() {
  return COMMUNITY ? <Account /> : <Redirect href="/" />;
}
