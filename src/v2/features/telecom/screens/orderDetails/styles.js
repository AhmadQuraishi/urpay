import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        alignItems: 'center',
    },
    avatarContainer: {
        alignItems: 'center',
        marginTop: 24,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    card: {
        width: '100%',
        paddingTop: 16,

    },
    viewShot:{ position: 'absolute', flex: 1, bottom: -1000 },
});

export default styles;

