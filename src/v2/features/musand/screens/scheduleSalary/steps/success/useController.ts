import { useCallback, useContext } from 'react';
import { ScheduleSalaryFlowContext } from '../..';
import { StackActions, useNavigation } from '@react-navigation/core';

const useController = () => {
    const ctx = useContext(ScheduleSalaryFlowContext);
    const navigation = useNavigation<any>();
    const paySalaryDetails = ctx?.values?.paySalaryDetails?.body;

    const handlePrimaryButtonPress = useCallback(() => {
        const parent = navigation.getParent();
        if (parent) {
            parent.goBack();
        } else {
            navigation.dispatch(StackActions.popToTop());
        }
    }, [navigation]);

    return {
        ctx,
        paySalaryDetails,
        handlePrimaryButtonPress,
    }
}

export default useController;