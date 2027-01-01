import React, {useEffect, useRef, useCallback, useMemo} from 'react';
import {useRoute, useFocusEffect, RouteProp} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import Screen from 'src/v2/components/templates/screens/screen';
import {useController} from './useController';
import GalleryActionSheet from '../../components/GalleryActionSheet';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import Loader from 'src/v2/components/atoms/loader';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ChoiceBar from 'src/v2/components/organisms/choiceBar';
import QRCodeViewShot from './components/qRCodeViewShot';
import ReceiveQRCode from './components/receiveQRCode';
import ScanQRCode from './components/scanQRCode';

type QRCodeRouteParams = {
  screen?: string;
  qrcode?: string;
};

type QRCodeRouteProp = RouteProp<Record<string, QRCodeRouteParams>, string>;

const QRCodeScreen: React.FC = () => {
  const {
    handleQRScan,
    loading,
    actionType,
    setActionType,
    enableQRScanning,
    notAllowed,
    extractQRCodeData,
    resetQRScanning,
    warning,
    qrCodeComp,
    didShareQRCode,
    setShareType,
    generateQRFormatedData,
    onCaptureImage,
    firstNameAndLastNameBasedOnLang,
    userVirtualIBAN,
    requestCameraPermission,
  } = useController();
  const viewStyle = useStyle(styles);
  const route = useRoute<QRCodeRouteProp>();
  const dispatch = useDispatch();
  const actionSheetRef = useRef<BottomSheetRef>(null);

  // Hide tabs when screen is focused
  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, [dispatch]);

  // Re-enable QR scanning when screen is focused
  useFocusEffect(
    useCallback(() => {
      resetQRScanning();
    }, [resetQRScanning])
  );

  useEffect(() => {
    if (route?.params?.screen) {
      handleQRScan(extractQRCodeData(route.params.screen), actionType);
    }
  }, [route?.params?.screen, extractQRCodeData, actionType, handleQRScan]);

  const handleScan = async (data: string) => {
    await handleQRScan(extractQRCodeData(data), actionType);
  };

  const uploadQRCodeImageFromLocal = () => {
    actionSheetRef.current?.open();
  };

  const handlePickerImageData = (imgData: string) => {
    if (imgData) {
      handleQRScan(extractQRCodeData(imgData), actionType);
    }
  };

  const headerProps: IScreenHeaderProps = {
    closeIndicator: 'POP',
    type: actionType === 'receive' ? 'default' : 'action',
  };

  const handleConfirm = useCallback(
    (payload) => {
      setActionType(payload.tab);
    },
    [setActionType]
  );

  const segmentControlOptions = useMemo(
    () => [
      {label: {key: 'Receive.Tab'}, payload: {tab: 'receive' as const}},
      {label: {key: 'Pay.Tab'}, payload: {tab: 'pay' as const}},
    ],

    []
  );

  const selectedSegmentIndex = actionType === 'receive' ? 0 : 1;

  if (route?.params?.qrcode) {
    return <Loader />;
  }

  return (
    <>
      {qrCodeComp && didShareQRCode && (
        <QRCodeViewShot
          onCaptureImage={onCaptureImage}
          qrData={generateQRFormatedData(qrCodeComp?.qr)}
          userName={firstNameAndLastNameBasedOnLang}
        />
      )}
      <Screen
        headerProps={headerProps}
        style={{
          backgroundColor:
            actionType === 'receive'
              ? viewStyle.background_default
              : viewStyle.background_dark,
        }}
        footerProps={{
          horizontal: true,
          style: [
            viewStyle.footer,
            {
              backgroundColor:
                actionType === 'receive'
                  ? viewStyle.background_default
                  : viewStyle.background_dark,
            },
          ],
          children: (
            <ChoiceBar
              chipsList={segmentControlOptions}
              variant="segment"
              initialIndex={selectedSegmentIndex}
              onPress={handleConfirm}
            />
          ),
        }}>
        {actionType === 'receive' ? (
          qrCodeComp?.qr && (
            <ReceiveQRCode
              qrData={generateQRFormatedData(qrCodeComp.qr)}
              onShare={() => setShareType('Share')}
              onSave={() => setShareType('Save')}
              userName={firstNameAndLastNameBasedOnLang}
              userVirtualIBAN={userVirtualIBAN || ''}
            />
          )
        ) : (
          <>
            <ScanQRCode
              onScan={handleScan}
              onUpload={uploadQRCodeImageFromLocal}
              enableScanning={enableQRScanning}
              loading={loading}
              disabled={loading || notAllowed}
              warning={warning}
              onEnableCamera={requestCameraPermission}
            />

            <GalleryActionSheet
              modalRef={actionSheetRef}
              onGetImageData={handlePickerImageData}
            />
          </>
        )}
      </Screen>
    </>
  );
};

export default React.memo(QRCodeScreen);
