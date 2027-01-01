import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    cardIconContainer: {
       alignItems: 'center',
       justifyContent: 'center',
       padding: 2,
       borderRadius: 4,
       borderWidth: 1,
       borderColor: AppStylesV2.border_default,

    },
});

export default styles;