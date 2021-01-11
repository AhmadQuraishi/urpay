import {StyleSheet} from 'react-native';
import {Util} from "../../util";
import {AppStyles} from "../../App.style";


const style = StyleSheet.create({
    mainContainer: {
        position: 'absolute',
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        padding: 15,
        bottom: 0,
        left: 0,
        backgroundColor: AppStyles.base_color_10,
        shadowColor: AppStyles.base_color_8,
        shadowOpacity: 0.5,
    },
    closeIconContainer: {
        alignItems: 'flex-end',
        paddingRight:20,
        paddingTop:20,
    },
    bodyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoContainer:{
        position: 'absolute',
        zIndex: 10,
        backgroundColor: AppStyles.primary_color_2,
        padding: 8,
        borderRadius:30
    }
})

export default style
