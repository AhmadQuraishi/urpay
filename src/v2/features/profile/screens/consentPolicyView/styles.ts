import { StyleSheet } from "react-native";

const styles = (AppStylesV2: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppStylesV2.background_light,
    },
    webViewContainer: {
        flex: 1,
        backgroundColor: AppStylesV2.background_light,
    },
    switchContainer: {
        // paddingHorizontal: AppStylesV2.page_padding,
        // paddingVertical: 16,
        backgroundColor: AppStylesV2.background_light,
    },
    switchRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    switchTextContainer: {
        flex: 1,
        flexDirection: 'column',
    },
    switchTitle: {
        fontWeight: '600',
        marginBottom: 8,
    },
    switchStatus: {
        fontSize: 12,
        fontWeight: '500',
    },
    switchControl: {
        paddingLeft: 16,
    },
    buttonsContainer: {
        paddingHorizontal: AppStylesV2.page_padding,
        paddingTop: 16,
        paddingBottom: 29,
        gap: 10,
    },
});

export default styles;
