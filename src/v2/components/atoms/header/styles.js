import {StyleSheet} from 'react-native';
import {HEADER_STYLES} from './constants';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    color: AppStylesV2.content_heading,
    [HEADER_STYLES.SCREEN]: {
      textSize: 'XXL',
      color: AppStylesV2.content_heading,
      weight: 'bold',
    },
    [HEADER_STYLES.CARD]: {
      textSize: 'M',
      color: AppStylesV2.content_heading,
      weight: 'bold',
    },
    [HEADER_STYLES.DEFAULT]: {
      textSize: 'L',
      color: AppStylesV2.content_heading,
      weight: 'bold',
    },
    [HEADER_STYLES.SECTION_LIST]: {
      textSize: 'M',
      color: AppStylesV2.content_paragraph,
      weight: 'bold',
    },
  });
export default styles;
