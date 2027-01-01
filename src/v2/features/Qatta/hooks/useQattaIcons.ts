import { useCallback, useEffect, useState } from 'react';
import { Util } from 'urpay/utils';

type QattaIconsData = {
    groups: Record<string, string>;
    individual: Record<string, string>;
};

type UseQattaIconsReturn = {
    qattaIcons: QattaIconsData;
    qattaIconsLoading: boolean;
};

export const useQattaIcons = (): UseQattaIconsReturn => {
    const [data, setData] = useState<QattaIconsData>({ groups: {}, individual: {} });
    const [loading, setLoading] = useState(false);

    const fetchIconData = useCallback(async () => {
        try {
            setLoading(true);
            const response = JSON.parse(
                Util.Functions.getRemoteValue(
                    Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.QATAICONS,
                ),
            );
            setData(response?.qataIcons || { groups: {}, individual: {} });
        } catch (e) {
            console.error('Failed to fetch Qatta icons:', e);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (
            Object.keys(data.groups).length === 0 ||
            Object.keys(data.individual).length === 0
        ) {
            fetchIconData();
        }
    }, [fetchIconData, data.groups, data.individual]);

    return {
        qattaIcons: data,
        qattaIconsLoading: loading,
    };
};

export default useQattaIcons;
