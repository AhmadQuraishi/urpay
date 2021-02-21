import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({

    topContainer: {
        backgroundColor: AppStyles.body_bg_color_1,
        padding: AppStyles.page_padding,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent:'space-between',
        alignItems:'center'
    },
    itemContainer: {
        flex: 1,
        flexBasis:'50%',
        flexDirection: 'column',
        marginBottom:10
    },
    columnOne:{
        borderRightWidth: 1,
        borderRightColor: AppStyles.base_color_10,
    },
    columnTwo:{
        paddingLeft:5
    },

});

export default style;
