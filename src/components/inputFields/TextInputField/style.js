import {StyleSheet} from 'react-native';
import {AppStyles} from "../../../App.style";
import {Util} from "../../../util";

const _inputFieldHeight = 40;
const style = StyleSheet.create({
    mobileStartCodeText: {
        position: 'absolute',
        marginLeft: 10,
        zIndex: 2,
        color: AppStyles.base_color_3
    },
    mobileStartCodeTextAndroid: {
        position: 'absolute',
        marginLeft: 10,
        zIndex: 100,
        color: AppStyles.base_color_3
    },
    iconContainer:{

        position: 'absolute',
        right:0,
        marginRight: 10,
        zIndex:2,
    }
})

export default style
