import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useLimitConsumption } from "src/v2/hooks/useLimitConsumption";
import { getUserWallets } from "urpay/redux/redux.selectors";

const useController = ( type: 'INCOMING' | 'OUTGOING') => {
    const { limit, getConsumption } = useLimitConsumption();
    const userWallets = useSelector(getUserWallets);

    useEffect(() => {
        getConsumption(userWallets[0].id, type);
    }, [userWallets, type]);

    return {
        limit,
    };
};

export default useController;