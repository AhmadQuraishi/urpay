import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';


const style = StyleSheet.create({
    mainContainer: {
        position: 'absolute',
        bottom: 0,
        width:'100%',
        flexDirection: 'row',
        backgroundColor: AppStyles.body_bg_color_5,
        paddingTop: 15,
    },
    shadow: {
        shadowColor: AppStyles.base_color_6,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 9,
    },
});

export default style;
