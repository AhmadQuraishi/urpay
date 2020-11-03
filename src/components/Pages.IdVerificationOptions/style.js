import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";

const style = StyleSheet.create({
    subHeaderContainer: {
        backgroundColor: AppStyles.header_bg_color_1,
        height: 70,
        paddingLeft: AppStyles.page_padding,
        paddingRight: AppStyles.page_padding,
        paddingTop:30,
    },
    subHeaderText:{
        color:'#fff',
    }
});

export default style;
