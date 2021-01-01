import {StyleSheet} from 'react-native';

const style = StyleSheet.create({
    mainContainer: {
        position: 'absolute',
        minHeight: 30,
        width: '100%',
        shadowColor: '#000',
        shadowOffset: {width: 0, height: -2},
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 1,
    },
    topSliderBorder: {
        width: 50,
        height: 4,
        backgroundColor: '#000',
        alignSelf: 'center',
        borderRadius: 2,
        marginVertical:20,
    },
});

export default style;
