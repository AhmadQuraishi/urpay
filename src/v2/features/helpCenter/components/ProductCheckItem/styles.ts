import { StyleSheet } from 'react-native';
import { AppStylesV2 } from 'src/AppV2.style';
import style from 'src/features/Musand/screens/laborDetails/style';

const styles = (AppStylesV2: any) => StyleSheet.create({
    container: {
        flexDirection: 'row',
        borderRadius: 12,
        overflow: 'hidden',
        paddingHorizontal:0,
        paddingVertical:0,
    },
    imageContainer: {
        width: 100,
        height: 120,
        justifyContent: 'center',
        alignItems: 'center',
       
    },
    productImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    contentContainer: {
        flex: 1,
        // padding: 12,
        justifyContent: 'flex-start',
    },
    productName: {
        marginBottom: 4,
        flex: 1,
        marginTop:12
    },
    productPrice: {
        marginBottom: 8,
        paddingHorizontal:12
    },
    codeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent:'center',
        borderRadius: 8,
        flex:1,
        backgroundColor:AppStylesV2.neutrals_50,
        marginHorizontal:12,
        marginBottom:10,
        padding:6
    },
    nameContainer:{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',paddingHorizontal:12 },
    codeLabel: {
        marginRight: 4,
    },
    codeValue: {
        flex: 1,
        marginTop:4
    },
    copyButton: {
        padding: 4,
    },
    checkboxContainer: {
        position: 'absolute',
        right: 12,
        top: 12,
    },
});


export default styles;