import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
    StyleSheet.create({
        container: {
            justifyContent: 'space-between',
            flexDirection: 'row'
        },
        itemContainer: {
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
        },
        buttonContainer: {
            marginHorizontal: 4,
            borderRadius: 16,
            paddingHorizontal: 16,
            paddingVertical: 12,
            backgroundColor: AppStylesV2.background_light,
            minHeight: 41,
            minWidth: '20%',
        }
    });

export default styles;