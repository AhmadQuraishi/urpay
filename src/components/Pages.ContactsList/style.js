import {StyleSheet, I18nManager} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: AppStylesV2.background_light,
    },
    profileImgContainer: {
      flex: 1,
      justifyContent: 'space-between',
      alignItems: 'center',
      flexDirection: 'row',
    },
    profileImgClass: {
      justifyContent: 'center',
      alignItems: 'center',
      height: 80,
      flexDirection: 'row',
    },
    header: {
      alignItems: 'center',
      minHeight: '20%',
      paddingTop: 20,
      paddingBottom: 40,
      backgroundColor: 'transparent',
    },
    screenTitle: {
      flexDirection: 'row',
      textAlign: 'center',
      padding: 20,
    },
    searchContainer: {
      marginTop: 20,
      backgroundColor: AppStylesV2.background_light,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 50,
      paddingHorizontal: AppStylesV2.page_padding,
      marginBottom: 10,
      marginRight: 15,
      marginLeft: 15,
      borderRadius: AppStylesV2.border_radius,
      ...AppStylesV2.shadow(),
    },
    searchIcons: {
      position: 'absolute',
      marginHorizontal: AppStylesV2.page_padding,
    },
    searchInput: {
      flex: 1,
      height: '100%',
      textAlign: I18nManager.isRTL ? 'right' : 'left',
      paddingLeft: AppStylesV2.page_padding + 9,
    },
    addBeneficiaryCardHeader: {
      flexDirection: 'row-reverse',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      width: '100%',
    },
    addBeneficiaryCard: {
      flexDirection: 'column',
      marginRight: 15,
      marginLeft: 15,
      padding: 15,
      borderRadius: AppStylesV2.border_radius,
      ...AppStylesV2.shadow(),
    },
    addBeneficiaryCardContent: {
      padding: 0,
    },
    addBeneficiaryContainer: {
      backgroundColor: AppStylesV2.background_light,
      height: 60,
      paddingHorizontal: AppStylesV2.page_padding,
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
    },
    addBeneficiaryContainerText: {
      marginLeft: 5,
      marginRight: 5,
      color: AppStylesV2.content_paragraph,
    },
    contactsList: {
      flex: 1,
      backgroundColor: AppStylesV2.background_light,
      padding: AppStylesV2.page_padding,
    },
    item: {
      alignItems: 'center',
      flexDirection: 'row',
    },
    item_name: {
      flex: 1,
      flexDirection: 'column',
      marginLeft: 10,
      paddingRight: 20,
    },
    item_nameCircle: {
      overflow: 'hidden',
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.background_negative,
      borderRadius: 20,
    },
    item_nameCircle_pattern: {
      position: 'absolute',
      opacity: 0.5,
      transform: [{rotate: '90deg'}],
    },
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
      height: 30,
      borderWidth: 0,
      borderColor: AppStylesV2.border_default,
      marginRight: 5,
    },
    syncingContactsContainer: {
      position: 'absolute',
      bottom: 0,
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      backgroundColor: AppStylesV2.background_default,
    },
    main: {
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      backgroundColor: AppStylesV2.background_light,
      marginTop: -20,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: 30,
      paddingBottom: AppStylesV2.tabs_height,
      flex: 1,
    },
    profileHeaderContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    profileHeaderLabel: {
      color: AppStylesV2.content_heading,
    },
    itemContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginVertical: 5,
      borderBottomWidth: 1,
      borderBottomColor: AppStylesV2.border_default,
      paddingBottom: 10,
    },
    deleteButton: {
      borderColor: AppStylesV2.content_negative,
    },
  });

export default style;
