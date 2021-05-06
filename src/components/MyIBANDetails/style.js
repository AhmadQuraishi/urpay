import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    mainContainer: {
        width:'100%',
        backgroundColor: AppStyles.base_color_10,
        borderRadius: 10,
        shadowColor: AppStyles.base_color_8,
        shadowOpacity: 0.5,
        paddingLeft: AppStyles.page_padding,
        paddingRight: AppStyles.page_padding,
    },
    logoContainer: {
        alignSelf: 'center',
    },
    closeIcon: {
        position: 'absolute',
        right: 15,
        top:20,
        zIndex:5
    },
    keyValueContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomColor: AppStyles.base_color_8,
        borderBottomWidth: 1,
        paddingBottom: 15,
        marginBottom: 10,
    },
    keyValueLeft: {
        flexDirection: 'column',
    },
    shareContainer: {
        position: 'absolute',
        bottom: -25,
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: AppStyles.base_color_10,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        shadowColor: AppStyles.base_color_8,
        shadowOpacity: 0.5,
    },
});

export default style;
