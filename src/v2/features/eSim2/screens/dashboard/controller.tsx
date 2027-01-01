import { useNavigation } from '@react-navigation/native';
import { useCallback } from 'react';
import { Util } from 'src/util';
import ESimAPI from '../../api';
import { Transaction } from '../../../transactions/apis/transactions.types';
import { Section } from 'src/v2/components/organisms/screenSectionList/types';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

export const useController = () => {

    const navigation = useNavigation<any>();
    const handleStartNewESim = useCallback(() => {
        navigation.navigate(PrivateRoutes.ESIM2.REGION_SELECTOR as never);
    }, [navigation]);



    const fetchData = useCallback(async (request?: any) => {
        try {
            const types = Util.Constants.TRANSACTION_REQUEST_TYPES;
            const limit = request?.pagination?.limit ?? 20;
            const offset = request?.pagination?.offset || 0;

            const response = await ESimAPI.getTransactionsList({
                limit,
                offset,
                transactionRequestType: types.ESIM,
            });

            const transactionsList = Array.isArray(response?.transactions)
                ? response.transactions
                : [];

            return {
                data: transactionsList,
                pagination: {
                    total: response?.transactionsCount || 0,
                    limit,
                    offset,
                }
            };
        } catch (error) {
            console.error('Error fetching eSim history:', error);
            return {
                data: [],
                pagination: {
                    total: 0,
                    limit: 10,
                    offset: 0,
                }
            };
        }
    }, []);

    const groupingFunction = useCallback((data: any[]): Section<Transaction>[] => {
        if (data.length === 0) return [];

        const sections: Section<Transaction>[] = [
            { title: "", data: ['neopC&P.Latest.Title', data[0]], index: 0 }
        ];

        if (data.length > 1) {
            sections.push({ 
                title: " ", 
                data: ['neopC&P.Latest.Section', ...data.slice(1)], 
                index: 1 
            });
        }
        
        return sections;
    }, []);

    return {
        fetchData,
        groupingFunction,
        handleStartNewESim,
    };
};

export default useController;
