import { StyleSheet } from 'react-native';

const createStyles = (AppStylesV2: any, width: number) =>
  StyleSheet.create({
    remoteContainer: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    remoteAnimation: {
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
    },
    splashContainer: {
      flex: 1,
      opacity: 1,
      backgroundColor: AppStylesV2.background_action,
    },
    splashBackground: {
      height: '100%',
      width,
      position: 'absolute',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: AppStylesV2.background_action,
    },
    logo: {
      height: (width * 0.8 * 150) / 227,
      width: width * 0.8,
    },
    loader: {
      position: 'absolute',
      top: AppStylesV2.header_height,
    },
    title: {
      marginTop: 24,
    },
    subTitle: {
      marginBottom: 24,
      position: 'absolute',
      bottom: 0,
    },
    license: {
      marginBottom: 30,
      position: 'absolute',
      bottom: 0,
    },
  });

export default createStyles;
