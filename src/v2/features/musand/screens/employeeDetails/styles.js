import { StyleSheet } from 'react-native';

const styles = () => StyleSheet.create({
    container: {
       gap: 24
    },
    urpayButtonsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
    },  
    nonUrpayButtonContainer: {
       alignItems: 'center'
    }, 
    button: { flex: 0.5 },
});

export default styles;