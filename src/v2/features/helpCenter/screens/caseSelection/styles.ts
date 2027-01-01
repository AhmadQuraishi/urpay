import { StyleSheet, ViewStyle } from 'react-native';
import { AppStylesV2 } from 'src/AppV2.style';

export const styles = (
    appStylesV2: typeof AppStylesV2
): {
    container: ViewStyle;
} =>
    StyleSheet.create({
        container: {
            flex: 1,
        },
    });
