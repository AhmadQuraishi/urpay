import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        flex: 1,
        gap: 30,
        paddingHorizontal:11,
        paddingVertical:16,
        minHeight:130,
        justifyContent: 'space-between',

    },
    iconColor: AppStylesV2.content_paragraph,
    touchableOpacity: {
        flex: 1,
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: AppStylesV2.button_secondary,
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 4,
        gap: 4,
        alignSelf: 'flex-start',
        marginTop: 4,
    },
    badgeIconColor: '#072174',
    badgeTextColor: '#072174',
});
export default styles;