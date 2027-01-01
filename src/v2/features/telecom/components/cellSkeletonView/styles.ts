import { StyleSheet } from 'react-native';

const styles = (AppStylesV2: any) =>
    StyleSheet.create({
        skeletonItem: {
            marginBottom: AppStylesV2.page_padding,
            backgroundColor: AppStylesV2.background_light,
            borderRadius: AppStylesV2.border_radius,
        },
        skeletonItemContent: {
            padding: AppStylesV2.page_padding,
            flexDirection: 'row',
            gap: AppStylesV2.page_padding,
            justifyContent: 'space-between',
        },
        leftContent: {
            flexDirection: 'row',
            gap: 10,
        },
        avatar: {
            width: 40,
            height: 40,
            borderRadius: 20,
        },
        textContainer: {
            gap: 5,
        },
        textSkeleton: {
            width: 100,
        },
        buttonSkeleton: {
            width: 100,
            height: 30,
        },
    });

export default styles;

