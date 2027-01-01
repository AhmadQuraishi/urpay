// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {StyleSheet, View, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import Clipboard from '@react-native-clipboard/clipboard';
import {useDispatch} from 'react-redux';
import {AppHeader} from '../../../../components/AppHeaderV2';
import Text from '../../../../components/TextV2';
import Tags from '../../../../components/TagsV2';
import {ListItemCard} from '../../../../components/ListItemCard';

import InputField from '../../../../components/InputFieldsV2/textInput';
import {SetToast} from 'urpay/redux/redux.actions';
import {ActivityIndicator} from '../../../../components/ActivityIndicator';

import API from '../../../../api';
import IconsV2 from '../../../../components/IconsV2';
import {TicketActionModal} from './TicketActionModal';
import {PrivateRoutes as PRV} from '../../../../routes/RoutesList';
import {useFocusEffect} from '@react-navigation/core';
import {
  dateFormatter,
  timeFormatter,
  displayCategory,
  getReopenReason,
} from '../../utils/functions';
import {Util} from 'urpay/utils';
import {Loader} from '../../../../components/Loader/Loader.tsx';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    cardContainer: {
      borderRadius: 16,
      backgroundColor: AppStylesV2.background_light,
      marginHorizontal: 16,
      marginTop: 18,
      marginBottom: 18,
      paddingBottom: 18,
    },
    ticketContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginHorizontal: 16,
      marginVertical: 16,
    },
    ticketDetails: {
      justifyContent: 'space-between',
      flex: 3,
      //marginRight: 5,
    },

    viewDetailsBtn: {
      flexDirection: 'row-reverse',
    },
    warningBg: {
      width: 120,
      height: 120,
      borderRadius: 60,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: AppStylesV2.content_heading,
    },
    profileContainer: {
      // flexDirection: 'row',
      // justifyContent: 'space-between',
      backgroundColor: AppStylesV2.background_negative,
      width: '100%',
      flex: 1,
      // paddingHorizontal: 16,
      // paddingVertical: 16,
      // marginBottom: 24,
    },
    subContainer: {
      borderRadius: 16,
      backgroundColor: AppStylesV2.background_light,
      marginHorizontal: 16,
      marginTop: 18,
      paddingVertical: 18,
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      //alignItems: 'flex-start',
    },
  });

const TicketDetails = (props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {params} = props.route;

  const {t} = useTranslation();
  const dispatch = useDispatch();

  const [caseList, setCaseList] = React.useState([]);
  const [reopenReason, setReopenReason] = React.useState(null);
  const [submitting, setSubmitting] = React.useState(true);
  const [loading, setLoading] = React.useState(false);

  const userActionModalRef = React.useRef();

  useFocusEffect(
    React.useCallback(() => {
      getCaseList();
    }, [])
  );

  // React.useEffect(() => {
  //   c;
  // }, []);
  const getCaseList = async () => {
    setSubmitting(true);
    try {
      const response = await API.API_Calls.HelpAndSupport.getTicketDetails(
        params?.caseNumber
      );
      if (response.withError === true) {
        setSubmitting(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setSubmitting(false);
        const convertedData = response?.body?.body?.caseRecords.map(
          (record) => {
            const obj = {};
            record.forEach((item) => {
              obj[item.key] = item.value;
            });
            return obj;
          }
        );
        setCaseList(convertedData);
        setReopenReason(
          getReopenReason(convertedData[0]?.LatestReopenReason, t)
        );
      }
    } catch (e) {
      if (e?.errorCode === 'E219030') {
        setSubmitting(false);
        setCaseList([]);
      }
      return Promise.reject(e);
    }
  };

  let dateText;
  if (
    (caseList[0]?.Status === 'Created') |
    (caseList[0]?.Status === 'Processing')
  ) {
    dateText = t('Help.MyTickets.Label');
  } else {
    dateText = t('Help.MyTickets.Label2');
  }

  const copytickedId = () => {
    Clipboard.setString(caseList[0]?.Ticket);
    dispatch(SetToast(t('Help.MyTicket.SuccessMsg'), 'success'));
  };

  const displayStatus = () => {
    let textColor;
    let bgColor;
    let statusTxt;
    const status = caseList[0]?.Status;
    if (status === 'Created') {
      textColor = AppStylesV2.primary;
      bgColor = AppStylesV2.new_background_color_16;
      statusTxt = t('Created.Status');
    } else if (status === 'Processing') {
      textColor = AppStylesV2.content_positive;
      bgColor = AppStylesV2.new_color_27;
      statusTxt = t('Processing.Status');
    } else if (status === 'Cancelled') {
      textColor = AppStylesV2.content_negative;
      bgColor = AppStylesV2.new_background_color_17;
      statusTxt = t('Canceled.Status');
    } else {
      textColor = AppStylesV2.content_paragraph;
      bgColor = AppStylesV2.new_background_color_18;
      statusTxt = t('Resolved.Status');
    }
    return (
      <Tags
        {...getTestId('Tags.4813b811-021d-413a-adef-2f305ea5467d')}
        text={statusTxt}
        textColor={textColor}
        bgColor={bgColor}
        textSize={12}
      />
    );
  };

  const checkLimit = async () => {
    let canUserCreateTicket = false;
    try {
      await Util.Functions.fetchRemoteConfig();
      const maxTicketsLimit = Util.RemoteConfig.getMaxOpenedTicket();
      const response = await API.API_Calls.HelpAndSupport.getTicketList({
        statusCategory: 'Opened',
        offset: 0,
        limit: maxTicketsLimit,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      canUserCreateTicket = response?.body?.count < maxTicketsLimit;
    } catch (err) {
      if (err.errorCode === 'E219030') {
        canUserCreateTicket = true;
        return;
      }
      canUserCreateTicket = false;
    } finally {
      if (canUserCreateTicket) {
        userActionModalRef.current?.open();
      } else {
        dispatch(SetToast(t('Help.OpenLimiit.ErrorMsg'), 'danger'));
      }
    }
  };

  const openUserActionModel = async (status: string) => {
    if (status === 'Resolved') {
      setLoading(true);
      await checkLimit();
      setLoading(false);
    } else {
      userActionModalRef.current?.open();
    }
  };

  const userActions = () => {
    if (caseList[0]?.Status === 'Created') {
      return (
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.85f04d27-09c2-44a4-9ab1-3cb3f29e9a19'
          )}
          onPress={async () => await openUserActionModel(caseList[0]?.Status)}>
          <View
            {...getTestId('View.5cb33dba-1f99-4188-a9e9-cc4ceb3b3b42')}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              width: 60,
              height: 60,
              borderRadius: 30,
              //borderWidth: 1,
              //borderStyle: 'solid',
              backgroundColor: AppStylesV2.background_light,
              //marginHorizontal: 24,
            }}>
            <IconsV2
              {...getTestId('IconsV2.1d6cab30-b511-4b90-87a5-762e98fa4871')}
              name="Close"
              width={18}
              height={18}
            />
          </View>
        </TouchableOpacity>
      );
    } else if (
      caseList[0]?.Status === 'Resolved' &&
      caseList[0]?.CaseType === 'Complaint'
    ) {
      return (
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.29ef1a0f-dda1-472d-bfcb-f5d2b23d8674'
          )}
          onPress={async () => await openUserActionModel(caseList[0]?.Status)}>
          <View
            {...getTestId('View.42f5a110-3533-4261-b463-c89864927f2a')}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              width: 60,
              height: 60,
              borderRadius: 30,
              //borderWidth: 1,
              //borderStyle: 'solid',
              backgroundColor: AppStylesV2.background_light,
              //marginHorizontal: 24,
            }}>
            <IconsV2
              {...getTestId('IconsV2.476b128b-23ec-4712-aefe-f584bd067c9b')}
              name="Repeat"
              width={24}
              height={24}
            />
          </View>
        </TouchableOpacity>
      );
    } else {
      return null;
    }
  };

  const userTicketAction = () => {
    userActionModalRef.current?.close();
    if (caseList[0]?.Status === 'Created') {
      cancelTicket();
    } else if (caseList[0]?.Status === 'Resolved') {
      props.navigation.navigate(PRV.HELP_AND_SUPPORT.REOPEN_TICKET, {
        ticket: caseList[0]?.Ticket,
      });
    }
  };
  const cancelTicket = async () => {
    setSubmitting(true);
    try {
      const response = await API.API_Calls.HelpAndSupport.cancelTicket(
        params?.caseNumber
      );
      if (response.withError === true) {
        setSubmitting(false);
        dispatch(
          SetToast(
            API.getErrorMessage(response?.header?.status?.description),
            'danger'
          )
        );
      } else {
        setSubmitting(false);
        getCaseList();
      }
    } catch (e) {
      setSubmitting(false);
      if (e?.errorCode === 'E219030') {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      return Promise.reject(e);
    }
  };

  // const displayCategory = () => {
  //   if (caseList[0]?.ServiceCategory === INTERNATIONAL_TRANSFER) {
  //     return t('Help.InternationalTransfer');
  //   } else if (caseList[0]?.ServiceCategory === LOCAL_TRANSFER) {
  //     return t('Help.LocalTransfer');
  //   } else if (caseList[0]?.ServiceCategory === WALLET_MANAGEMENT) {
  //     return t('Help.WalletManagment');
  //   } else {
  //     return t('Help.Cards');
  //   }
  // };

  // const reopenReason = () => {
  //   if (caseList[0]?.LatestReopenReason === ACCOUNT_NOT_ACTIVE) {
  //     return t('Help.ReopenDetails.Option1');
  //   } else if (caseList[0]?.LatestReopenReason === AMOUNT_NOT_REFUNDED) {
  //     return t('Help.ReopenDetails.Option2');
  //   } else if (caseList[0]?.LatestReopenReason === AMOUNT_NOT_RECEIVED) {
  //     return t('Help.ReopenDetails.Option3');
  //   } else {
  //     return t('Help.ReopenDetails.Option4');
  //   }
  // };
  const renderContent = () => {
    if (submitting) {
      return (
        <View
          {...getTestId('View.078b1d1c-7ee3-4d43-b064-6c69fcddcbf5')}
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
          }}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.10fd27da-00f5-481d-a7fc-629961d66e86'
            )}
          />
        </View>
      );
    } else {
      return (
        <View {...getTestId('View.f92ec087-3536-4422-a62b-8b15526ba59f')}>
          <View
            {...getTestId('View.d0756c9e-5e04-406a-ab14-c78c0086e44c')}
            style={styles.cardContainer}>
            <View
              {...getTestId('View.1df7d7c3-eafa-45fc-8e16-dd044851cd81')}
              style={styles.ticketContainer}>
              <View
                {...getTestId('View.40b9dbb1-d856-4dfd-b9fc-b2357cfa1b16')}
                style={styles.ticketDetails}>
                <Text
                  {...getTestId('Text.2b8e7137-d186-4c8b-befe-27fb9c277221')}
                  // style={{width: 200}}
                  size="16"
                  numberOfLines={2}
                  weight={'regular'}
                  color={AppStylesV2.content_heading}>
                  {displayCategory(caseList[0]?.ServiceCategory, t)}
                </Text>
                <Text
                  {...getTestId('Text.2f62e97d-a9cc-42ef-af9a-666278efdc66')}
                  style={{marginTop: 5}}
                  size="16"
                  numberOfLines={2}
                  weight={'regular'}
                  color={AppStylesV2.content_heading}>
                  {t(caseList[0]?.ClassificationCode)}
                </Text>
                {caseList[0]?.Date && caseList[0]?.Date !== null ? (
                  <Text
                    {...getTestId('Text.78a05c51-01d1-416c-9c27-dccfbc18e9a3')}
                    size="12"
                    style={{marginTop: 5}}
                    weight={'regular'}
                    color={AppStylesV2.content_paragraph}>
                    {dateText +
                      ' ' +
                      timeFormatter(caseList[0]?.Date) +
                      ' ' +
                      dateFormatter(caseList[0]?.Date)}
                  </Text>
                ) : null}
              </View>
              <View
                {...getTestId('View.f702668d-7bd9-4783-be65-0c1564ccb3dc')}
                style={{flex: 1}}>
                {displayStatus()}
              </View>
            </View>

            {caseList[0]?.ClassificationCode &&
            caseList[0]?.ClassificationCode === 'NCC0024' ? (
              <ListItemCard
                {...getTestId(
                  'ListItemCard.001d4083-790c-456c-b181-491c37328af6'
                )}
                icon={{
                  type: 'text',
                  name: caseList[0]?.BenificiaryName,
                  bgColor: AppStylesV2.primary,
                  size: 32,
                  color: AppStylesV2.content_inverted,
                }}
                secondaryIcon={{
                  name: 'AvatarLogo',
                  type: 'icon',
                  borderColor: AppStylesV2.border_default,
                  color: AppStylesV2.content_inverted,
                }}
                mainText={caseList[0]?.BenificiaryName}
                style={{
                  paddingVertical: 17,
                  marginHorizontal: 16,
                }}
              />
            ) : null}

            {caseList[0]?.TransactionReference &&
            caseList[0]?.TransactionReference !== null ? (
              <View
                {...getTestId('View.bcf1752f-6ee1-4a4e-8e48-7f68dfc74575')}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: 16,
                  paddingHorizontal: 16,
                }}>
                <Text
                  {...getTestId('Text.a738f335-65c9-4c79-8add-1ad1b387768b')}
                  size="12"
                  //style={styles.label}
                  weight={'regular'}
                  color={AppStylesV2.content_paragraph}>
                  {t('Help.TicketDetails.Label2')}
                </Text>

                <Text
                  {...getTestId('Text.713cd098-f5d8-4d98-8f0e-26661898f929')}
                  size="12"
                  weight={'regular'}
                  color={AppStylesV2.content_heading}>
                  {caseList[0]?.TransactionReference}
                </Text>
              </View>
            ) : null}
          </View>
          <View
            {...getTestId('View.80d32990-643f-49b5-b1ae-9ca1d635b4ec')}
            style={styles.subContainer}>
            <View {...getTestId('View.9461cf8d-4eea-454c-b4ff-49afba6a3dac')}>
              <Text
                {...getTestId('Text.e7518736-8432-4f41-b24f-f9de2a51578b')}
                size="12"
                //style={styles.label}
                weight={'regular'}
                color={AppStylesV2.content_paragraph}>
                {t('Help.TicketDetails.Label3')}
              </Text>

              <Text
                {...getTestId('Text.7edb7eff-4c5d-4678-9947-87e6adbf8726')}
                size="12"
                //style={styles.label}
                weight={'regular'}
                color={AppStylesV2.primary}>
                {caseList[0]?.Ticket}
              </Text>
            </View>
            <TouchableOpacity
              {...getTestId(
                'TouchableOpacity.244d0612-1c42-43d0-97e9-9e40c6cbc883'
              )}
              onPress={copytickedId}>
              <Tags
                {...getTestId('Tags.ca27197f-9679-4c5d-b99e-cd88df4d02f8')}
                icon="Clip"
                iconSize={16}
                text={t('Copy.Button')}
                textColor={AppStylesV2.content_action}
                bgColor={AppStylesV2.button_secondary}
                textSize={12}
              />
            </TouchableOpacity>
          </View>

          {caseList[0]?.Description ? (
            <View
              {...getTestId('View.2544815c-5c09-440b-8000-b3f5d2c449d1')}
              style={{
                marginVertical: 16,
                marginHorizontal: 16,
              }}>
              <InputField
                {...getTestId(
                  'InputField.05003371-1693-4cc4-8c61-d2423356631b'
                )}
                style={{
                  marginTop: 12,
                  backgroundColor: AppStylesV2.background_light,
                  height: 100,
                }}
                disabled={true}
                multiline={true}
                label={t('Help.Note.Section')}
                value={caseList[0]?.Description}
                labelAsPlaceHolder={false}
                childStyle={{marginTop: 2}}></InputField>
            </View>
          ) : null}
          {caseList[0]?.LatestReopenReason &&
          caseList[0]?.LatestReopenReason !== null ? (
            <View
              {...getTestId('View.e5ad21b6-7d86-43f2-bbce-f4902f1e53a5')}
              style={{
                marginVertical: 16,
                marginHorizontal: 16,
              }}>
              <InputField
                {...getTestId(
                  'InputField.c1f6a147-17f0-473d-81d2-b00ab909bde0'
                )}
                style={{
                  marginTop: 12,
                  backgroundColor: AppStylesV2.background_light,
                }}
                disabled={true}
                multiline={true}
                label={t('Help.ReopenDetails.Label')}
                value={reopenReason}
                labelAsPlaceHolder={false}
                childStyle={{marginTop: 2}}></InputField>
            </View>
          ) : null}

          <View
            {...getTestId('View.217e13cb-ec05-4aa6-953e-5691e0b29baf')}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 16,
            }}>
            {userActions()}
          </View>
          <TicketActionModal
            {...getTestId(
              'TicketActionModal.c00d15b7-a069-47f7-a6d9-3be8ac759669'
            )}
            ref={userActionModalRef}
            ticketStatus={caseList[0]?.Status}
            action={userTicketAction}
          />
        </View>
      );
    }
  };

  return (
    <View
      {...getTestId('View.f5b55fc1-6615-4bd7-b340-2b3b0bb0c663')}
      style={styles.container}>
      <AppHeader
        statusBarStyle={'dark-content'}
        headerText={t('Help.TicketDetails.Header')}
        headercolor={AppStylesV2.content_heading}
        rightIcon={[
          {
            icon: 'Cancel',
            size: 12,
            action: () => props.navigation.goBack(),
          },
        ]}
      />
      {renderContent()}
      <Loader visible={loading} />
    </View>
  );
};

export default TicketDetails;
