import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const style = StyleSheet.create({
    mainContainer: {
        padding: 30,
        flex: 1,
        backgroundColor: AppStyles.body_bg_color_1,
        flexDirection: 'column',
    },
    submitButt: {
        width: '100%',
        marginTop: 50,
    },
    haveAccountText: {
        marginTop: 20,
        textAlign: 'center',
        color: AppStyles.base_color_4,
    },
    loginText: {
        color: AppStyles.supporting_color_1,
    }
});

export default style
