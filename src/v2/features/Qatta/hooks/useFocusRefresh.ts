import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';

/**
 * Hook that triggers a refresh counter when the screen gains focus.
 * Use this to refresh data when navigating back to a screen.
 * 
 * @returns refreshTrigger - Number that changes on each focus event
 * 
 * @example
 * const refreshTrigger = useFocusRefresh();
 * 
 * const fetchData = useCallback(async () => {
 *     // ... fetch logic
 * }, [refreshTrigger]); // Will refetch when screen regains focus
 */
export const useFocusRefresh = (): number => {
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    useFocusEffect(
        useCallback(() => {
            setRefreshTrigger(prev => prev + 1);
        }, [])
    );

    return refreshTrigger;
};

export default useFocusRefresh;
