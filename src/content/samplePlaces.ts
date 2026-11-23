/**
 * Names of the fictional demo workshop places, in every language. Real
 * places typed by staff are shown as written.
 */
import type { L10n, Lang } from '../types/content';

const t = (en: string, hi: string, hinglish: string, ur: string, gbm: string): L10n => ({ en, hi, hinglish, ur, gbm });

const PLACES: Record<string, L10n> = {
  'Civil Lines community hall (sample)': t('Civil Lines community hall (sample)', 'सिविल लाइंस सामुदायिक भवन (नमूना)', 'Civil Lines community hall (namoona)', 'سول لائنز کمیونٹی ہال (نمونہ)', 'सिविल लाइंस सामुदायिक भवन (नमूना)'),
  'Ramnagar senior citizens’ group (sample)': t('Ramnagar senior citizens’ group (sample)', 'रामनगर वरिष्ठ नागरिक समूह (नमूना)', 'Ramnagar senior citizen group (namoona)', 'رام نگر بزرگ شہری گروپ (نمونہ)', 'रामनगर बुजुर्ग नागरिक समूह (नमूना)'),
  'Adarsh Nagar society (sample)': t('Adarsh Nagar society (sample)', 'आदर्श नगर सोसाइटी (नमूना)', 'Adarsh Nagar society (namoona)', 'آدرش نگر سوسائٹی (نمونہ)', 'आदर्श नगर सोसाइटी (नमूना)'),
  'Ganeshpur temple hall (sample)': t('Ganeshpur temple hall (sample)', 'गणेशपुर मंदिर भवन (नमूना)', 'Ganeshpur mandir hall (namoona)', 'گنیش پور مندر ہال (نمونہ)', 'गणेशपुर मंदिर भवन (नमूना)'),
  'Saket Colony (sample)': t('Saket Colony (sample)', 'साकेत कॉलोनी (नमूना)', 'Saket Colony (namoona)', 'ساکیت کالونی (نمونہ)', 'साकेत कॉलोनी (नमूना)'),
};

export function placeName(location: string, lang: Lang): string {
  return PLACES[location]?.[lang] ?? location;
}
