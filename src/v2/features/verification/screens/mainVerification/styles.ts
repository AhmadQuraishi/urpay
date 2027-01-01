import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (AppStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {},
    titleContainer: {
      paddingTop: AppStylesV2.page_padding,
      gap: AppStylesV2.page_padding / 2,
    },
    IconContainer: {
      alignItems: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
      marginVertical: AppStylesV2.page_padding * 2,
      backgroundColor: AppStylesV2.primary_50,
      width: 140,
      height: 140,
      borderRadius: 70,
      justifyContent: 'center',
      alignSelf: 'center',
    },
    approvalDescription: {
      color: AppStylesV2.content_paragraph,
      marginTop: AppStylesV2.page_padding * 2,
      margin: AppStylesV2.page_padding,
      textAlign: 'center',
    },
    bottomButtonContainer: {
      padding: AppStylesV2.page_padding,
      position: 'absolute',
      bottom: AppStylesV2.tabs_height * 0.2,
      width: '100%',
      zIndex: 10,
    },
    navigationButtons: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: AppStylesV2.page_padding,
    },
    navButton: {
      flex: 1,
    },
    center: {alignItems: 'center'},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
    cardMessageStyle: {fontWeight: 'normal'},
    cardTextStyle: {fontWeight: '500'},
    row: {alignItems: 'center', flexDirection: 'row'},
    descriptionContainer: {maxWidth: 320},
    appHeader: {},
  });

export default styles;
