import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";


const style = StyleSheet.create({
    mainContainer: {
        backgroundColor: AppStyles.base_color_10,
        borderRadius: 10,
        padding: 10,
        width: "100%",
        shadowColor: AppStyles.base_color_6,
        shadowOffset: {
            width: 2,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 1
    }
})

export default style
