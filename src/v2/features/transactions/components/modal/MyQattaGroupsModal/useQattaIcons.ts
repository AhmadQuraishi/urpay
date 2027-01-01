
import {useCallback, useEffect, useState} from 'react';
import {Util} from 'urpay/utils';

type ReturnType = {
  qattaIcons: {groups: {}, individual: {}},
  qattaIconsLoading: boolean,
};

export const useQattaIcons = (): ReturnType => {
  const [data, setData] = useState({groups: {}, individual: {}});
  const [loading, setLoading] = useState(false);

  const groupCount = Object.keys(data.groups)?.length ?? 0;
  const individualCount = Object.keys(data.individual)?.length ?? 0;

  const iconData = useCallback(async () => {
    try {
      const response = JSON.parse(
        Util.Functions.getRemoteValue(
          Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.QATAICONS
        )
      );
      return response?.qataIcons;
    } catch (e) {
      console.error(e);
      return null;
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (groupCount === 0 || individualCount === 0) {
      iconData().then((result) => {
        if (!cancelled && result) {
          setData(result);
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, [iconData, groupCount, individualCount]);

  return {
    qattaIcons: data,
    qattaIconsLoading: loading,
  };
};
