import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    actionsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        paddingHorizontal: 15,
        alignItems: 'center',
        alignSelf: 'center',
        minWidth: 100,
        marginHorizontal: AppStyles.page_padding,
        borderRadius: 60 / 2,
        borderColor: AppStyles.base_color_10,
        borderWidth: 1,
        height: 60,
        backgroundColor: 'transparent',
    },

    actionContainer: {
        marginHorizontal: 10,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default style;
