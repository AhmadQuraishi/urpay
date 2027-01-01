import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
    StyleSheet.create({
        bannerContainer: {
            backgroundColor: AppStylesV2.content_tertiary,
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 16,
        },
        bannerContent: {
            flexDirection: 'row',
            gap: 8,
            alignItems: 'center'
        },
        alertView: {
            flex: 1,
            flexDirection: 'row',
            gap: 8
        },
        text: {flexShrink:1},
        contentColor: AppStylesV2.content_action,
    });

export default styles;
