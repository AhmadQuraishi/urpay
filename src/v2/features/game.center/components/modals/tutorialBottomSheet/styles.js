import {StyleSheet} from 'react-native';

const styles = AppStylesV2 =>
  StyleSheet.create({
    container: {
      paddingHorizontal: 16,
    },
    section: {
    },
    sectionLabel: {
      flexDirection: 'row',
      alignItems:"center",
      gap:16,
    },
    tipRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    tipDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      marginTop: 6,
      marginRight: 10,
      flexShrink: 0,
      backgroundColor: AppStylesV2.content_action,
    },
    tipContent: {
      flex: 1,
      gap: 2,
    },
    divider: {
      flex: 1,
    },
    tipCell: {
      paddingHorizontal: 0,
      paddingVertical: 0,
      margin:0
    },
    tipCellContent: {
      paddingHorizontal: 0,
      margin:0
    },
    content_paragraph: AppStylesV2.content_paragraph,
    content_action: AppStylesV2.content_action,
    content_body: AppStylesV2.content_body,
    content_heading: AppStylesV2.content_heading,
    button_tertiary: AppStylesV2.button_tertiary,
    background_light: AppStylesV2.background_light,
    termsLink: {
      alignSelf: 'center',
      paddingVertical: 12,
    },
  });

export default styles;
