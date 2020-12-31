import {StyleSheet} from 'react-native';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    mainContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        borderRadius: 10,
        overflow: 'hidden',
        backgroundColor: 'transparent',
        borderColor: `rgba(${Util.Functions.HexToRgb('#fff')},0.7)`,
        borderWidth: 0.5,
        shadowColor:'#000',
        shadowOpacity:1,
        shadowOffset:{width:0,height:0},
        shadowRadius:5
    },
    color: {color: AppStyles.base_color_10},
    column: {
        flexDirection: 'row',
        paddingHorizontal: 10,
        paddingVertical: 10,
        alignItems: 'center',
    },
});

export default style;
