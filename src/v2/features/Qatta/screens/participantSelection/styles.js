import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
    StyleSheet.create({
        headerRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingVertical: AppStylesV2.page_padding,
        },
        transparentCell: {
            backgroundColor: 'transparent',
           
        },
        disabledCell: {    
    opacity:0.7
        }
    });

export default styles;
