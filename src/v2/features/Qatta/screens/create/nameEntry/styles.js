import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
    StyleSheet.create({
        container: {
            flex: 1,
            paddingHorizontal: AppStylesV2.page_padding,
            alignItems: 'center',
        },
        iconContainer: {
            width: 100,
            height: 100,
            borderRadius: 50,
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 32,
            marginBottom: 24,
        },
        editButton: {
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: 32,
            height: 32,
            borderRadius: 18,
            backgroundColor: AppStylesV2.primary,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 3,
            borderColor: AppStylesV2.background_default,
        },
        inputContainer: {
            width: '100%',
            marginTop: 16,
        },
    });

export default styles;
