import { StyleSheet } from "react-native";


const styles = (AppStylesV2) =>
    StyleSheet.create({
        container: {
            gap: 8,
        },
        header: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        icon: {
            marginRight: 8,
        },
        question: {
            flex: 1,
        },
        answerContainer: {
            // overflow: 'hidden',
            paddingHorizontal: 1,
        },
        hiddenContent: {
            position: 'absolute',
            opacity: 0,
            zIndex: -1,
            left: 0,
            right: 0,
        },
        noDivider: {
            borderBottomWidth: 0,
            marginBottom: 0
        },
    });

export default styles