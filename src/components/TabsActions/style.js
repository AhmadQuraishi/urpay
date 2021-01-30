import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    actionsContainer: {
        flexDirection: 'row',
        marginTop: 10,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        minWidth: 100,
        marginHorizontal: AppStyles.page_padding,
        borderRadius: 60 / 2,
        height: 60,
        borderColor: AppStyles.base_color_10,
        borderWidth: 1,
        // transform: [{translateY: -30}],
    },

    actionContainer: {
        marginHorizontal: 10,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default style;
