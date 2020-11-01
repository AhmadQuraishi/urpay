import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const style = StyleSheet.create({
    mainContainer: {
        flexDirection: 'row'
    },
    amount: {
        color: AppStyles.font_white,
        marginRight: 5,
        fontSize: Util.Functions.FontSize(13)
    },
    currency: {
        color: AppStyles.font_white,
        fontSize: Util.Functions.FontSize(8)
    }
});

export default style