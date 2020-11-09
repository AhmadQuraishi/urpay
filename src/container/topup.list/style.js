import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const style = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: AppStyles.body_bg_color_4,
    },
    topText: {
        marginTop: 10,
        marginBottom: 20,
        color: AppStyles.content_text_color_1,
    },
    cardContainer: {
        height: 80,
        padding:20,
        marginBottom: 10,
        justifyContent:'center',
    },
    header:{
        color: AppStyles.primary_color_2,
    },
    description:{
        color: AppStyles.base_color_3,
        marginTop: 5
    },
    iconContainer:{
        flexDirection:'row',
        position:'absolute',
        right:20,
        top:10
    }
});
export default style;
