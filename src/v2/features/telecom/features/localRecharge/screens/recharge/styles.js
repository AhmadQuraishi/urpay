import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        gap: 16,
        paddingBottom: 20,
        marginTop: 8,
    },
    card: {
        padding: 16,
        paddingTop:16
    },
    chipsContainer: {
        marginVertical: 16,
    },
    footerContent: {
        gap: 8,
        paddingHorizontal: 16,
        marginBottom: 16,
        marginTop: 16,
       
    },
    footerStyle: {
        backgroundColor: AppStylesV2.background_light,
        borderRadius: AppStylesV2.border_radius,
    },
    amountLabel: {
        alignSelf:'flex-start',
    },
});

export default styles;

