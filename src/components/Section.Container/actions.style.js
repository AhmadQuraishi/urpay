import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    mainContainer: {},
    titleContainer: {
        marginLeft: 10,
    },
    name: {
        alignContent: 'center',
    },
    status: {
        alignContent: 'center',
        color: AppStyles.secondary_color_5,
        marginTop: 5,

    },
    amount: {
        marginRight: 5,
    },
    currency: {
        color: AppStyles.secondary_color_5,
    },
    amountSection: {
        flexDirection: 'row',
    },
    actionsListContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
    },
    actionContainer: {
        marginHorizontal: 5,
    },

});

export default style;
