import getTestId from 'urpay/utils/getTestId';
import {Field} from 'formik';
import React, {ReactNode, useCallback, useEffect, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import InputField from '../../../components/InputFieldsV2/textInput';
import Text from '../../../components/TextV2';
import Icon from '../../../components/IconsV2';
import {View} from 'react-native';
import API from '../../../api';
import {MultiStepFlowContext} from 'src/components';
import {Util} from 'src/util';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {SharedStyles} from 'src/components/InputFieldsV2/_sharedStyle';

type PromoCodeProps = {
  mto: String,
  onSubmit: (code: string) => void,
  validatePromoCode: (code: string) => Promise<string>,
  setFieldValue: () => void,
  onFocus?: () => void,
};

const ActionStatus = {
  NOT_APPLIED: 0,
  APPLYING: 1,
  APPLIED: 2,
  REMOVING: 3,
};

const PromoMessageTypes = {
  SUCCESS: 'SUCCESS',
  ERROR: 'ERROR',
};

const hexToRgbA = (hex, alpha) => {
  let c;
  if (/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) {
    c = hex.substring(1).split('');
    if (c.length === 3) {
      c = [c[0], c[0], c[1], c[1], c[2], c[2]];
    }
    c = `0x${c.join('')}`;
    return `rgba(${[(c >> 16) & 255, (c >> 8) & 255, c & 255].join(
      ',',
    )}, ${alpha})`;
  }

  return hex;
};

const PromoCode = ({onSubmit = () => {
  }, ...props}: PromoCodeProps): ReactNode => {

  const {AppStylesV2} = useTheme();
  const ThemedStyle = useStyle(SharedStyles);
  const {t} = useTranslation();
  const [promoMessage, setPromoMessage] = React.useState(undefined);
  const [actionStatus, setActionStatus] = React.useState(
    ActionStatus.NOT_APPLIED,
  );
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const [promoCode, setPromoCode] = React.useState('');

  const actionStyle = useMemo(
    () => ({
      color:
        actionStatus === ActionStatus.NOT_APPLIED ||
        actionStatus === ActionStatus.APPLYING
          ? hexToRgbA(
            AppStylesV2.button_primary,
            actionStatus === ActionStatus.APPLYING || promoCode.length === 0
              ? 0.3
              : 1,
          )
          : hexToRgbA(
            AppStylesV2.background_negative,
            actionStatus === ActionStatus.REMOVING || promoCode.length === 0
              ? 0.3
              : 1,
          ),
    }),
    [actionStatus, promoCode],
  );

  const actionText = useMemo(() => {
    switch (actionStatus) {
      case ActionStatus.NOT_APPLIED:
      case ActionStatus.APPLYING:
        return t('Apply.Button');
      case ActionStatus.APPLIED:
      case ActionStatus.REMOVING:
        return t('Remove.Button');
    }
  }, [actionStatus]);

  const buttonType = useMemo(() => {
    switch (actionStatus) {
      case ActionStatus.NOT_APPLIED:
      case ActionStatus.APPLYING:
        return 'secondary';
      case ActionStatus.APPLIED:
      case ActionStatus.REMOVING:
        return 'cancel';
    }
  }, [actionStatus]);

  const actionHandler = useCallback(async () => {
    switch (actionStatus) {
      case ActionStatus.NOT_APPLIED:
        setPromoMessage(undefined);
        setActionStatus(ActionStatus.APPLYING);

        try {
          const amount = await props.validatePromoCode(promoCode);
          if (amount > 0) {
            setPromoMessage({
              type: PromoMessageTypes.SUCCESS,
              text: t('beneficiaries.promoCode.message.valid', {
                amount: (Number(amount) * 1.15).toFixed(2),
              }),
            });
          } else {
            setPromoMessage({
              type: PromoMessageTypes.SUCCESS,
              text: multiStepContext.values.transferOption === Util.Constants.TRANSFER_OPTIONS.TRANSFAST ? t('PromoCode.SuccessHint2') : t('IntTransfer.PromoCode.Success'),
            });
          }
          setActionStatus(ActionStatus.APPLIED);
          onSubmit();
        } catch (e) {
          if (e === 'SELF') {
            setPromoMessage({
              type: PromoMessageTypes.ERROR,
              text: t('IntTransfer.ReferralCode.ErrorMsg'),
            });
          } else if (e?.errorCode) {
            if (e.errorCode === 'E550034') {
              const amountValue = /\[([^\]]+)\]/g.exec(e.description)[1];
              setPromoMessage({
                type: PromoMessageTypes.ERROR,
                text: t('errorCodes.E550034', {value: amountValue}),
              });
            } else {
              setPromoMessage({
                type: PromoMessageTypes.ERROR,
                text: API.getErrorMessage(e.errorCode, e)?.message,
              });
            }

          } else {
            setPromoMessage({
              type: PromoMessageTypes.ERROR,
              text: t('beneficiaries.promoCode.message.invalid'),
            });
          }
          setActionStatus(ActionStatus.NOT_APPLIED);
        }
        break;
      case ActionStatus.APPLIED:
        setPromoMessage(undefined);
        setActionStatus(ActionStatus.REMOVING);
        try {
          await props.validatePromoCode('');
        } catch (e) {
        } finally {
          setPromoCode('');
          setActionStatus(ActionStatus.NOT_APPLIED);
          onSubmit();
        }
        break;
    }
  }, [actionStatus, promoCode]);

  useEffect(() => {
    if (promoCode.trim() === '') {
      props.setFieldValue('Promocode', '');
    }
  }, [props.setFieldValue, promoCode]);

  const placeHolder = useMemo(() => {
    return t('IntTransfer.Confirmation.Labelpromo');
  }, [props.mto]);

  const label = useMemo(() => {
    return t('IntTransfer.Confirmation.Labelpromo');
  }, [props.mto]);

  return (
    <>
      <Field
        {...getTestId('Field.d061e2a7-cfae-468f-85ed-fb2c33dfea65')}
        component={InputField}
        name={'Promocode'}
        inputFieldStyle={{
          paddingEnd: 42,
        }}
        value={promoCode}
        styleType={1}
        placeholder={placeHolder}
        label={label}
        onChange={setPromoCode}
        disabled={actionStatus !== ActionStatus.NOT_APPLIED}
        style={{marginTop: 15, marginHorizontal: -15}}
        type={'action'}
        actionDisabled={
          promoCode.trim().length === 0 ||
          actionStatus === ActionStatus.APPLYING ||
          actionStatus === ActionStatus.REMOVING
        }
        promoValid={
          promoCode === '' || promoMessage?.type === PromoMessageTypes.SUCCESS
        }
        successMessage={
          promoMessage?.type === PromoMessageTypes.SUCCESS
            ? promoMessage.text
            : undefined
        }
        button={{
          label: actionText,
          action: actionHandler,
          type: buttonType,
          style: actionStyle,
        }}
        onFocus={props.onFocus}
      />
      {promoMessage?.type === PromoMessageTypes.ERROR && (
        <View

          {...getTestId('View.89c60358-d599-48a2-91f9-f080dac2aa01')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <Icon

            {...getTestId('Icon.9d29d662-7b8e-4276-b574-acf9e60d7531')}
            name={'CircleInfo'}
            fill={AppStylesV2.content_negative}
            height={15}
            width={15}
            style={{marginTop: 5}}
          />
          <Text

            {...getTestId('Text.64c12c7c-6e97-4c6f-9311-fdeef9b95d24')}
            size={'12'}
            weight={'light'}
            color={AppStylesV2.content_negative}
            style={ThemedStyle?.errorMessage}>
            {promoMessage.text}
          </Text>
        </View>
      )}
    </>
  );
};
export default PromoCode;
