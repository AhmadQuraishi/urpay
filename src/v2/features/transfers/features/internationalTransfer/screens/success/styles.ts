import {StyleSheet} from 'react-native';

export const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    contentContainer: {
      width: '100%',
      paddingTop: AppStylesV2.page_padding,
    },

    cellView: {
      paddingHorizontal: 0,
    },

    content_heading: AppStylesV2.content_heading,
  });
