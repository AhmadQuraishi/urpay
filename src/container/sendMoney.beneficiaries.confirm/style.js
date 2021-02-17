import {StyleSheet, I18nManager} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    main: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        backgroundColor: '#fff',
        marginTop: -20,
        paddingHorizontal: AppStyles.page_padding,
        paddingTop: 30,
        paddingBottom: AppStyles.tabs_height,
        flex: 1,
    },
    profileHeaderContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileHeaderLabel: {
        color: AppStyles.base_color_10,
    },
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 5,
        borderBottomWidth: 1,
        borderBottomColor: AppStyles.base_color_8,
        paddingBottom: 10,
    },
    deleteButton: {
        borderColor: AppStyles.secondary_color_3,
    },


});

export default style;
