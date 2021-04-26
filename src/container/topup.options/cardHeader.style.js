import {StyleSheet} from 'react-native';

const style = StyleSheet.create({
    mainContainer: {
        alignItems: 'center',
    },
    topIconContainer: {
        marginTop: -69,
        marginBottom: 20,
        zIndex:10
    },
    topIconCircle: {
        position: 'absolute',
        top: 10,
        left: 70,
        width: 60,
        height: 60,
        borderRadius: 60 / 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        marginVertical: 10,
    },
});

export default style;
