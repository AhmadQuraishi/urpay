import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    mainContainer: {
        flex: 1,
        padding: AppStyles.page_padding,
        paddingTop: 30,
    },
    menuContainer: {
        flex: 1,
        paddingTop: 15,
        zIndex: 100,
    },
    ciroFontLineHeight:{
        lineHeight:20
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        borderColor: AppStyles.base_color_9,
        paddingVertical: 20,
        paddingHorizontal: 40,
    },
    closeIconContainer:{
        position: 'absolute',
        bottom: 40,
        alignSelf: 'center',
    },
    closeIcon: {
        backgroundColor: AppStyles.primary_color_3,
        width: 50,
        height: 50,
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default style;
