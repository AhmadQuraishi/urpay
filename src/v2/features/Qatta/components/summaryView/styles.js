import { StyleSheet } from 'react-native';


const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: AppStylesV2.page_padding,
        marginTop: AppStylesV2.page_padding / 2,
        gap: AppStylesV2.page_padding,
    },
    item: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: AppStylesV2.page_padding * 1.5,
        paddingHorizontal: 0,
    },
    activeItem: {
        borderWidth: 1,
        borderColor: AppStylesV2.primary,
        backgroundColor: AppStylesV2.background_light_accent,
    },
    activeText: AppStylesV2.primary,
    
});

export default styles;
