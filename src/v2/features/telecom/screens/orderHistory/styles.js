import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
    itemContainer: {
        paddingHorizontal: 16,
        paddingVertical: 16,
        backgroundColor: AppStylesV2.background_light,
        borderRadius: AppStylesV2.border_radius_16,
    },
    itemSeparator: {
        height: 16,
    },
    amountContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap:5
    },
});

export default styles;

