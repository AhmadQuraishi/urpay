import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) => StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 16,
    },
    qrContainer: {
        width: 160,
        height: 160,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    qrCode: {
        width: '100%',
        height: '100%',
    },
    qrCard: {
        width: '100%',
      
        justifyContent: 'center',
        alignItems: 'center',
       
    },
    qrPlaceholder: {
        width: 160,
        height: 160,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: AppStylesV2.background_light,
        borderRadius: 12,
    },
    qrColor: AppStylesV2.content_heading,
    loaderColor: AppStylesV2.content_action,
    title: {
        marginBottom: 8,
    },
    description: {
        marginBottom: 8,
        paddingHorizontal: 20,
    },
    termsLink: {
        marginBottom: 24,
    },
    codeFieldSpacing: {
        marginTop: 12,
        width: '100%',
    },
    shareButton: {
        width: '100%',
        marginTop: 24,
    },
    earningsCard: {
        marginTop: 24,
        marginBottom: 36,
        width: '100%',
        alignItems: 'center',
        paddingVertical:24,
        gap:8
        
    },
    earningsLabel: {
        marginBottom: 12,
    },
    registeredUsers: {
        marginTop: 16,
    },
    registeredUsersColor: AppStylesV2.content_heading,
});

export default styles;
