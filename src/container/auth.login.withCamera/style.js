import {StyleSheet} from 'react-native';

const style = StyleSheet.create({
    mainContainer: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center'
    },
    overlay: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: "rgba(0,0,0,0.5)"
    },

    centerIcon: {
        position: 'absolute',
        flexDirection:'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: 120,
        width: 120,
        borderRadius: 120/2,
        backgroundColor: "rgba(0,0,0,0.3)"
    }
});

export default style
