import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) => StyleSheet.create({
    screen: {
        paddingHorizontal: 0,
    },

    detailsContainer: {
        gap: AppStylesV2.page_padding * 2,
        width: '100%',
        marginVertical: AppStylesV2.page_padding * 2,
    },
    avatarContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    participantsContainer: {
        flex: 1,
    },
    avatar: {
        backgroundColor: AppStylesV2.primary,
    },
    toLabel: {
        color: AppStylesV2.content_paragraph,
    },

    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
    },
    totalLabel: {
        color: AppStylesV2.content_paragraph,
    },
});

export default styles;
