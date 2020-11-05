import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const style = StyleSheet.create({
    mainContainer: {
        flexDirection: 'row'
    },
    amount: {
        fontSize: Util.Functions.FontSize(20),
        fontWeight:'600',
        color: AppStyles.content_text_color_2,
        marginRight: 5,
    },
    currency: {
        color: AppStyles.content_text_color_2,
    }
});

export default style
