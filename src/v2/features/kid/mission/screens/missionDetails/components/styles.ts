import {Dimensions, StyleSheet} from 'react-native';

const {width} = Dimensions.get('window');

const proofStyles = (AppStylesV2: any) =>
  StyleSheet.create({
    sectionTitle: {
      marginBottom: 8,
    },
    card: {
      padding: 16,
      borderRadius: 16,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    iconCircle: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: AppStylesV2.content_action,
      justifyContent: 'center',
      alignItems: 'center',
    },
    labels: {
      flex: 1,
      marginHorizontal: 12,
    },
    descText: {
      marginTop: 3,
    },
    pickerFooter: {
      paddingHorizontal: 16,
      paddingBottom: 16,
    },
    reviewFooter: {
      paddingHorizontal: 16,
      paddingBottom: 16,
    },
    proofImage: {
      width: width * 0.85,
      height: width * 1.15,
      borderRadius: 20,
      alignSelf: 'center',
    },
  });

export default proofStyles;
