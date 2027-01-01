import API from 'src/api';
import { Section, SectionListRequest, SectionListResponse } from 'src/v2/components/organisms/screenSectionList';
import { LaborInfoListType } from '../../apis/types';
import { useCallback, useState } from 'react';
import { AllEmployeesChipType } from '.';
import { EmployeeType } from '../../constants';
import { useNavigation } from '@react-navigation/core';
import { Navigation } from '../../types';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

const useController = ({ chip }) => {
    const navigation = useNavigation<Navigation>();
    const [selectedChip, setSelectedChip] = useState<AllEmployeesChipType>(chip);
    const [urpayUsersCount, setUrpayUsersCount] = useState<number>(0);
    const [nonUrpayUsersCount, setNonUrpayUsersCount] = useState<number>(0);
    const [urpayUsers, setUrpayUsers] = useState<LaborInfoListType[]>([]);
    const [totalAmount, setTotalAmount] = useState<number>(0);

    const handleChipPress = useCallback((payload) => {
        setSelectedChip(payload);
    }, [setSelectedChip]);

    // Grouping function for organizing employees
    const groupingFunction = useCallback((data: LaborInfoListType[]): Section<LaborInfoListType>[] => {
        if (!data || data.length === 0) {
            return [];
        }

        // For URPAY users, group by first letter
        if (selectedChip === EmployeeType.URPAY) {
            const grouped: Record<string, LaborInfoListType[]> = {};

            data.forEach(item => {
                const firstChar = item.laborName.charAt(0).toUpperCase();
                if (!grouped[firstChar]) {
                    grouped[firstChar] = [];
                }
                grouped[firstChar].push(item);
            });

            Object.keys(grouped).forEach(letter => {
                grouped[letter].sort((a, b) => a.laborName.localeCompare(b.laborName));
            });

            return Object.keys(grouped)
                .sort()
                .map(letter => ({
                    title: letter,
                    data: grouped[letter]
                }));
        } else {
            // For NON_URPAY users, single section with no title
            return [{
                title: '',
                data: data
            }];
        }
    }, [selectedChip]);

    const fetchData = useCallback(async (
        request?: SectionListRequest | undefined,
    ): Promise<SectionListResponse<LaborInfoListType>> => {
        const response = await API.API_Calls.Musand.getMusanedLaborersInformation({ searh: request?.search });

        let laborList: LaborInfoListType[] = response.laborInfoList;
        const urpayLaborList = laborList.filter(labor => labor?.urpayUserFlag);
        const nonUrpayLaborList = laborList.filter(labor => !labor?.urpayUserFlag);
        setUrpayUsersCount(urpayLaborList.length);
        setNonUrpayUsersCount(nonUrpayLaborList.length);

        if (selectedChip === EmployeeType.URPAY) {
            laborList = urpayLaborList;
            setUrpayUsers(urpayLaborList);

            const totalAmountToPay = laborList.reduce((acc, item) => {
                return acc + (item.payrollAmt || 0);
            }, 0);

            setTotalAmount(totalAmountToPay);

        } else if (selectedChip === EmployeeType.NON_URPAY) {
            laborList = nonUrpayLaborList;
            setNonUrpayUsersCount(laborList.length);
        }

        return {
            data: laborList as any, // Return flat array, groupingFunction will handle sectioning
            pagination: request?.pagination
        }
    }, [selectedChip, setUrpayUsersCount, setNonUrpayUsersCount])

    const onPayAllPress = useCallback(() => {
        navigation.navigate(PrivateRoutes.MUSAND.BULK_FULL_SALARY, { employees: urpayUsers, totalAmountToPay: totalAmount });
    }, [navigation, urpayUsers, totalAmount]);

    return {
        fetchData,
        groupingFunction,
        handleChipPress,
        selectedChip,
        urpayUsersCount,
        nonUrpayUsersCount,
        navigation,
        totalAmount,
        onPayAllPress,
        version: '1'
    };
}

export default useController;
