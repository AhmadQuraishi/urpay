import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";


const btnHeight = 35;
const style = StyleSheet.create({
    mainContainer: {
        alignSelf:'flex-start',
        height: btnHeight,
        backgroundColor: AppStyles.btn_icon_bg_color_1,
        marginTop: 20,
        borderRadius: btnHeight,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: AppStyles.btn_icon_border_color_1 === null ? 0 : 1,
        borderColor: AppStyles.btn_icon_border_color_1,
        shadowColor: AppStyles.btn_icon_shadow_color_1,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 9,
    },
    iconContainer: {
        position: 'absolute',
        left: AppStyles.btn_icon_border_color_1 !== null ? -1 : 0,
        height: btnHeight,
        width: btnHeight,
        borderRadius: btnHeight / 2,
        backgroundColor: AppStyles.btn_icon_circle_bg_color_1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    text: {
        marginLeft: 5,
        paddingLeft: btnHeight+10,
        paddingRight: btnHeight,
        color: AppStyles.btn_icon_text_color_1
    }
})

export default style
