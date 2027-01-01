import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: AppStylesV2.background_light,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: AppStylesV2.background_disabled,
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    contentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    textContainer: {
        flex: 1,
        marginRight: 12,
    },
    loader: {
        alignSelf: 'flex-start',
        marginTop: 4,
    },
    labelColor: AppStylesV2.content_paragraph,
    valueColor: AppStylesV2.content_heading,
    iconColor: AppStylesV2.content_action,
    loaderColor: AppStylesV2.content_action,
});

export default styles;
