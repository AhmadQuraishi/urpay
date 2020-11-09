import {StyleSheet, Dimensions} from 'react-native';
import {Util} from "../../util";
import {AppStyles} from "../../App.style";

const _deviceWidth = Dimensions.get('window').width;
const _cardWidth = (_deviceWidth / 3) - 20;
const style = StyleSheet.create({
    mainContainer: {
        flex:1,
        minWidth: _cardWidth,
        marginRight:10,
        height: 100,
        marginBottom:10,
        backgroundColor: AppStyles.base_color_10,
        justifyContent: 'flex-end',
        alignItems: 'center',
        borderRadius: 8,
        shadowColor: AppStyles.base_color_6,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 1
    },
    label: {
        color: AppStyles.primary_color_2,
        textAlign: 'center'
    }

})

export default style
