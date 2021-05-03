import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    mainContainer: {
        width: '100%',
        paddingTop: 20,
        paddingBottom: 0,
        paddingHorizontal: 10,
        marginBottom: 20,
        backgroundColor: AppStyles.base_color_10,
        borderRadius: AppStyles.card_border_radius,
    },
    tabTitleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    tabsStyle: {
        marginTop: 15,
    },
});

export default style;
