import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        marginBottom: 47,
        justifyContent: 'center',
        gap: 16
    },
    footerContainer: {
        paddingHorizontal: 16,
    },
    footerButton: {
        width: '100%',
        alignSelf: 'center',
    },
    content: {
        alignItems: 'center',
        gap: 16,
    },
    contentTextColor: AppStylesV2.content_paragraph
});

export default styles