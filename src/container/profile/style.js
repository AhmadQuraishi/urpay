import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";


const style = StyleSheet.create({
    header: {
        alignItems: 'center',
        minHeight: '20%',
        paddingTop: 20,
        paddingBottom: 40,
        backgroundColor: 'transparent',
    },
    row: {
        flexDirection: 'row',
        height: 60,
        alignItems: 'center',
    },
    imgstyle: {
        borderRadius: 40,
        width: 80,
        height: 80,
    },
    nameRowContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
        paddingLeft: 0,
        paddingRight: 5
    },
    main: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        backgroundColor: '#fff',
        marginTop: -20,
        flex: 1
    },
    mainContainer:{
        paddingBottom:100,
        paddingHorizontal:15,
    },
    headers: {
        color: AppStyles.base_color_6,
    },
    label: {
        color: AppStyles.base_color_3
    },
    subLabel:{
        color: AppStyles.base_color_6
    },
    rowContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomColor: AppStyles.base_color_9,
        borderBottomWidth: 0.5,
        paddingBottom: 10,
        marginLeft: 0
    },
})

export default style
