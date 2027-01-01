import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap:10,
    },
    card: {
       flex:1,
       paddingVertical:16
    },
    text: {
        flex:1,
    }
});

export default styles;