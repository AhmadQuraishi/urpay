import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";

const style = StyleSheet.create({
    mainContainer: {
        position: 'absolute',
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        bottom: 0,
        left: 0,
        backgroundColor: AppStyles.base_color_10,
        shadowColor: AppStyles.base_color_8,
        shadowOpacity: 0.5,
    },
    overlay: {
        backgroundColor: '#000',
        width: '100%',
        height: '100%',
        position: 'absolute'
    },
});

export default style