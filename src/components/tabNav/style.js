import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";


const style = StyleSheet.create({
    mainContainer: {
        flexDirection: "row",
        backgroundColor: "white",
        paddingTop: 5
    },
    shadow: {
        shadowColor: AppStyles.shadow_color_2,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 9,
    },
})

export default style
