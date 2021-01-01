import {StyleSheet} from 'react-native';

const style = StyleSheet.create({
    mainContainer: {
        // overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
        shadowOpacity: 0.2,
        shadowOffset: {width: 1, height: 2},
        shadowRadius: 5,
        elevation: 1,
    },
    insideContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
});

export default style;
