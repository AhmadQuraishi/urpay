import {I18nManager, StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    searchContainer: {
        backgroundColor: AppStyles.base_color_10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 50,
        paddingHorizontal: AppStyles.page_padding,
    },
    searchIcons: {
        position: 'absolute',
        marginHorizontal: AppStyles.page_padding,
    },
    searchInput: {
        flex: 1,
        height: '100%',
        textAlign: I18nManager.isRTL ? 'right' : 'left',
        paddingLeft: AppStyles.page_padding + 10,
    },
});

export default style
