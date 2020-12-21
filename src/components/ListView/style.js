import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    container: {
        flex: 1,
    },
    sectionHeaderText: {
        marginBottom: 10,
        color: AppStyles.base_color_3,
    },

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
    item_image: {
        overflow: 'hidden',
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'red',
        borderRadius: 20,
    },
    item_image_Icon: {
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
        borderWidth: 1,
        borderColor: AppStyles.base_color_1,
        marginRight: 5,
    },
});

export default style;
