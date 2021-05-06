import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";


const style = StyleSheet.create({
    textContainer: {
        marginTop: '10%',
        justifyContent: 'center',
        paddingLeft: '10%',
        paddingRight: '10%',
    },
    header: {
        color: AppStyles.base_color_1,
        textAlign: 'center',
        marginBottom: 20,
        letterSpacing: 0
    },
    message: {
        color: AppStyles.base_color_1,
        textAlign: 'center',
        letterSpacing: 0,
        lineHeight: 20,
        marginBottom: 20
    },
    forgot: {
        color: AppStyles.base_color_1,
        textAlign: 'center',
       },
    profileImgContainer: {
       marginBottom:20,
        alignItems: 'center',
        backgroundColor:AppStyles.base_color_10
    },
    bodyContainer: {
        flex: 1,
        padding: 0,
        position: 'absolute',
        height: '100%',
        width: '100%',
        paddingTop: AppStyles.header_height,
    },
});

export default style
