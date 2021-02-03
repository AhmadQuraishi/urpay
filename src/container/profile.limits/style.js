import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    header: {
        alignItems: 'center',
        minHeight: '20%',
        paddingTop: 20,
        paddingBottom: 40,
        backgroundColor: 'transparent',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomColor: AppStyles.base_color_8,
    },
    column1: {
        flex: 1,
        color: AppStyles.base_color_2,
    },
    column2: {
        flex: 1,
        color: AppStyles.base_color_2,
        textAlign: 'right',
    },
});

export default style;
