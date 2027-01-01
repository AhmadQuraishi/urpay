import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap:10
    },
    amountContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap:5
    },
    textContainer: {
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap:2
    },
    button:{
        // alignSelf: 'flex-end',
    },
    mainContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap:10
    }
});

export default styles;