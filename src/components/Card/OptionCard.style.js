import {StyleSheet} from 'react-native';
import {Util} from "../../util";

const style = StyleSheet.create({
    mainContainer: {
        width: '100%',
        padding: 20,
        borderRadius: 10,
    },
    textContainer: {
        flexDirection: 'column',
    },
    subTitle: {
        color: '#fff',
        marginBottom: 10,
        fontSize: Util.Functions.FontSize(10)
    },
    header: {
        color: '#fff',
        marginBottom: 5
    },
    subHeader: {
        color: '#fff',
        fontSize: Util.Functions.FontSize(10)
    },
    actionsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
        marginLeft: 'auto'
    },
    primaryAction: {
        width: '40%',
        marginLeft: 20,
    },
    secondaryAction: {
        fontSize: Util.Functions.FontSize(15),
        color: '#fff',
    }
});

export default style