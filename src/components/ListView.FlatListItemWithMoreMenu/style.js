import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    container: {
        flex: 1,
    },

    mainContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor:'#fff',
        paddingHorizontal: 10,
        paddingVertical: 15,
        marginBottom:20,
        marginHorizontal:5,
        borderRadius:AppStyles.card_border_radius,
        shadowOffset: {width: 0, height: 3},
        shadowRadius:3,
        shadowOpacity: 1,
        shadowColor:`rgba(193, 193, 193, 0.25)`,
        elevation: 5,
    },

    item: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    lastRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 40 + 10,
    },
    rowStyle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    item_name: {
        flex: 1,
        flexDirection: 'column',
        marginLeft: 10,
        paddingRight: 20,
    },
    item_image: {
        overflow: 'hidden',
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 20,
    },
    item_image_Icon: {},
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
        borderWidth: 1,
        borderColor: AppStyles.base_color_1,
        marginRight: 5,
    },
});

export default style;
