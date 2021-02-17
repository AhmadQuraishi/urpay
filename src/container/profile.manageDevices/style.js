import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    item_name: {
        flex: 1,
        flexDirection: 'column',
        marginLeft: 10,
        paddingRight: 20,
    },
    item_nameCircle: {
        overflow: 'hidden',
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'red',
        borderRadius: 20,
    },
    item_nameCircle_pattern: {
        position: 'absolute',
        opacity: 0.5,
        transform: [{rotate: '90deg'}],
    },
    item_leftIconsContainer: {
        marginLeft: 'auto',
        flexDirection: 'row-reverse',
        alignItems: 'center',
    },
    notFoundText: {
        alignSelf: 'center',
        color: AppStyles.base_color_5,
    },
    actionButt: {
        width: 80,
        height: 30,
        borderWidth: 1,
        borderColor: AppStyles.secondary_color_3,
        marginRight: 5,
    },
    actionButtLabel: {
        color: AppStyles.secondary_color_3,
    },
});

export default style;
