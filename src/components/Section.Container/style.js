import {Dimensions, StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const style = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: AppStyles.primary_color_4,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
    },
    info: {
        paddingBottom: 10,
        paddingTop: 10,
        alignItems: 'center',
    },
    name: {
        lineHeight: 16,
        alignContent: 'center',


    },
    status: {
        lineHeight: 22,
        alignContent: 'center',
        color: AppStyles.secondary_color_5,
        marginVertical: 5,

    },
    amount: {
        lineHeight: 16,
        alignContent: 'center',
    },
    currency: {
        lineHeight: 16,
        alignContent: 'center',
        color: AppStyles.secondary_color_5,
    },
    amountSection: {
        flexDirection: 'row',
    },
    touchableContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
    },
    modalContainer: {
        position: 'absolute',
        width: (Util.Functions.GetDeviceDimensions().width - (AppStyles.page_padding * 2)),
        height: 200,
        borderRadius: AppStyles.card_border_radius,
        padding: 20,
        backgroundColor: '#fff',
    },
});

export default style;
