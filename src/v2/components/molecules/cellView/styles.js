import { StyleSheet } from 'react-native';
import { CELL_TYPE } from 'src/v2/components/molecules/cellView/constants';

const style = (AppStylesV2) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
    },
    banner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: AppStylesV2.page_padding / 4,
    },
    bannerText: {
      color: AppStylesV2.content_warning,
    },
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 0,
      paddingHorizontal: 0,
      gap: 12,
      overflow: 'hidden',
    },
    disabledContainer: {
      backgroundColor: AppStylesV2.background_disabled,
    },
    disabledContent: {
      color: AppStylesV2.content_disabled,
    },
    disclaimerContainer: {
      flexDirection: 'row',
      columnGap: 4,
      alignItems: 'center',
    },
    renderContentContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: AppStylesV2.page_padding,
      paddingHorizontal: AppStylesV2.page_padding,
      flexShrink: 1,
    },
    contentContainer: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    textContainer: {
      paddingLeft: 8,
      flexDirection: 'column',
      alignItems: 'flex-start',
      alignSelf: 'center',
      flexShrink: 1,
      gap: 4,
    },
    subtitleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 2,
      flexWrap: 'wrap',
    },
    amountContainer: {
      alignItems: 'flex-end',
      justifyContent: 'flex-end',
      gap: 4,
    },

    tailContainer: {
      flexDirection: 'row',
      gap: 8,
      alignItems: 'center',
      alignSelf: 'center',
      maxWidth: '35%',
    },
    [`container_${CELL_TYPE.BORDERED}`]: {
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
    },
    [`view_${CELL_TYPE.BORDERED}`]: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    buttonStyle: { zIndex: 99 },
    amountInput: {
      justifyContent: 'flex-end',
      alignItems: 'flex-end',
      flexDirection: 'row',
      borderBottomWidth: 1,
      gap: 6,
      minWidth: 70,
    },
    noBorderRadius: {
      borderRadius: 0,
    },
    radioStyle: { paddingVertical: 0, paddingStart: 8 },
    checkBoxReverse: { flexDirection: 'row-reverse' },
    checkBox: { paddingStart: 12 },
    arrowIcon: {
      color: AppStylesV2.dark,
    },
  });

export default style;
