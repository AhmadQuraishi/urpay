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
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20
    },
    item_name: {
        flex: 1,
        flexDirection: 'column',
        marginLeft: 10,
        paddingRight: 20,
    },
    item_nameCircle: {
        overflow: 'hidden',
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'red',
        borderRadius: 20
    },
    item_nameCircle_pattern: {
        position: 'absolute',
        opacity: 0.5,
        transform: [{rotate: '90deg'}]
    },
    item_leftIconsContainer: {
        marginLeft: 'auto',
        flexDirection: 'row-reverse',
        alignItems: 'center'
    },
});

export default style
