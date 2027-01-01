import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
    cardMainContainer: {
      
    },
    cardLeftContainer: {
        flex: 1,
        flexDirection: 'row',
    },
    cardHeaderContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cardContentContainer: {
        marginTop: 16,
        gap: 8,
    },
    iconWrapper: {
        borderRadius: 4,
        borderColor: AppStylesV2.new_color_30,
        borderWidth: 1,
        marginLeft: 12,
        height: 30,
        width: 30,
        padding: 4,
        justifyContent: 'center',
        alignItems: 'center',
      
    },
    iconStyle: {
        alignSelf: 'center',
        marginHorizontal: 8,
        marginVertical: 8,
    },
    errorContainer: {
        marginTop: 8,
        // paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
       
    },
});

export default styles;

