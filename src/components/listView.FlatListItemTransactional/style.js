import {StyleSheet} from 'react-native';

const exStyle = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    kidCard: {
      padding: 15,
      marginBottom: 10,
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 20,
    },
    card: {
      paddingVertical: 15,
    },
    item: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    rowStyle: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 0,
      alignItems: 'center',
    },
    item_name: {
      flex: 1,
      flexDirection: 'column',
    },
    item_image: {
      overflow: 'hidden',
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 20,
    },
    item_image_Icon: {},
    item_leftIconsContainer: {
      marginLeft: 'auto',
      flexDirection: 'row-reverse',
      alignItems: 'center',
    },
    notFoundText: {
      alignSelf: 'center',
      color: AppStylesV2.content_paragraph,
    },
    actionButt: {
      width: 80,
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
      marginRight: 5,
    },
    cell: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    },
  });

export default exStyle;
