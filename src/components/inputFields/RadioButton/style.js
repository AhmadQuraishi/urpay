import {StyleSheet} from 'react-native';
import {AppStyles} from '../../../App.style';
import {Util} from '../../../util';

const style = StyleSheet.create({
    mainItemContainer: {
        backgroundColor: AppStyles.base_color_10,
        shadowColor: AppStyles.base_color_1,
        shadowOffset: {width: 0, height: 1},
        shadowRadius: 2,
        shadowOpacity: 0.5,
        elevation: 1,
    },
});

export default style;
