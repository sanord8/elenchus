import * as Haptics from 'expo-haptics';

/* Light selection tick on native; silent on the web. */
export const tap = () => { if (process.env.EXPO_OS !== 'web') Haptics.selectionAsync().catch(() => {}); };
