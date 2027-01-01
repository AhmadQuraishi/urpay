import { StyleSheet } from 'react-native';

const styles = (AppStylesV2: any) =>
    StyleSheet.create({
        container: {
            flexDirection: 'row',
            alignItems: 'center',

            borderRadius: 12,

        },
        selectedContainer: {
            backgroundColor: AppStylesV2.background_light_accent,
        },
        contentContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            flex: 1,

        },
        cardImage: {
            width: 56,
            height: 36,
            borderRadius: 4,
        },
        textContainer: {
            flex: 1,
            marginLeft: 12,
        },
        cardName: {
            color: AppStylesV2.content_heading,
        },
        maskedPan: {
            color: AppStylesV2.content_primary,
            marginTop: 2,
        },
        card: {
            margin: 0, padding: 0, marginHorizontal: 0, marginVertical: 0, paddingHorizontal: 0, paddingVertical: 0
        }
    });

export default styles;
