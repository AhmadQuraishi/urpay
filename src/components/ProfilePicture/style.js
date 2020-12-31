import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';


const style = StyleSheet.create({
    mainContainer: {
        alignItems: 'center',
    },
    mainContainerRowView: {
        flexDirection: 'row',
    },
    userName: {
        color: AppStyles.base_color_10,
        marginTop: 5,
        textAlign: 'center',
    },
    userNameRowView: {
        marginLeft: 10,
    },
});

export default style;
