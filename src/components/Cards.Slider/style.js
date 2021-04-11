import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    mainContainer: {
        zIndex: 10,
    },
    itemContainer: {
        borderRadius: AppStyles.card_border_radius,
        overflow: 'hidden',
    },
});

export default style;
