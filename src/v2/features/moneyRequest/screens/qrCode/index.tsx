import React, {useMemo, useRef} from 'react';
import {View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import Text from 'src/v2/components/atoms/text';
import QRCode from 'src/v2/components/molecules/qrCode';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import {QRViewShot, QRViewShotRef} from '../../components';
import {useSelector} from 'react-redux';
import {getUserFirstNameAndLastNameBasedOnLang} from 'urpay/redux/redux.selectors';
import useController from './controller';
import styles from './styles';
import {Util} from 'urpay/utils';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';

const QRCodeScreen: React.FC = () => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const firstNameAndLastNameBasedOnLang = useSelector(
    getUserFirstNameAndLastNameBasedOnLang
  );

  const {qrData, qrExpiryDate, requestAmount, handleCancel, handleShare} =
    useController();

  const qrViewShotRef = useRef<QRViewShotRef>(null);

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      headerLabel: {key: 'neopMoneyReq.List.Header'},
      closeIndicator: 'POP',
      tailIcon: {
        name: 'Cancel',
        fill: AppStylesV2.content_action,
        onPress: handleCancel,
      },
    }),
    [handleCancel, AppStylesV2]
  );

  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'Share.Button'},
        onPress: async () => {
          if (qrViewShotRef.current && qrData) {
            try {
              const uri = await qrViewShotRef.current.capture();
              if (uri) {
                handleShare(uri);
              }
            } catch (error) {
              // Handle error silently
            }
          }
        },
        disabled: !qrData,
      },
    }),
    [qrData, handleShare]
  );

  // CardDetails data for Amount and Expiration
  const detailsData = useMemo(() => {
    if (!requestAmount || !qrExpiryDate) return [];

    return [
      {
        id: 'amount',
        title: {key: 'neopMoneyReq.Scan.Label2'},
        subtitle: Util.Functions.MoneyFormat(Number(requestAmount)),
      },
      {
        id: 'expiration',
        title: {key: 'neopMoneyReq.Scan.Label3'},
        subtitle: qrExpiryDate,
      },
    ];
  }, [requestAmount, qrExpiryDate]);

  // Memoize QRViewShot data to prevent unnecessary re-renders
  const qrViewShotData = useMemo(
    () => ({
      qrCode: qrData,
      userName: firstNameAndLastNameBasedOnLang,
      amount: requestAmount
        ? Util.Functions.MoneyFormat(Number(requestAmount))
        : undefined,
      expiryDate: qrExpiryDate,
    }),
    [qrData, firstNameAndLastNameBasedOnLang, requestAmount, qrExpiryDate]
  );

  return (
    <>
      {/* Hidden QRViewShot for sharing */}
      {qrData && (
        <View
          style={{
            position: 'absolute',
            opacity: 0,
            pointerEvents: 'none',
            left: -10000,
          }}>
          <QRViewShot ref={qrViewShotRef} data={qrViewShotData} />
        </View>
      )}

      <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
        <View style={style.qrSection}>
          <Text
            textSize="M"
            label={{key: 'neopMoneyReq.Scan.Title'}}
            color={AppStylesV2.content_heading}
            style={style.title}
          />

          <PageSpace size={14} />

          {qrData && (
            <View style={style.qrContainer}>
              <QRCode
                qrData={qrData}
                pieceSize={4.5}
                logoPositionX={28}
                logoPositionY={23}
                cornerRadius={10}
                innerCornerRadius={4}
                pieceBorderRadius={2}
              />
            </View>
          )}
        </View>

        <PageSpace size={34} />

        {/* CardDetails with Amount and Expiration */}
        {detailsData.length > 0 && (
          <CardDetails
            header={{label: {key: 'neopMoneyReq.Scan.Label1'}}}
            data={detailsData}
            cellType={CellType.KEY_VAL_CELL_VIEW}
            withCard={true}
          />
        )}
      </ScreenWithScroll>
    </>
  );
};

export default React.memo(QRCodeScreen);
