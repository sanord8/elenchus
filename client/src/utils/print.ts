import * as Print from 'expo-print';

export const printHtml = (html: string) => Print.printAsync({ html }).catch(() => {});
