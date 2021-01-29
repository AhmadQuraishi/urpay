import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";

const style = StyleSheet.create({
    mainContainer: {
        height: 50,
        borderRadius: 50,
        overflow: 'hidden',
        alignItems: 'flex-start',
        justifyContent: 'center',
        marginTop: 20,
    },
    message: {
        color: AppStyles.base_color_2
    }
});

export default style
