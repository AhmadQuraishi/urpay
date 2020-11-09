import {StyleSheet} from 'react-native';
import {Util} from "../../util";
import {AppStyles} from "../../App.style";


const style = StyleSheet.create({
    mainContainer: {
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 5
    },
    headerText: {
        marginLeft: 5,
        color: AppStyles.base_color_2
    },
    lightText: {
        color: AppStyles.base_color_6,
        marginBottom: 3
    }
})

export default style
