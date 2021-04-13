import {StyleSheet, I18nManager} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: AppStyles.base_color_9,
    },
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
    addBeneficiaryContainer: {
        backgroundColor: AppStyles.base_color_9,
        height: 60,
        paddingHorizontal: AppStyles.page_padding,
        flexDirection: 'row',
        alignItems: 'center',
    },
    addBeneficiaryContainerText: {
        marginLeft: 10,
        color: AppStyles.base_color_3,
    },
    contactsList: {
        flex: 1,
        backgroundColor: AppStyles.body_bg_color_4,
        padding: AppStyles.page_padding,
    },
    item: {
        alignItems: 'center',
        flexDirection: 'row',
        backgroundColor:'#fff',
        paddingHorizontal: 10,
        marginBottom:20,
        paddingVertical:15,
        marginHorizontal:5,
        borderRadius:AppStyles.card_border_radius,
        shadowOffset: {width: 0, height:3},
        shadowRadius:3,
        shadowOpacity: 1,
        shadowColor:`rgba(193, 193, 193, 0.25)`,
        elevation: 5,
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
        borderRadius: 20,
    },
    item_nameCircle_pattern: {
        position: 'absolute',
        opacity: 0.5,
        transform: [{rotate: '90deg'}],
    },
    item_leftIconsContainer: {
        marginLeft: 'auto',
        flexDirection: 'row-reverse',
        alignItems: 'center',
    },
    notFoundText: {
        alignSelf: 'center',
        color: AppStyles.base_color_5,
    },
    actionButt: {
        width: 80,
        height: 30,
        borderWidth: 1,
        borderColor: AppStyles.base_color_2,
        marginRight: 5,
    },
    syncingContactsContainer: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        backgroundColor: AppStyles.body_bg_color_4,
    },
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
