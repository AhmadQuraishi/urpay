import {StyleSheet} from 'react-native';
import {Util} from "../../util";
import {AppStyles} from "../../App.style";


const style = StyleSheet.create({
    mainContainer: {
        flex:1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    overlay: {
        flex: 1,
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: "rgba(0,0,0,0.5)"
    },

    centerIcon: {
        position: 'absolute',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: 120,
        width: 120,
        borderRadius: 120 / 2,
        backgroundColor: "rgba(0,0,0,0.3)"
    },
    scanText: {
        marginTop: 3,
        textAlign: 'center',
        color: AppStyles.base_color_10,
    },

    footerContainer: {
        position: 'absolute',
        bottom: 0,
        width: "100%",
        justifyContent: 'center',
        alignItems: 'center'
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
    }
})

export default style

