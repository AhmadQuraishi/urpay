import {StyleSheet, Dimensions} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const style = StyleSheet.create({
    mainContainer: {
        height: '100%',
        backgroundColor: AppStyles.header_bg_color_1,
    },
    contentContainer: {
        marginTop: '30%',
        alignItems: 'center',
        paddingTop: "30%",
        backgroundColor: AppStyles.bg_color_1,
        height: Dimensions.get('window').height,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingLeft: 20,
        paddingRight: 20
    },
    bigText: {
        textAlign: 'center',
        fontWeight: "600",
        fontSize: Util.Functions.FontSize(15),
        color: AppStyles.font_colored,
    },
    animationIcon: {
        width: 350,
        height: 350,
        position: 'absolute',
        top: "-25%"
    },
    backButt: {
        width: '100%',
        marginTop: 'auto',
        marginBottom: 300
    }

});
export default style;
