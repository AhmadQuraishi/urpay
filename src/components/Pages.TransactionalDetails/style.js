import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';

//used for top section
const borderColor = `rgba(${Util.Functions.HexToRgb(AppStyles.base_color_10)},0.1)`;
//used for bottom section
const borderColor2 = `rgba(${Util.Functions.HexToRgb(AppStyles.base_color_8)},1)`;
const style = StyleSheet.create({
    topContainer: {
        backgroundColor: AppStyles.body_bg_color_1,
        padding: AppStyles.page_padding,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingBottom: 40,
    },
    itemContainer: {
        flexDirection: 'column',
        marginBottom: 10,
    },
    rowContainer: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: borderColor,
        paddingBottom: 10,
        marginBottom: 10,
    },
    columnOne: {
        flex: 1,
        flexBasis: '50%',
        borderRightWidth: 1,
        borderRightColor: borderColor,
    },
    columnTwo: {
        flex: 1,
        flexBasis: '50%',
        paddingLeft: 10,
    },

    lastRow: {
        borderBottomWidth: 0,
    },
    actionsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        shadowOffset: {width: 0, height: 0},
        minWidth: 100,
        shadowRadius: 5,
        shadowOpacity: 1,
        shadowColor: `rgba(0, 0, 0, 0.3)`,
        elevation: 5,
        marginHorizontal: AppStyles.page_padding,
        borderRadius: 60 / 2,
        height: 60,
        backgroundColor: AppStyles.base_color_10,
        transform: [{translateY: -30}],
    },

    actionContainer: {
        marginHorizontal: 10,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
    },

    bottomContainer: {
        padding: AppStyles.page_padding,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingBottom: 50,
    },

    bottomRowContainer: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: borderColor2,
        paddingBottom: 10,
        marginBottom: 10,
    },

});

export default style;
