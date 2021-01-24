import {StyleSheet} from 'react-native';

const style = StyleSheet.create({
    mainContainer: {
        position: 'absolute',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        overflow: 'visible',
        minHeight: 30,
        width: '100%',
        shadowColor: '#000',
        shadowOffset: {width: 0, height: -2},
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 10,
    },
    overlayContainer:{
        position: 'absolute',
        backgroundColor: `transparent`,
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
    },
    topSliderBorder: {
        width: 50,
        height: 4,
        backgroundColor: '#000',
        alignSelf: 'center',
        borderRadius: 2,
        marginVertical: 20,
    },
});

export default style;
