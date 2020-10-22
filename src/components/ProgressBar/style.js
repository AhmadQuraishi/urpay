import {StyleSheet} from 'react-native';
import {Util} from "../../util";
import {AppStyles} from "../../App.style";


const style = StyleSheet.create({
    mainContainer: {
        width: "100%",
        backgroundColor: `rgba(${Util.Functions.HexToRgb(AppStyles.color_3)},0.2)`,
        borderRadius:5,
        height:5,
        overflow:'hidden'
    },
})

export default style
