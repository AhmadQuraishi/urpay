import { useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/core';

import type { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

const useController = () => {
  const navigation = useNavigation<any>();

  const openPersonalInfo = useCallback(() => {
    navigation.navigate(PrivateRoutes.PROFILE.DATA.PERSONAL_INFO);
  }, [navigation]);

  const openUpdatePersonalInfo = useCallback(() => {
    navigation.navigate(PrivateRoutes.PROFILE.DATA.UPDATE_INFO);
  }, [navigation]);

  const openDataDeletionRequest = useCallback(() => {
    navigation.navigate(PrivateRoutes.PROFILE.DATA.DELETION_REQUEST);
  }, [navigation]);

  const options = useMemo<ICellViewProps[]>(
    () => [
      {
        id: 'access',
        title: { key: 'neopProfile.DataM.Label1' },
        subtitle: { key: 'neopProfile.DataM.Description2' },
        avatar: { iconName: 'documentDownloadII' },
        onPress: openPersonalInfo,
      },
      {
        id: 'update',
        title: { key: 'neopProfile.DataM.Label2' },
        subtitle: { key: 'neopProfile.DataM.Description3' },
        avatar: { iconName: 'billsIssue#revamp' },
        onPress: openUpdatePersonalInfo,
      },
      {
        id: 'delete',
        title: { key: 'neopProfile.DataM.Label3' },
        subtitle: { key: 'neopProfile.DataM.Description4' },
        avatar: { iconName: 'documnetCancel#revamp' },
        onPress: openDataDeletionRequest,
      },
    ],
    [openPersonalInfo, openUpdatePersonalInfo, openDataDeletionRequest]
  );

  return { options };
};

export default useController;
