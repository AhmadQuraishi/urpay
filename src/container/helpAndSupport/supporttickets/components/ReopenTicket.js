import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {
  StyleSheet,
  View,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {AppHeader} from '../../../../components/AppHeaderV2';
import {SetToast} from 'urpay/redux/redux.actions';
import ButtonV2 from '../../../../components/ButtonV2';
import Text from '../../../../components/TextV2';
import {SelectInput} from '../../../../components/InputFieldsV2/SelectInput';
import API from '../../../../api';
import {
  ACCOUNT_NOT_ACTIVE,
  AMOUNT_NOT_REFUNDED,
  AMOUNT_NOT_RECEIVED,
  TECHNICAL_ISSUE,
} from '../../utils/constants';
import {Util} from 'urpay/utils';
import {EntitlementWrapper} from '../../../../components/entitlementWrapper';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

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
    bottom: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    butttonStyle: {
      marginBottom: 5,
      margin: 16,
    },
    butttonStyle1: {
      marginBottom: 30,
      margin: 16,
    },
  });

const ReopenTicket = (props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {params} = props.route;
  //console.tron.log('params', {params});
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [description, setDescription] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  const arr = [
    {
      label: t('Help.ReopenDetails.Option1'),
      value: ACCOUNT_NOT_ACTIVE,
    },
    {
      label: t('Help.ReopenDetails.Option2'),
      value: AMOUNT_NOT_REFUNDED,
    },
    {
      label: t('Help.ReopenDetails.Option3'),
      value: AMOUNT_NOT_RECEIVED,
    },
    {
      label: t('Help.ReopenDetails.Option4'),
      value: TECHNICAL_ISSUE,
    },
  ];

  const reopenTicket = async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.HelpAndSupport.reopenTicket({
        caseNumber: params?.ticket,
        description: description,
      });
      setLoading(false);
      if (response.withError === true) {
        dispatch(
          SetToast(
            API.getErrorMessage(response?.body?.header?.status?.code),
            'danger'
          )
        );
      } else {
        dispatch(SetToast(t('Help.Reopen.SuccessMsg'), 'success'));
        props.navigation.goBack();
      }
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      return Promise.reject(e);
    }
  };
  return (
    <TouchableWithoutFeedback
      {...getTestId(
        'TouchableWithoutFeedback.1b58749f-077f-47ab-ab70-45a71d89ae5c'
      )}
      onPress={() => Keyboard.dismiss()}>
      <View
        {...getTestId('View.fea6fa54-77a9-4d5d-b3e6-1c74142b63e3')}
        style={styles.container}>
        <AppHeader
          statusBarStyle={'dark-content'}
          headerText={t('Help.ReopenDetails.Header')}
          headercolor={AppStylesV2.content_heading}
          rightIcon={[
            {
              icon: 'Cancel',
              size: 12,
              action: () => props.navigation.goBack(),
            },
          ]}
        />
        <View
          {...getTestId('View.654fd28d-e3f7-4f5b-8d45-770b586e360b')}
          style={{marginTop: 16, paddingHorizontal: 16}}>
          <Text
            {...getTestId('Text.b1664376-5b54-4abd-82ae-e6eac9c0cd5e')}
            size="24"
            style={{marginTop: 5}}
            weight={'regular'}
            color={AppStylesV2.content_paragraph}>
            {t('Help.ReopenDetails.Section')}
          </Text>
          <View
            {...getTestId('View.91fa60fb-38b7-4009-8df2-bdafeecfedc5')}
            style={{marginTop: 24}}>
            <SelectInput
              {...getTestId('SelectInput.cd861712-726a-4f0d-8fb9-7b98494a5466')}
              options={arr}
              selectedValue={description}
              header={t('Help.ReopenDetails.Section')}
              label={t('Help.ReopenDetails.Label')}
              onValueChange={(item) => {
                setDescription(item);
              }}
              modalHeight={400}
              //isFirstAutoSelected={true}
            />
          </View>
        </View>
        <View
          {...getTestId('View.a9cde56c-8c74-4215-b47d-2b87d9cf1a55')}
          style={styles.bottom}>
          <ButtonV2
            {...getTestId('ButtonV2.343ed79f-0a14-4c8c-854c-8e0fe488c848')}
            label={t('Cancel.Button')}
            type={'secondary'}
            size={'medium'}
            containerStyle={styles.butttonStyle}
            // loading={isLoading}
            action={() => props.navigation.goBack()}
          />
          <EntitlementWrapper
            {...getTestId(
              'EntitlementWrapper.55ba8637-7043-483e-ba51-618ba82e1231'
            )}
            pageKey={Util.Constants.ITEM_ENTITLEMENTS.HELP_REOPEN}
            action={'hide'}>
            <ButtonV2
              {...getTestId('ButtonV2.9002469d-923d-40c6-be28-f2fc0a5c81d6')}
              label={t('ReopenTicket.Button')}
              type={'primary'}
              size={'medium'}
              disabled={!description}
              containerStyle={styles.butttonStyle1}
              action={() => {
                reopenTicket();
              }}
              loading={loading}
            />
          </EntitlementWrapper>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default ReopenTicket;
