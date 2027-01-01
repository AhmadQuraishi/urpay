import {StyleSheet} from 'react-native';
import type {IAppStylesV2} from 'src/Theme/AppStylesV2';

const styles = (AppStylesV2: IAppStylesV2) =>
  StyleSheet.create({
    quickActionCard: {
      flex: 1,
      borderRadius: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_light,
    },
    quickActionContent: {
      alignItems: 'center',
    },
    mainContainerVerticalStyle: {
      alignItems: 'flex-start',
      width: '100%',
    },
    mainContainerHorizontalStyle: {
      alignItems: 'center',
      flexDirection: 'row',
      flexWrap: 'wrap',
      paddingVertical: 8,
      gap: 8,
    },
    containerStyle: {
      alignItems: 'flex-start',
      width: '100%',
    },
  });

export default styles;
