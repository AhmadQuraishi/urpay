import { StyleSheet } from "react-native";

const styles = (AppStylesV2) =>
    StyleSheet.create({
        container: { gap: 8, width: '70%', alignSelf: 'center' ,marginTop:32},
        remainingLimitContainer: {
            flexDirection: 'row',
            gap: 4,
            alignItems: 'center',
            justifyContent: 'center',
        },
        amountLabelTextColor: AppStylesV2.content_paragraph,
    });

export default styles;