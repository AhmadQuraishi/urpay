import {StyleSheet} from 'react-native';
import {hasNotch} from 'react-native-device-info';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";


const header_height = 60;
const style = StyleSheet.create({
    mainContainerWithChildren: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'flex-end',
        backgroundColor: 'transparent',
        height: hasNotch() ? header_height + 30 : header_height,
        paddingLeft: AppStyles.page_padding,
        paddingRight: AppStyles.page_padding
    },
    mainContainerNoChildren: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingBottom: 10,
        backgroundColor: AppStyles.body_bg_color_1,
        paddingLeft: AppStyles.page_padding,
        paddingRight: AppStyles.page_padding,
        height: hasNotch() ? header_height + 30 : header_height,
    },
    headerText: {
        color: AppStyles.base_color_10,
        flex: 2,
        textAlign: 'center',
    },

    right_section: {
        flex: 1,
        flexDirection: 'row',
    },
    sub_icons_container: {
        flex: 1,
        justifyContent: 'flex-end',
        flexDirection: 'row'
    },
    sub_icons_action: {
        marginLeft: 5,
        padding: 5,
        paddingBottom: 0
    },
    header_subText: {
        color: AppStyles.base_color_10
    }

});

export default style
