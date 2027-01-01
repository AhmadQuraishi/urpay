// @flow
import {StyleSheet} from 'react-native';
import {lightShadow} from '../../util/index';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    rowAlignedCenter: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'flex-start',
      minWidth: '100%',
      columnGap: 10,
    },
    brandList: {
      justifyContent: 'flex-start',
    },
    ph32: {
      paddingHorizontal: 32,
    },
    colGap12: {
      columnGap: 12,
    },
    categoryStyle: {
      flex: 1,
      maxWidth: 76,
      minWidth: 76,
      alignItems: 'center',
      // shadow removed for flat circular style
    },
    brandStyle: {
      minWidth: undefined,
      flex: undefined,
      maxWidth: undefined,
    },
    ph6: {
      paddingHorizontal: 6,
    },
    avatarStyle: {
      marginBottom: 8,
    },
    pageSides: {
      paddingHorizontal: 32,
    },
    circleWrapper: {
      width: 56,
      height: 56,
      borderRadius: 28,
      marginBottom: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    selectedBrandStyle: {
      borderColor: AppStylesV2.background_action,
      borderWidth: 1,
    },
    imageStyles: {
      width: 28,
      height: 28,
    },
    textStyles: {
      textAlign: 'center',
      width: '100%',
    },
    placeholderItem: {
      width: 58,
      height: 64,
      alignItems: 'center',
    },
    placeholderSquare: {
      width: 44,
      height: 44,
      marginBottom: 8,
    },
    placeholderText: {
      width: 42,
      height: 8,
      marginStart: 2,
    },
    mb16: {
      marginBottom: 16,
    },
    categoryWithBrandsContainer: {
      paddingStart: 32,
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    selectedCategory: {
      paddingEnd: 12,
    },
    dash: {
      height: 44,
      width: 1,
      backgroundColor: AppStylesV2.neutrals_300,
      marginEnd: 12,
    },
    iconStyle: {
      height: 20,
      width: 20,
    },
  });

export default styles;
