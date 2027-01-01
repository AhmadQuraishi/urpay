import API from 'src/api';
import { SectionListRequest, SectionListResponse } from 'src/v2/components/organisms/screenSectionList';
import { LaborInfoListType } from '../../apis/types';
import { useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/core';
import { Navigation } from '../../types';
import { PrivateRoutes as PRV_Routes } from 'src/v2/routes/RoutesList';

const useController = () => {
    const navigation = useNavigation<Navigation>();
    const [selectedLaborIds, setSelectedLaborIds] = useState<Set<string>>(new Set());
    const [allLaborers, setAllLaborers] = useState<LaborInfoListType[]>([]);

    // Grouping function to organize laborers by first letter
    const groupingFunction = useCallback((data: LaborInfoListType[]) => {
        if (!data || data.length === 0) {
            return [];
        }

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
            ?.map(letter => ({
                title: letter,
                data: grouped[letter]
            }));
    }, []);

    const fetchData = useCallback(async (request?: SectionListRequest | undefined): Promise<SectionListResponse<LaborInfoListType>> => {
        const response = await API.API_Calls.Musand.getMusanedLaborersInformation({ searh: request?.search });

        const laborList: LaborInfoListType[] = response.laborInfoList?.filter(labor => labor.urpayUserFlag) ?? [];
        setAllLaborers(laborList);

        return {
            data: laborList as any, // Return flat array, groupingFunction will handle sectioning
            pagination: request?.pagination
        }
    }, [setAllLaborers]);

    const toggleLaborSelection = useCallback((item: LaborInfoListType) => {
        setSelectedLaborIds(prev => {
            const newSet = new Set(prev);
            const key = item.laborID;
            if (newSet.has(key)) {
                newSet.delete(key);
            } else {
                newSet.add(key);
            }
            return newSet;
        });
    }, [setSelectedLaborIds]);

    const toggleSelectAll = useCallback(() => {
        setSelectedLaborIds(prev => {
            if (prev.size === allLaborers.length) {
                return new Set(); // Deselect all
            } else {
                return new Set(allLaborers?.map(l => l.laborID)); // Select all
            }
        });
    }, [allLaborers, setSelectedLaborIds]);

    const isAllSelected = useMemo(() => {
        return allLaborers.length > 0 && selectedLaborIds.size === allLaborers.length;
    }, [selectedLaborIds, allLaborers]);

    const totalAmount = useMemo(() => {
        return allLaborers.reduce((acc, item) => {
            if (selectedLaborIds.has(item.laborID)) {
                return acc + (item.payrollAmt || 0);
            }
            return acc;
        }, 0);
    }, [selectedLaborIds, allLaborers]);

    const isSelected = useCallback((laborId: string) => {
        return selectedLaborIds.has(laborId);
    }, [selectedLaborIds]);

    const onPayPress = useCallback(() => {
        const selectedLaborers = allLaborers.filter(laborer =>
            selectedLaborIds.has(laborer.laborID)
        );

        if (selectedLaborers.length === 1) {
            const employeeDetails = selectedLaborers[0];
            navigation.navigate(PRV_Routes.MUSAND.PAY_EMPLOYEE_SALARY, { details: employeeDetails });
        } else {
            navigation.navigate(PRV_Routes.MUSAND.BULK_FULL_SALARY, { employees: selectedLaborers, totalAmountToPay: totalAmount });
        }
    }, [navigation, selectedLaborIds, allLaborers]);

    return {
        fetchData,
        groupingFunction,
        allLaborers,
        toggleLaborSelection,
        toggleSelectAll,
        isAllSelected,
        totalAmount,
        isSelected,
        selectedLaborIds,
        onPayPress,
        version: '1'
    };
}

export default useController;