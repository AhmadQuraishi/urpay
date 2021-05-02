import {StyleSheet,Dimensions} from 'react-native';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';

const style = StyleSheet.create({
    padding: {
        paddingLeft: 10,
        paddingRight: 10,
    },
    row: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: AppStyles.base_color_8,
        paddingBottom: 15,
        paddingTop: 15,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    rowSubHeaderColor: {
        color: AppStyles.base_color_5,
    },
    rowHeaderColor: {
        color: AppStyles.base_color_1,
    },
    amount: {
        color: AppStyles.primary_color_1,
        fontSize: Util.Functions.FontSize(10),
    },
    currency: {
        fontSize: Util.Functions.FontSize(3),
        color: AppStyles.primary_color_1,
    },
    footerSection: {
        flex: 1,
        paddingBottom: 50,
        backgroundColor: AppStyles.body_bg_color_4,
    },
    cardView:{
        alignItems: 'center',
        flexDirection:'row'
    },
    singleCardView:{
        flex:1,
        maxWidth: Dimensions.get('window').width / 3 - 10,
        justifyContent:'center',
        alignItems:'center',
        marginVertical:10
    },
    topText: {
        marginLeft:10,
        marginTop: 10,
        marginBottom: 20,
        color: AppStyles.base_color_2,
    },
});

export default style;
