import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
    StyleSheet.create({
        container: {
            flex: 1,
            paddingHorizontal: AppStylesV2.page_padding,
        },
        inputContainer: {
            marginTop: AppStylesV2.page_padding + 8,
        },
    });

export default styles;
