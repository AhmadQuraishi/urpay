import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";


const style = StyleSheet.create({
    mainContainer: {
        flexDirection: "row",
        backgroundColor: AppStyles.body_bg_color_5,
        paddingTop: 5
    },
    shadow: {
        shadowColor: AppStyles.base_color_6,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 9,
    },

    //========== More Nav ===========
    container: {
        backgroundColor: '#fff',
        flex: 1
    },
    mainTitleWrapper: {
        height: 50,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: 20,

    },
    iconAndLabel: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 5,
        paddingBottom: 5,
        borderRadius:5,
        flex: 1,
        justifyContent: 'flex-start',
    },
    activeTitle: {
        backgroundColor: AppStyles.primary_color_2,
    },
})

export default style
