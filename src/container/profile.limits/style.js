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
});

export default style;
