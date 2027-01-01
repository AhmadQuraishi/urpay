import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
    StyleSheet.create({
        container: {
            alignItems: 'center',
            justifyContent: 'center',
        },
        textContainer: {
            position: 'absolute',
            top: 50,
            alignItems: 'center',
        },
        labelText: {
            marginTop: 4,
        },
        labelColor: AppStylesV2.content_paragraph,
        actionColor: AppStylesV2.content_action,
        visualColor: AppStylesV2.neutrals_200
    });

    export default styles;