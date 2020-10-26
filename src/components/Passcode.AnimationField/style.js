import {StyleSheet} from 'react-native';

const style = StyleSheet.create({
    inputFieldMainContainer: {
        marginTop: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        alignSelf: 'center',
        width: 150,
    },
    inputField: {
        display: 'none',
    },
    passcode: {
        backgroundColor: "#fff",
        width: 10,
        height: 10,
        borderRadius: 10 / 2,
    }
})

export default style