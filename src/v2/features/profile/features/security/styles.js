import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        gap:24,
        marginTop:8,
    },
    card: {
        gap:16,
        paddingVertical:16,
    },
    actionButtonsContainer: {
        gap: 12,
        marginTop: 8,
        paddingBottom: 8,
    },
    actionButton: {
        width: '100%',
        minHeight: 56,
    },
});

export default styles;