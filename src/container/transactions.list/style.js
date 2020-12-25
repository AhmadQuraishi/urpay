import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },

    searchHeaderContainer: {
        flexDirection: 'row',
        height:50,
        backgroundColor: AppStyles.primary_color_2,
        paddingHorizontal: AppStyles.page_padding,
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20
    },
});

export default style;
