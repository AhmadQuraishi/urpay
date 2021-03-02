import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    features_item_container:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom:15,
        paddingBottom:10,
        borderBottomWidth:1,
        borderBottomColor:AppStyles.base_color_8
    },

});

export default style
