import useController from './controller';
import { forwardRef, useCallback, useImperativeHandle } from 'react';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import { PrivateRoutes } from 'src/routes/RoutesList';
import { useNavigation } from '@react-navigation/core';

export const VisitorIdExpireModal = forwardRef(
  (props: { onDismiss: () => void }, ref) => {
    const { loadData, canShow, show, hide, isOpen } = useController();

    const navigation = useNavigation<any>();

    const handleClose = useCallback(() => {
      hide();
      props.onDismiss();
    }, [hide, props.onDismiss]);

    const handleUpdate = useCallback(() => {
      hide();
      navigation.navigate(PrivateRoutes.DASHBOARD.UPDATE_EXPIRED_ID_KYC);
    }, [hide, navigation]);

    useImperativeHandle(ref, () => ({
      loadData,
      canShow,
      show,
    }));

    return (
      <InfoModal
        sheetSize="S"
        icon={{ name: 'infoCircle#Revamp' }}
        onClose={handleClose}
        titleLabel={{ key: 'Login&Reg.UpdateID.Title' }}
        messageLabel={{ key: 'Login&Reg.UpdateID.Description' }}
        primaryButton={{
          label: { key: 'Update.Button' },
          action: handleUpdate,
          type: 'primary_default',
        }}
        secondaryButton={{
          label: { key: 'Cancel.Button' },
          action: hide,
          type: 'secondary_default',
        }}
        isOpen={isOpen}
      />
    );
  }
);
