import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';

const style = StyleSheet.create({
    sideNavIconContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileImgContainer: {
        position: 'absolute',
        top: 80,
        alignItems: 'center'
    },
    profileImg: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'rgba(255,255,255,0.5)'
    },
    userName: {
        color: '#fff',
        marginTop: 5
    },

    loginButt: {
        position: 'absolute',
        bottom: 100,
        width: "70%",
        maxWidth: 300
    },
    footerBarcodeSection: {
        width: "100%",
        marginTop: 30,
        height: 60,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: 'center',
        alignItems: 'center'
    },
    showQRCodeLabel: {
        color: '#fff',
    },
    showQRCodeIcon: {
        position: 'absolute',
        left: 20
    },
    versionContainer: {
        alignItems:'center',
        paddingHorizontal: AppStyles.page_padding,
        paddingBottom: 40,
    },
    txnContainer:{
        position: 'absolute',
        left: 0,
        top: 0,
        height: '100%',
        width:'100%',
        zIndex: 10,
        backgroundColor: 'transparent',
    }
});

export default style
