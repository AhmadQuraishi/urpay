import React, {useCallback, useMemo, useState} from 'react';
import {TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';

import PageContainer from 'src/components/PageContainer';
import {AppHeader} from 'src/components/AppHeaderV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {styles} from './styles';
import {PageSpace} from 'urpay/components';
import {Loader} from 'src/components/Loader';
import Card from 'src/components/CardV2';
import Text from 'src/components/TextV2/TextV2';
import IconsV2 from 'src/components/IconsV2';
import {PageDivider} from 'src/components/PageDivider';
import {
  CancelTicket,
  IconBtnWithLabel,
  TicketStatus,
  TransactionItem,
  URPayCard,
  ReopenTicket,
} from '../../components';

import {dateFormatter, displayCategory} from '../../utils';
import {HelpAndSupportMapping} from '../../api/helpCenterAndSupport.mapping';
import {TICKET_CLASSIFICATION_CODES, TICKET_STATUS} from '../../constants';

import HiveComponent from 'src/features/Hive/components/HiveComponent';
import {Util} from 'urpay/utils';
import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import {useController} from './useController';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import moment from 'moment';

export const TicketDetails = ({navigation}) => {
  const _styles = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {goBack} = useNavigation();
  const {t} = useTranslation();

  const [hiveTrigger, setHiveTrigger] = useState(false);
  const userID = useSelector(getUserConsumerId);

  const mapping = useMemo(() => new HelpAndSupportMapping(() => null), []);

  const {
    closeCancelModal,
    openCancelModal,
    handleCancelTicket,
    reopenModalRef,
    cancelModalRef,
    openReopenModal,
    closeReopenModal,
    handleReopenTicket,
    handleCopyTicketNumber,
    handleCopyTransactionNumber,
    ticketDetails,
    loading,
    isCanceling,
    handleViewData,
  } = useController();

  const {
    Ticket: ticketId,
    Date: date,
    Status: status,
    ServiceCategory: serviceCategory,
    TransactionReference: transactionReference,
    BenificiaryName: benificiaryName,
    Description: description,
    ClassificationCode: classificationCode,
    TransactionAmount,
  } = ticketDetails || {};

  const realTransactionData = useMemo(() => {
    if (!ticketDetails || !transactionReference) return null;

    return {
      transactionReferenceId: transactionReference,
      transactionRequestType: benificiaryName || 'N/A',
      amount: {
        value: TransactionAmount || 0,
        valueWithVatAndFee: TransactionAmount || 0,
        currency: 'SAR',
        valueWithVatAndFeeCurrency: 'SAR',
      },
      originalAmount: {
        value: TransactionAmount || 0,
        currency: 'SAR',
      },
      transactionType: 'DEBIT',
      transactionDateAndTime: date || new Date().toISOString(),
      counterpartPartyNameAr: benificiaryName || 'N/A',
      counterpartPartyNameEn: benificiaryName || 'N/A',
      status: 'Executed',
      feeAmount: {value: 0, currency: 'SAR'},
      vatAmount: {value: 0, currency: 'SAR'},
    };
  }, [
    ticketDetails,
    transactionReference,
    TransactionAmount,
    benificiaryName,
    date,
  ]);

  const realCardData = useMemo(
    () => mapping.mapTicketToCardData(ticketDetails),
    [mapping, ticketDetails]
  );

  const onHiveLikePress = useCallback(() => {
    setHiveTrigger(true);
  }, []);

  if (!ticketDetails) {
    return (
      <PageContainer
        style={_styles.container}
        withScroll
        bgColor={AppStylesV2.background_default}>
        <AppHeader
          headerText={t('Help&Sup.Dets.Header')}
          leftIcon={{icon: 'ArrowLeft', action: goBack}}
          rightIcon={[{icon: 'cancel', action: navigation.popToTop}]}
        />
        <Loader visible={loading} />
      </PageContainer>
    );
  }

  return (
    <PageContainer
      style={_styles.container}
      withScroll
      withBottomPadding
      bgColor={AppStylesV2.background_default}>
      <AppHeader
        headerText={t('Help.TicketDetails.Header')}
        leftIcon={{icon: 'ArrowLeft', action: goBack}}
        rightIcon={[{icon: 'cancel', action: navigation.popToTop}]}
      />

      <Loader visible={loading} />

      <View style={_styles.content}>
        <PageSpace size={24} />

        {/* Ticket Card */}
        <Card>
          <View style={_styles.cardHeader}>
            <View style={{width: '70%'}}>
              <Text size="16" weight="bold">
                {displayCategory(serviceCategory)}
              </Text>
              <PageSpace size={5} />
              <Text size="14">{t(classificationCode)}</Text>
            </View>
            <TicketStatus status={status} />
          </View>

          <PageSpace size={10} />

          <View style={_styles.cardContent}>
            <Text size="12">{t('Help.TicketDetails.Label3')}</Text>
            <TouchableOpacity
              style={_styles.row}
              onPress={() => handleCopyTicketNumber(ticketId)}>
              <IconsV2 name="copy" size={14} />
              <Text size="14">{ticketId}</Text>
            </TouchableOpacity>
            <Text size="12">{dateFormatter(date)}</Text>
          </View>

          {realTransactionData && (
            <>
              <PageDivider />
              <TransactionItem item={realTransactionData} />
            </>
          )}

          {realCardData && (
            <>
              <PageDivider />
              <URPayCard item={realCardData} />
            </>
          )}
        </Card>

        <PageSpace size={24} />

        {/* Actions */}
        {(status === TICKET_STATUS.Created ||
          status === TICKET_STATUS.Processing) && (
          <IconBtnWithLabel
            label={t('general.cancel')}
            onPress={openCancelModal}
          />
        )}

        {status === TICKET_STATUS.Resolved && (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-around',
              alignSelf: 'center',
              width: getScreenWidth(60),
            }}>
            <IconBtnWithLabel
              label={t('RateService.Button')}
              iconName="blueLike"
              onPress={onHiveLikePress}
            />
            <IconBtnWithLabel
              label={t('ReopenTicket.Button')}
              iconName="refresh"
              onPress={openReopenModal}
            />
          </View>
        )}
      </View>

      {/* Modals */}
      <CancelTicket
        ref={cancelModalRef}
        onBackdropPress={closeCancelModal}
        onClose={closeCancelModal}
        onCancel={handleCancelTicket}
        isCanceling={isCanceling}
      />

      <ReopenTicket
        ref={reopenModalRef}
        onClose={closeReopenModal}
        onReopen={handleReopenTicket}
      />

      <HiveComponent
        interactionID={ticketDetails?.Ticket}
        hiveTrigger={hiveTrigger}
        setHiveTrigger={setHiveTrigger}
        dispositionCodes={[Util.Constants.HIVE_SURVEY_CODES.Urpay_CSAT_001]}
        text={{
          title: 'Help&Supp.Rated.Title',
          description: 'Help&Supp.Rated.Description',
        }}
      />
    </PageContainer>
  );
};
export default React.memo(TicketDetails);
