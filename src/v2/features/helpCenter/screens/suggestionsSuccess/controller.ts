import { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { HELP_CENTER_ROUTES } from '../../routes/constants';

const useController = () => {
    const navigation = useNavigation<any>();

    const handleDone = useCallback(() => {
        // Pop back to the help center landing screen
        navigation.navigate(HELP_CENTER_ROUTES.HELP_CENTER_DASHBOARD);
    }, [navigation]);

    return {
        handleDone,
    };
};

export default useController;
