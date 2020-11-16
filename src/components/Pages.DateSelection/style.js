import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";


const style = StyleSheet.create({
    mainContainer: {
        padding: AppStyles.page_padding,
        paddingTop: 50,
        alignItems: 'center',
        backgroundColor: AppStyles.body_bg_color_4,
        flex: 1
    },
    message: {
        color: AppStyles.base_color_3
    },
    inputStyle: {
        backgroundColor: 'transparent',
    },
    textStyle: {
        fontSize: Util.Functions.FontSize(20),
        textAlign:'center'
    }
})

export default style
