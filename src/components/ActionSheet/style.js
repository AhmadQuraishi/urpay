import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";

const style = StyleSheet.create({
    menuContainer: {
        position: 'absolute',
        backgroundColor: AppStyles.base_color_10,
        borderRadius:5,
        shadowColor: AppStyles.base_color_1,
        shadowOffset: {width: 0, height: 1},
        shadowOpacity: 0.5,
        shadowRadius: 5,
        elevation: 1,
        zIndex:5

    },
    closeOverlay: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        zIndex: 1
    },
    menuText: {
        color: AppStyles.base_color_1,
        paddingLeft:10,
        paddingRight:20
    }
});

export default style