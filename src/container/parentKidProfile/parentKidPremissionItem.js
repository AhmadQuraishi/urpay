//@flow

import getTestId from 'urpay/utils/getTestId';
import Slider from '@react-native-community/slider';
import {useTranslation} from 'react-i18next';
import * as React from 'react';
import {Fragment} from 'react';
import {View, I18nManager} from 'react-native';
import styles from './style';
import Text from '../../components/TextV2';
import {Util} from 'urpay/utils';
import type {TransactionGroupCodeType} from '../../api/family.types';
import {Switcher, TextInputField} from '../../components/InputFieldsV2';
import Button from '../../components/ButtonV2';
import Icon from '../../components/IconsV2';
import TextV2 from '../../components/TextV2';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import languageUtil from 'urpay/utils/languageUtil';

//TODO: REFACTOR THIS COMPONENT FROM THE GROUND UP

type Props = {
  isEnabled: boolean,
  type: TransactionGroupCodeType,
  monthlyLimit: {monthlyMax: number, monthlySet: number} | null,
  dailyLimit: {dailyMax: number, dailySet: number} | null,
  switchAction: (type: TransactionGroupCodeType, newStatus: boolean) => void,
  savaAction: (
    type: TransactionGroupCodeType,
    limit: {outgoingMonthlyLimit: number, outgoingDailyLimit: number}
  ) => void | Promise<void>,
  subText: string,
  label: string,
  loading: boolean,
  index: number,
};
export const ParentKidPermission = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();
  const [monthlyLimits, setMonthlyLimits] = React.useState(
    props.monthlyLimit?.monthlySet?.toString() || ''
  );
  const [dailyLimits, setDailyLimits] = React.useState(
    props.dailyLimit?.dailySet?.toString() || ''
  );
  const [invalidMonthlyLimit, setInvalidMonthlyLimit] = React.useState(false);
  const [invalidDailyLimit, setInvalidDailyLimit] = React.useState(false);

  React.useEffect(() => {
    setDailyLimits(props.dailyLimit?.dailySet?.toString() || '');
    setMonthlyLimits(props.monthlyLimit?.monthlySet?.toString() || '');
  }, [props.dailyLimit?.dailySet, props.monthlyLimit?.monthlySet]);

  const onFocusOutMonthlyLimit = () => {
    if (!props.monthlyLimit) {
      return;
    }
    setInvalidMonthlyLimit(
      Number(monthlyLimits) > (props.monthlyLimit?.monthlyMax || 0)
    );
  };

  const onFocusOutDailyLimit = () => {
    if (!props.dailyLimit) {
      return;
    }
    setInvalidDailyLimit(
      Number(dailyLimits) > (props.dailyLimit?.dailyMax || 0)
    );
  };

  const isLimitAvailable = React.useMemo(
    () =>
      props.isEnabled &&
      props.type !== 'ISSUE_CARD' &&
      props.dailyLimit !== null &&
      props.monthlyLimit !== null,
    [props.isEnabled, props.type, props.dailyLimit, props.monthlyLimit]
  );

  const submitNewLimit = () => {
    const finalLimits: {
      outgoingMonthlyLimit: number,
      outgoingDailyLimit: number,
    } = {
      outgoingMonthlyLimit: 0,
      outgoingDailyLimit: 0,
    };
    finalLimits.outgoingMonthlyLimit =
      monthlyLimits === undefined
        ? props.monthlyLimit
          ? props.monthlyLimit.monthlySet
          : 0
        : Number(monthlyLimits) || 0;
    finalLimits.outgoingDailyLimit =
      dailyLimits === undefined
        ? props.dailyLimit
          ? props.dailyLimit.dailySet
          : 0
        : Number(dailyLimits) || 0;

    props.savaAction(props.type, finalLimits);
  };

  const disabledMonthlyLimit = React.useMemo(
    () =>
      monthlyLimits === null ||
      props?.monthlyLimit?.monthlySet === monthlyLimits,
    [monthlyLimits, props?.monthlyLimit?.monthlySet]
  );

  const disabledDailyLimit = React.useMemo(
    () => dailyLimits === null || props?.dailyLimit?.dailySet === dailyLimits,
    [dailyLimits, props?.dailyLimit?.dailySet]
  );

  const buttonDisabled = React.useMemo(
    () =>
      (disabledDailyLimit && disabledMonthlyLimit) ||
      Number(dailyLimits) > (props?.dailyLimit?.dailyMax || 0) ||
      Number(monthlyLimits) > (props?.monthlyLimit?.monthlyMax || 0),
    [
      disabledDailyLimit,
      disabledMonthlyLimit,
      dailyLimits,
      props?.dailyLimit?.dailyMax,
      monthlyLimits,
      props?.monthlyLimit?.monthlyMax,
    ]
  );

  const onChangeMonthlyLimit = (value: string) => {
    if (Number(value) <= (props?.monthlyLimit?.monthlyMax || 0)) {
      setInvalidMonthlyLimit(false);
    }
    setMonthlyLimits(value);
  };

  const onChangeDailyLimit = (value: string) => {
    if (Number(value) <= (props?.dailyLimit?.dailyMax || 0)) {
      setInvalidDailyLimit(false);
    }
    setDailyLimits(value);
  };

  const maxDailyLabel = t('FWNew.Spending.Hint', {
    amount: Util.Functions.MoneyFormat(
      props.dailyLimit ? props.dailyLimit.dailyMax : 0
    ),
  });

  const maxMonthlyLabel = t('FWNew.Spending.Hint', {
    amount: Util.Functions.MoneyFormat(
      props.monthlyLimit ? props.monthlyLimit.monthlyMax : 0
    ),
  });

  return (
    <View
      {...getTestId(
        'View.1805ae23-f7b3-425c-bc60-9dfe1b499a8d.' + props.index
      )}>
      <View
        {...getTestId(
          'View.96c1c315-de78-472e-b5c6-57ac28eae94a.' + props.index
        )}
        style={style.rowContainer}>
        <View
          {...getTestId(
            'View.30992ffe-fb67-42e0-bde4-3f140cd9c1c3.' + props.index
          )}
          style={{flex: 1}}>
          <Text
            {...getTestId(
              'Text.07941984-e85c-4ac6-a43f-f979d9aeb7d2.' + props.index
            )}
            size="16"
            weight="regular"
            color={AppStylesV2.content_heading}>
            {props.label}
          </Text>
          {props.subText ? (
            <Fragment>
              <PageSpace
                {...getTestId(
                  'PageSpace.1c7ec7e5-16be-48eb-b2b9-66eb20660914.' +
                    props.index
                )}
                size={4}
              />
              <Text
                {...getTestId(
                  'Text.76c194dd-0525-4e33-bfc2-ab94cf4ac9d6.' + props.index
                )}
                size="12"
                weight="light"
                color={AppStylesV2.content_paragraph}>
                {props.subText}
              </Text>
            </Fragment>
          ) : null}
        </View>
        <Switcher
          name={props.index}
          {...getTestId(
            'Switcher.51a80ee4-43f1-410f-9975-71590c39a472.' + props.index
          )}
          value={props.isEnabled}
          upperFunction={(value) => props.switchAction(props.type, value)}
          enableValue
        />
      </View>
      {isLimitAvailable ? (
        <View
          {...getTestId(
            'View.103ebfc0-a50a-4fbf-85b0-5aeb0daea2ac.' + props.index
          )}>
          <LimitSlider
            index={props.index}
            {...getTestId(
              'LimitSlider.f93f1005-4792-441a-a696-cb2db441bf36.' + props.index
            )}
            validationMessage={
              invalidMonthlyLimit ? maxMonthlyLabel : undefined
            }
            maxLabel={maxMonthlyLabel}
            onFocusOut={onFocusOutMonthlyLimit}
            title={t('FWNew.Spending.Label1')}
            savaAction={onChangeMonthlyLimit}
            value={monthlyLimits}
          />
          <LimitSlider
            index={props.index}
            {...getTestId(
              'LimitSlider.943ec040-94a0-4020-bd24-ef84f289375d.' + props.index
            )}
            validationMessage={invalidDailyLimit ? maxDailyLabel : undefined}
            maxLabel={maxDailyLabel}
            onFocusOut={onFocusOutDailyLimit}
            title={t('FWNew.Spending.Label2')}
            savaAction={onChangeDailyLimit}
            value={dailyLimits}
          />
          {dailyLimits !== '' &&
          monthlyLimits !== '' &&
          (dailyLimits !== props.dailyLimit?.dailySet?.toString() ||
            monthlyLimits !== props.monthlyLimit?.monthlySet?.toString()) ? (
            <Button
              index={props.index}
              action={submitNewLimit}
              style={{marginVertical: AppStylesV2.page_padding}}
              disabled={buttonDisabled || props.loading}
              type="primary"
              label={t('Save.Button')}
            />
          ) : null}
        </View>
      ) : null}
    </View>
  );
};
type LimitSliderProps = {
  title: string,
  savaAction: (limit: string) => void,
  value: string,
  validationMessage?: string,
  onFocusOut?: (name: string) => void,
  maxLabel?: string,
  index: number,
  accessibilityLabel?: string,
  testID?: string,
};
const LimitSlider = (props: LimitSliderProps) => {
  const {AppStylesV2} = useTheme();
  const {t, i18n} = useTranslation();
  const onValueChange = (newVal: string) => {
    const isConsecutiveZero =
      newVal.split('').every((item) => item === '0') && newVal.length > 1;
    const isTrialZero = newVal.split('')[0] === '0' && newVal.length > 1;
    const isFollowedByNumber = /^\d*$/.test(newVal.split('')[1]);

    props.savaAction(
      newVal
        ? isConsecutiveZero || (isTrialZero && isFollowedByNumber)
          ? Number(newVal).toString()
          : newVal
        : ''
    );
  };

  return (
    <View
      {...getTestId('View.e0e7c2d2-6a82-4048-9b3f-0ba413e2371d.' + props.index)}
      style={{marginBottom: AppStylesV2.page_padding}}>
      <TextInputField
        name={`${props.index}_${props.testID || props.accessibilityLabel || ''}`}
        {...getTestId(
          'TextInputField.e075eb7d-86f3-4bf0-8aea-a47694336d63.' + props.index
        )}
        keyboardType="numeric"
        placeholder={`0.00 ${t('general.sar')}`}
        labelAsPlaceHolder
        value={props.value}
        type="amount"
        label={props.title}
        maxLength={6}
        hideCurrency={!props.value.length}
        onChange={onValueChange}
        fieldFormatter={Util.Functions.HandleChangingAmount}
        validationMessage={
          props?.validationMessage ? props.validationMessage : undefined
        }
        onFocusOut={props.onFocusOut}
        inputFlex={0}
        inputTextFieldStyle={{
          marginLeft: I18nManager.isRTL ? 4 : 0,
          marginRight: I18nManager.isRTL ? 0 : 4,
          marginTop: 16,
        }}
      />

      {props.validationMessage ? null : (
        <View
          {...getTestId('View.1439526e-cc6b-4673-83b6-7a1d265d2e8e')}
          style={{flexDirection: 'row', alignItems: 'center'}}>
          <Icon
            {...getTestId('Icon.c92d1c5c-ba63-4473-9d3f-ee26a3a02b6d')}
            name="CircleInfo"
            fill={AppStylesV2.content_paragraph}
            height={15}
            width={15}
            style={{marginTop: 5}}
          />
          <TextV2
            {...getTestId('TextV2.53a20c5f-a923-4563-ae88-731a64902913')}
            size="12"
            weight="light"
            color={AppStylesV2.content_paragraph}
            style={{marginTop: 4, marginHorizontal: 4}}>
            {props.maxLabel}
          </TextV2>
        </View>
      )}
    </View>
  );
};
