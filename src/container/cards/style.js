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
        paddingHorizontal: AppStyles.page_padding+35,

    },
    addButton:{
alignItems:'center',
        margin:20,


    }
});
export default style;
