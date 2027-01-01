import {StyleSheet} from 'react-native';
import {Util} from 'src/util';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainWarper:{
      flexDirection: 'row',
      marginHorizontal: AppStylesV2.page_padding,
      justifyContent: 'center',
      gap: 8,
    },
    mainContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 16,
    },
    container: {
      height: 476,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: AppStylesV2.background_action,
      paddingVertical: 16,
      width: '100%',
      paddingHorizontal: AppStylesV2.page_padding,
      alignSelf: 'center',
      marginVertical: 26,
      borderRadius: AppStylesV2.page_padding,
    },
    cameraWrapper: {
      width: '100%',
      height: '100%',
      borderRadius: 20,
      borderWidth: 3,
      borderColor: AppStylesV2.background_default,
      borderStyle: 'dashed',
      overflow: 'hidden',
    },
    camera: {
      flex: 1, // Ensures camera fills the wrapper
    },
    button: {
      marginTop: 20,
      backgroundColor: 'black',
      padding: 10,
      borderRadius: 10,
    },
    buttonText: {
      fontSize: 18,
      color: 'white',
    },
    outerPhotoButton: {
      backgroundColor: AppStylesV2.background_accent,
      width: 72,
      height: 72,
      borderRadius: 50,
      padding: 6,
    },
    innerPhotoButton: {
      backgroundColor: AppStylesV2.background_action,
      width: '100%',
      height: '100%',
      borderRadius: 50,
    },
    previewImageContainer: {
      height:
        Util.Functions.GetDeviceDimensions().height - AppStylesV2.header_height-64,
      justifyContent: 'space-between',
    },
  });
export default style;
