import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";


const btnHeight = 35;
const style = StyleSheet.create({
    mainContainer: {
        alignSelf: 'flex-start',
        height: btnHeight,
        backgroundColor: AppStyles.primary_color_1,
        marginTop: 20,
        borderRadius: btnHeight,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 0,
        shadowColor: AppStyles.primary_color_1,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 9,
    },
    iconContainer: {
        position: 'absolute',
        left: 0,
        height: btnHeight,
        width: btnHeight,
        borderRadius: btnHeight / 2,
        backgroundColor: AppStyles.primary_color_2,
        justifyContent: 'center',
        alignItems: 'center'
    },
    text: {
        marginLeft: 5,
        paddingLeft: btnHeight + 10,
        paddingRight: btnHeight,
        color: AppStyles.base_color_6
    }
})

export default style
