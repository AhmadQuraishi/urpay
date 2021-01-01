import {StyleSheet} from 'react-native';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    mainContainer: {
        width: '100%',
        borderRadius: 10,
        // overflow: 'hidden',
        backgroundColor: `rgba(0,0,0,0.4)`,
        borderColor: `rgba(${Util.Functions.HexToRgb('#fff')},0.7)`,
        borderWidth: 0.5,
        shadowColor:'#000',
        shadowOpacity:0.2,
        shadowOffset:{width:0,height:2},
        shadowRadius:5
    },
    innerContainer: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: 10,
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
