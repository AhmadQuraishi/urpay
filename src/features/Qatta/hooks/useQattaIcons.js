import getTestId from 'urpay/utils/getTestId';
import { useCallback, useEffect, useState } from 'react';

import { Util } from 'urpay/utils';

type ReturnType = {
  qattaIcons: { groups: {}, individual: {} },
  qattaIconsLoading: boolean,
};

export const useQattaIcons = (): ReturnType => {
  const [data, setData] = useState({ groups: {}, individual: {} });
  const [loading, setLoading] = useState(false);

  const iconData = useCallback(async () => {
    try {
      const response = JSON.parse(
        Util.Functions.getRemoteValue(
          Util.Constants.REMOTE_CONFIG_FIREBASE_KEYS.QATAICONS
        )
      );
      setData(response?.qataIcons);
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    if (
      Object.keys(data.groups)?.length === 0 ||
      Object.keys(data.individual)?.length === 0
    ) {
      iconData().then();
    }
  }, [
    iconData,
    Object.keys(data.groups)?.length,
    Object.keys(data.individual)?.length,
  ]);

  return {
    qattaIcons: data,
    qattaIconsLoading: loading,
  };
};
