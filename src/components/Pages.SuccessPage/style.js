import {StyleSheet, Dimensions} from 'react-native';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';

const style = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: AppStyles.primary_color_2,
        paddingLeft: AppStyles.page_padding,
        paddingRight: AppStyles.page_padding,
    },

    bigText: {
        textAlign: 'center',
        color: AppStyles.base_color_10,
    },
    animationIcon: {
        width: 350,
        height: 350,
    },
    lineSeparator: {
        backgroundColor: '#fff',
        width: 30,
        height: 5,
        borderRadius: 5,
        marginTop: 20,
        marginBottom: 20,
    },
    backButt: {
        width: '100%',
        marginBottom: 20,
        backgroundColor: AppStyles.base_color_10,
    },

    actionsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        shadowOffset: {width: 0, height: 0},
        minWidth: 100,
        shadowRadius: 5,
        shadowOpacity: 1,
        shadowColor: `rgba(0, 0, 0, 0.3)`,
        elevation: 5,
        marginHorizontal: AppStyles.page_padding,
        borderRadius: 60 / 2,
        height: 60,
        borderColor: AppStyles.base_color_10,
        borderWidth:1,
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
