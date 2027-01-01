import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        flex: 1,
        gap:24
    },
    balanceContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap:4

    },
    card: {
        gap:12,
        paddingVertical:24
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap:8
    },
});

export default styles;