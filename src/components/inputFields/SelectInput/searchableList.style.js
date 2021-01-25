import {I18nManager, StyleSheet} from 'react-native';
import {AppStyles} from '../../../App.style';

const style = StyleSheet.create({
    searchContainer: {
        backgroundColor: AppStyles.base_color_10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 50,
        paddingHorizontal: AppStyles.page_padding,
        elevation: 5,
        shadowRadius: 5,
        shadowOpacity: 1,
        shadowColor: `rgba(0, 0, 0, 0.3)`,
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
    itemContainer: {
        paddingVertical: 10,
        paddingHorizontal: 20,
    },

});

export default style;
