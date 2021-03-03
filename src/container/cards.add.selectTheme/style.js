import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    cardType_selectItem_container: {
        borderRadius: 10,
        borderWidth: 1,
        borderColor: AppStyles.base_color_8,
        alignItems: 'center',
        justifyContent: 'center',
        width: 120,
        height: 100,
        marginRight: 10,
    },
    addressText: {
        marginVertical: 1,
    },
    selectAddressContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
});

export default style;
