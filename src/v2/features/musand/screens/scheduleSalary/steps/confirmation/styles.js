import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        paddingVertical: 16,
        gap: 24
    },
    cardsContainer: {
        gap: 24
    },
    confirmHintColor: AppStylesV2.content_paragraph,
    editIconColor: AppStylesV2.content_action
});

export default styles;