import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const {width, height} = Util.Functions.GetDeviceDimensions();
const style = StyleSheet.create({
    mainContainer: {
        position: 'absolute',
        overflow: 'hidden',
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        bottom: 0,
        left: 0,
        elevation:1,
        backgroundColor: AppStyles.body_bg_color_5,
        shadowColor: AppStyles.base_color_8,
        shadowOpacity: 0.5,
    },
    mainContainerNoModule: {
        position: 'absolute',
        backgroundColor: 'transparent',
        top: 0,
        left: 0,
        width: width,
        height: height,
    },
    closeIconContainer: {
        position: 'absolute',
        zIndex:5,
        right: 15,
        top:15,
        alignItems: 'flex-end',
        padding: 5,
    },
    overlay: {
        backgroundColor: '#000',
        width: '100%',
        height: '100%',
        position: 'absolute',
    },
    headerContainer: {
        flexDirection: 'row',
        height:50,
        backgroundColor: AppStyles.primary_color_2,
        paddingHorizontal: AppStyles.page_padding,
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20
    },
});

export default style
