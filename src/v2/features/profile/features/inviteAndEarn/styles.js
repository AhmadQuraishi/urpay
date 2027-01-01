import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get('window');

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 0,
    },
    // QR Code View Shot - positioned off-screen for capture
    qrViewShotContainer: {
        position: 'absolute',
        left: width, // Off-screen to the right
    },
    urpayIconContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        marginBottom: 36,
    },
});

export default styles;