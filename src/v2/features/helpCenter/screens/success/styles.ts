import { StyleSheet } from 'react-native';

const styles = (AppStylesV2: any) =>
    StyleSheet.create({
        contentContainer: {
            width: '100%',
        },
        ticketInfoContainer: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            paddingTop: 24, // Push content below the divider cut
            marginBottom: AppStylesV2.page_padding,
        },
        detailsColumn: {
            flexDirection: 'column',
            gap: 4,
        },
        label: {
            color: AppStylesV2.content_secondary,
        },
        value: {
            color: AppStylesV2.content_heading,
        },
        copyBtn: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
            padding: 8
        },
        copyText: {
            color: AppStylesV2.content_accent,
        }
    });

export default styles;
