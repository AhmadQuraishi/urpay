import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";


const style = StyleSheet.create({
    basicCard: {
        alignSelf: 'center',
    },
    sameLine: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 3,
        alignItems: 'center',
    },
    border: {
        borderBottomWidth: 0.5,
        borderBottomColor: AppStyles.base_color_8,
    },
    sameLineNoSpace: {
        flexDirection: 'row',
        flex: 1,
    },
    sameLineWithSpace: {
        flexDirection: 'row',
        flex: 1,
        justifyContent: 'space-around'
    }
})

export default style
