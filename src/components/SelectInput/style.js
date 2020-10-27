import {StyleSheet} from 'react-native';


const style = StyleSheet.create({
    inputContainer: {
        height: 50,
        borderBottomWidth: 0.5,
        borderBottomColor: '#ededed',
    },
    inputLabel: {
        position: 'absolute',
        bottom: 20,
        marginLeft: 5,
        color: '#575756',
        fontSize: 18,
    },
    inputLabelActive: {
        position: 'absolute',
        top: 0,
        marginLeft: 5,
        color: '#5BA646',
        fontSize: 13,
    },
    inputValue: {
        position: 'absolute',
        bottom: 10,
        marginLeft: 5,
        fontSize: 15,
    },
    validationMessage: {
        marginTop: 5,
        marginLeft: 10,
        fontSize: 11,
        color: '#F64C54',
    },
    iosPickerModal: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    iosPicker: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        backgroundColor: '#fff',
    },
    cancelContainer: {
        alignItems: 'flex-end',
    },
    cancelLabel: {
        color: 'blue',
        padding: 10,
    },
    androidCardContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    androidPicker: {
        maxHeight: '80%',
        width: '95%',
        backgroundColor: '#fff',
        borderRadius: 2,
    },
    androidScroll: {
        paddingTop: 10,
        paddingBottom: 10,
    },
    androidPickerText: {
        alignItems: 'flex-start',
        padding: 10,
    },
});

export default style;
