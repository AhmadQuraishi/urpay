import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";


const styles = StyleSheet.create({
    header: {
        color: AppStyles.font_white,
        fontSize: Util.Functions.FontSize(18),
        textAlign:'center',
        fontWeight:"500",
        marginBottom:20,
        letterSpacing: 1
    },
    message:{
        color: AppStyles.font_white,
        fontSize: Util.Functions.FontSize(10),
        textAlign:'center',
        fontWeight:"400",
        letterSpacing:1,
        lineHeight:20,
        marginBottom: 20
    }
})

export default styles
