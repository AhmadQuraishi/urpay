import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const height = 50;
const style = StyleSheet.create({
    mainContainer: {
        flexDirection: 'row',
        height: height,
        borderRadius: height / 2,
        backgroundColor: AppStyles.base_color_8,
        overflow: 'hidden',
    },
    heightlightItem: {
        flex: 1,
        alignItems: 'center',
        borderRadius: height / 2,
        justifyContent: 'center'
    },
    activeTab: {
        backgroundColor: AppStyles.primary_color_2
    },
    itemText: {
        color: AppStyles.base_color_2
    },

    activeItemText: {
        color: AppStyles.base_color_10
    },
    //-------------- Underline --------
    mainContainerUnderlineStyle: {
        flexDirection: 'row',
        height: height,
        overflow: 'hidden',
    },
    activeTabUnderline: {
        borderBottomColor: AppStyles.primary_color_2
    },
    activeItemTextUnderline: {
        color: AppStyles.primary_color_2
    },
    heightlightItemUnderline: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        borderBottomWidth: 3,
        borderBottomColor: `rgba(${Util.Functions.HexToRgb(AppStyles.primary_color_2)},0.3)`
    },
    //------------ multiple Options ----------
    mainContainerMultipleOption: {
        flexDirection: 'row',
        height: height,
        overflow: 'hidden',
    },
    activeTabMultipleOption: {
        backgroundColor: AppStyles.primary_color_2
    },
    activeItemTextMultipleOption: {
        color: AppStyles.base_color_10
    },
    heightlightItemMultipleOption: {
        height:height,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: height / 2,
        minWidth:100,
        marginRight:10,
        paddingHorizontal:10,
        backgroundColor:`rgba(${Util.Functions.HexToRgb(AppStyles.primary_color_2)},0.1)`
    },
});

export default style
