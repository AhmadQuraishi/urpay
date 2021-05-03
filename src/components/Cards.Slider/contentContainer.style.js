import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    mainContainer: {
        padding: 10,
        overflow: 'hidden',
        marginTop: -50,
    },

    cardContainer: {
        width: '100%',
        borderRadius: AppStyles.card_border_radius,
        backgroundColor: AppStyles.base_color_10,
        paddingTop: 50,
        paddingBottom: 20,
        paddingHorizontal: 20,
        shadowOffset: {width: 0, height: 3},
        shadowRadius: 5,
        shadowOpacity: 1,
        shadowColor: `rgba(193, 193, 193, 0.25)`,
        elevation: 5,
    },
});

export default style;
