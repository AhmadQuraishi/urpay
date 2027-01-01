import API from 'src/api';
import { SectionListRequest, SectionListResponse } from 'src/v2/components/organisms/screenSectionList';
import { LaborInfoListType } from '../../apis/types';
import { useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/core';
import { Navigation } from '../../types';

const useController = () => {
    const navigation = useNavigation<Navigation>();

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

        const laborList: LaborInfoListType[] = response.laborInfoList?.filter(labor => labor.urpayUserFlag);;

        return {
            data: laborList as any, // Return flat array, groupingFunction will handle sectioning
            pagination: request?.pagination
        }
    }, []);

    return {
        navigation,
        fetchData,
        groupingFunction,
        version: '1'
    };
}

export default useController;