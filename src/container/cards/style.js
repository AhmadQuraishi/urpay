import {StyleSheet} from "react-native";
import {AppStyles} from "../../App.style";

const btHeight = 40;
const style = StyleSheet.create({
    mainContainer: {
        flex: 1,
        flexDirection: 'column',

    },
    cardContainer: {
        flex: 1,
        paddingHorizontal: AppStyles.page_padding + 35,
        marginTop:20,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        elevation: 5,
        marginHorizontal: AppStyles.page_padding,
        height: 60,
        backgroundColor:'transparent',
        transform: [{translateY: -100}],
 },

    addButton: {
        position: 'absolute',
        height: 150,
        width: '100%',
        alignItems: 'center',
        marginBottom:10,
        bottom:11,
    },
    cards: {
        position: 'absolute',
        height: 150,
        width: '100%',},


});
export default style;
