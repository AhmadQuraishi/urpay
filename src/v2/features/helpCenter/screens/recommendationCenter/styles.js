import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        flex: 1,
        gap: 24,
    },
    recommendationCard: {
        backgroundColor: AppStylesV2.background_light,
        borderRadius: 16,
        padding: 16,
    },
    bulletContainer: {
        marginTop: 8,
    },
    bulletItem: {
        flexDirection: 'row',
        marginBottom: 4,
    },
    bullet: {
        marginRight: 8,
    },
    relatedHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    relatedQuestionsContainer: {
        gap: 12,
    },
    helpfulSection: {
        alignItems: 'center',
        gap: 12,
    },
    buttonsRow: {
        flexDirection: 'row',
        gap: 16,
        justifyContent: 'center',
    },
    title: {
        marginTop: 12,
        marginBottom: 12,
    }
});

export default styles;
