import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        flex: 1,
        gap: 24,
    },
    buttonContainer: {
        marginTop: 24,
    },
    subtitleContainer: {
        flexDirection: 'row',
        gap: 8,
        alignItems: 'center',
    },
    statusChip: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
});

export default styles;
