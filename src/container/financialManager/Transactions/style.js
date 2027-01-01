import {StyleSheet} from 'react-native';
import {Util} from 'urpay/utils';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignSelf: 'stretch',
      paddingBottom: AppStylesV2.tabs_height,
    },
    headerContainer: {
      marginBottom: 8,
    },
    lastCardContainer: {
      marginBottom: 16,
    },
    emptyContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 16,
    },
  });

export const transactionListingStyles = (AppStylesV2) =>
  StyleSheet.create({
    style: {
      marginBottom: 18,
    },
    contentContainer: {
      alignSelf: 'stretch',
      paddingHorizontal: 16,
      marginVertical: 14,
    },
    filterContainer: {
      marginVertical: 0,
      paddingLeft: 12,
      overflow: 'hidden',
    },
    filterCard: (isSelected) => {
      return {
        alignItems: 'center',
        backgroundColor: isSelected
          ? AppStylesV2.primary
          : AppStylesV2.background_light,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginRight: 8,
        borderRadius: 100,
        ...AppStylesV2.shadow(),
      };
    },
    emptyContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 100,
    },
    accountListContainer: {
      backgroundColor: AppStylesV2.background_default,
      paddingHorizontal: 0,
    },
    detailsContainer: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 16,
      paddingVertical: 24,
      paddingHorizontal: 16,
    },
    headerBox: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingBottom: 20,
      borderBottomWidth: 1,
      borderColor: AppStylesV2.border_default,
      marginBottom: 20,
    },
    avatarContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    detailsSectionBox: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 20,
    },
    detailsBox: {
      flex: 1,
      alignItems: 'stretch',
    },
    shareIcon: {
      alignSelf: 'center',
      alignItems: 'center',
      justifyContent: 'center',
      height: 56,
      width: 56,
      marginTop: Util.Functions.GetDeviceDimensions().height / 7,
      borderRadius: 28,
      backgroundColor: AppStylesV2.background_light,
    },
    listStyle: {
      paddingTop: 0,
      backgroundColor: AppStylesV2.background_default,
      paddingLeft: 0,
      borderRadius: 0,
    },
    amountContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
  });

export const transactionFilterStyles = (AppStylesV2) =>
  StyleSheet.create({
    sectionHeaderContainer: {
      alignSelf: 'stretch',
      marginVertical: 24,
    },
    filterContainer: {
      marginVertical: 0,
    },
    filterCard: (isSelected) => {
      return {
        alignItems: 'center',
        backgroundColor: isSelected
          ? AppStylesV2.primary
          : AppStylesV2.background_light,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginRight: 8,
        borderRadius: 100,
        ...AppStylesV2.shadow(),
      };
    },
    accountSelectionCard: {
      alignSelf: 'stretch',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 20,
      borderRadius: 16,
      marginBottom: 14,
      ...AppStylesV2.shadow(),
      backgroundColor: AppStylesV2.background_light,
    },
    buttonContainer: {
      position: 'absolute',
      alignSelf: 'stretch',
      bottom: 0,
      right: 0,
      left: 0,
      backgroundColor: AppStylesV2.background_default,
      paddingTop: 20,
      paddingBottom: 24,
      paddingHorizontal: 16,
      marginTop: 40,
    },
  });

export const SearchAccountStyles = (AppStylesV2) =>
  StyleSheet.create({
    sectionHeaderContainer: {
      alignSelf: 'stretch',
      marginVertical: 24,
    },
    loadingContainer: {
      alignSelf: 'stretch',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 16,
    },
    accountListContainer: {
      backgroundColor: AppStylesV2.background_default,
      paddingHorizontal: 0,
      paddingTop: 14,
    },
    accountCard: {
      alignSelf: 'stretch',
      flexDirection: 'row',
      marginVertical: 10,
    },
    logo: {
      width: 42,
      height: 42,
    },
    bankDetailsContainer: {
      alignSelf: 'stretch',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexDirection: 'row',
      width: Util.Functions.GetDeviceDimensions().width - 82,
      paddingBottom: 20,
      borderBottomWidth: 1,
      borderColor: AppStylesV2.border_default,
    },
  });

export default styles;
