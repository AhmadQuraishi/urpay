import {StyleSheet, Dimensions} from 'react-native';
import {Util} from "../../util";
import {AppStyles} from "../../App.style";

const _deviceWidth = Dimensions.get('window').width;
const _cardWidth = (_deviceWidth / 3) - 20;
const style = StyleSheet.create({
    mainContainer: {
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        width: _cardWidth,
        height: _cardWidth - 10,
        borderRadius: 8,
        shadowColor: AppStyles.shadow_color_1,
        shadowOffset: {width: 2, height: 2 },
        shadowOpacity:0.1,
        shadowRadius:5,
        elevation:5
    },
    label: {
        fontSize: Util.FontSize(10),
        color: AppStyles.font_light,
        marginTop: 10,
        textAlign:'center'
    }

})

export default style
