import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";


const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppStyles.body_bg_color_1,
        flexDirection: 'column',
        paddingLeft: AppStyles.page_padding,
        paddingRight: AppStyles.page_padding
    }
})

export default style
