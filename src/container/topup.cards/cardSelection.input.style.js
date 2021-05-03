import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    mainContainer: {
        flexDirection: 'column',
    },
    cardSelectionField: {
        flexDirection: 'row',
        width: '100%',
        height: AppStyles.inputHeight,
        backgroundColor: AppStyles.base_color_10,
        marginTop: 20,
        borderRadius: AppStyles.card_border_radius,
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        ...AppStyles.shadow(),
    },
    row: {
        marginVertical: 5,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    icon: {
        marginLeft: 10,
    },
    submitButton:{
        marginTop:10
    },
    iconContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },

});

export default style;
