import { StyleSheet } from 'react-native';

const styles = (AppStylesV2: any) =>
    StyleSheet.create({
        container: {
            flex: 1,
        },
        content: {
            paddingHorizontal: 16,
            gap: 16,
        },
        // Ticket Info Card
        ticketInfoCard: {
            backgroundColor: AppStylesV2.background_light,
            borderRadius: 16,
            padding: 16,
        },
        ticketHeader: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
        },
        ticketHeaderLeft: {
            flex: 1,
            marginRight: 12,
            gap: 4,
        },
        statusBadge: {
            borderRadius: AppStylesV2.border_radius,
            paddingHorizontal: 8,
            paddingVertical: 4,
            alignItems: 'center',
            justifyContent: 'center',
        },
        categoryTitle: {
            marginBottom: 4,
        },
        ticketMeta: {
            marginTop: 12,
            gap: 8,
        },
        ticketNumberContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
        },
        copyIcon: {
            marginRight: 4,
        },
        // Details sections
        sectionCard: {
            backgroundColor: AppStylesV2.background_light,
            borderRadius: 16,
            padding: 16,
        },
        sectionTitle: {
            marginBottom: 12,
        },
        sectionDivider: {
            height: 1,
            backgroundColor: AppStylesV2.border_default,
            marginVertical: 16,
        },
        // Card details
        cardDetailsContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
        },
        cardImage: {
            width: 56,
            height: 36,
            borderRadius: 4,
        },
        cardInfo: {
            flex: 1,
        },
        // Transaction details
        transactionContainer: {
            gap: 12,
        },
        transactionRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        transactionLeft: {
            flexDirection: 'row',
            alignItems: 'center',
            flex: 1,
            gap: 12,
        },
        avatar: {
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: AppStylesV2.primary,
            justifyContent: 'center',
            alignItems: 'center',
        },
        transactionRight: {
            alignItems: 'flex-end',
        },
        transactionNumberRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        // Description section
        descriptionCard: {
            backgroundColor: AppStylesV2.background_light,
            borderRadius: 16,
            padding: 16,
            gap: 4,
            minHeight: 112
        },
        descriptionGrayed: {
            opacity: 0.6,
        },
        // Footer buttons
        footerContainer: {
            flexDirection: 'row',
            gap: 12,
            paddingHorizontal: 16,
        },
        footerButtonFull: {
            flex: 1,
        },
        footerButtonHalf: {
            flex: 1,
        },
        // ticketNumberContainer: {
        //     flexDirection: 'row',
        //     alignItems: 'center',
        //     gap: 4,
        // },
    });

export default styles;
