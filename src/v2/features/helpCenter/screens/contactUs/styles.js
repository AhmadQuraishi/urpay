import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
    StyleSheet.create({
        container: {
            flex: 1,
            gap: 24,
        },
        callRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap:8
        },
        socialsRow: {
            flexDirection: 'row',
            justifyContent: 'space-around',
            marginTop: 12,
            marginBottom: 24,

        },
        divider: {
            marginVertical: 16,
            height: 1,
            maxHeight: 1,
            backgroundColor: AppStylesV2.border_default,
        },
        callColumn: {
            gap: 2,
            flex:1
        },
        socialCard: {
            padding: 16
        },
    });

export default styles;
