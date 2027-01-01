import { StyleSheet } from "react-native";

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: AppStylesV2.background_dark,
        justifyContent: 'center',
        alignItems: 'center',
    },
    camera: {
        width: '100%',
        height: '100%',
    },
    cameraFrame:{
        position: 'absolute',
        bottom: 0,
        left:0,
        right:0,
        top:0,
        borderWidth: 1,
        zIndex: 10,
        borderColor: AppStylesV2.light,
        borderRadius:10
    },
    cameraContainer:{
        width: 340,
        height: 240,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
        overflow: 'hidden',
    },
    textColor:AppStylesV2.content_inverted,
    footerContainer:{
        backgroundColor: AppStylesV2.background_dark,
    },
    headerContainer:{
        backgroundColor: AppStylesV2.background_dark,
    }
  });

export default styles;