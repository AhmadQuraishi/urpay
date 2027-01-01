import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
    content: {
        paddingHorizontal: 0,
    },
    textContainer: {
        flexDirection: 'column', gap: 8, alignItems: 'center', marginHorizontal: 16 
    },
    carouselContainer: {
        marginVertical: 16,
    },
    skeletonContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    skeletonTitleContainer: {
        alignItems: 'center',
    },
    skeletonTitle: {
        width: '80%',
        height: 28,
        borderRadius: 8,
        marginBottom: 8,
    },
    skeletonSubtitle: {
        width: '60%',
        height: 20,
        borderRadius: 8,
    },
    skeletonCard: {
        borderRadius: 16,
    },
    indicatorContainer: {
        marginTop: 16,
        alignSelf: 'center',
    },
});

export default styles;