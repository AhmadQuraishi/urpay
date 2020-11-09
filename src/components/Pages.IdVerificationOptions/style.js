import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";

const style = StyleSheet.create({
    subHeaderContainer: {
        backgroundColor: AppStyles.primary_color_2,
        height: 70,
        paddingLeft: AppStyles.page_padding,
        paddingRight: AppStyles.page_padding,
        paddingTop: 30,
    },
    subHeaderText: {
        color: AppStyles.base_color_10,
    }
});

export default style;
