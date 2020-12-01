import {StyleSheet} from 'react-native';
import {Util} from "../../util";
import {AppStyles} from "../../App.style";


const style = StyleSheet.create({
    mainContainer: {
        width: "100%",
        height: 5,
        borderRadius: 5,
        overflow: 'hidden'
    },
    progressBar: {
        height: '100%',
        alignSelf: 'flex-end',
        backgroundColor: `rgba(${Util.Functions.HexToRgb('#e1e2e4')},1)`,
    }
})

export default style
