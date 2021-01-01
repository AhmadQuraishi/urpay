import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    singleItemContainer: {
        paddingTop: 0,
        overflow: 'visible',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 15,
        width: 110,
        marginRight: 10,
        marginTop: 30,
        marginBottom:20,
        paddingBottom: 20,
    },
    label: {
        marginTop: 20,
        textAlign: 'center',
    },

    addIcon: {
        alignItems: 'center',
        justifyContent: 'center',
        width:45,
        height:45,
        borderRadius: 45/2,
        marginRight: 10,
        marginTop:15,
        backgroundColor: AppStyles.primary_color_2,
    },

});

export default style;
