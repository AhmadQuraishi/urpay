import {StyleSheet} from 'react-native';

const style = StyleSheet.create({
    mainContainer: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center'
    },
    overlay: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: "rgba(0,0,0,0.5)"
    },

    centerIcon: {
        position: 'absolute',
        flexDirection:'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: 120,
        width: 120,
        borderRadius: 120/2,
        backgroundColor: "rgba(0,0,0,0.3)"
    },
    sideNavIconContainer:{
        position: 'absolute',
        left: 10,
        top: 30,
        justifyContent:'center',
        alignItems:'center'
    },
    profileImgContainer:{
        position:'absolute',
        top:80,
        alignItems:'center'
    },
    profileImg:{
        width:60,
        height:60,
        borderRadius:30,
        backgroundColor:'rgba(255,255,255,0.5)'
    },
    userName:{
        color:'#fff',
        marginTop:5
    },
    footerContainer:{
        position:'absolute',
        bottom:0,
        width:"100%",
        justifyContent:'center',
        alignItems:'center'
    },
    loginButt:{
        backgroundColor:'transparent',
        borderColor:"rgba(255,255,255,0.5)",
        height:45,
        width:"70%",
        maxWidth:300
    },
    footerBarcodeSection:{
        width:"100%",
        marginTop: 30,
        height:60,
        borderTopLeftRadius:20,
        borderTopRightRadius:20,
        backgroundColor:"rgba(0,0,0,0.5)",
        justifyContent:'center',
        alignItems:'center'
    },
    showQRCodeLabel:{
        color:'#fff',
    },
    showQRCodeIcon:{
        position:'absolute',
        left:20
    }
});

export default style
