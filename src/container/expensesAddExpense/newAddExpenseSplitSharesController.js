// @flow

import getTestId from 'urpay/utils/getTestId';
import {View} from 'react-native';
import React, {useMemo, useRef} from 'react';
import {Field, useFormikContext} from 'formik';
import {ExpenseSplitMethodType} from '../../features/Qatta/api/splitwise.types';
import Text from '../../components/Text';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {CheckBox} from '../../components/Checkbox';
import Switcher from '../../components/inputFields/Switcher';
import {SelectInput} from '../../components/inputFields/SelectInput';
import {useSelector} from 'react-redux';
import {SplitContactCard} from './newAddExpenseSplitSharesItem';
import {ListView} from '../../components/ListView';
import {Dashboard_HeaderText} from '../dashboard/headerText';
import Button from '../../components/ButtonV2';
import type {AddExpenseContextType2} from './newAddExpense';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {useTranslation} from 'react-i18next';
import {AddExpenseContactSlider} from './addExpesnesContactSlider';
import {Util} from 'urpay/utils';
import {useFocusEffect} from '@react-navigation/native';
import {
  getUserConsumerId,
  getUserMobile,
  getUserShowingNameBasedOnLang,
} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  splitOption?: 'EQUALLY' | 'MANUALLY' | 'PERCENTAGE' | 'SHARES',
  participants?: Array<any>,
  reset: () => (
    inistial: boolean,
    option: string,
    participants: any,
    paidby: string
  ) => void,
  calculateRemaining: (values: any) => number,
};

export const AddExpenseSplitShareController = React.forwardRef(
  (props: Props, ref) => {
    const {AppStylesV2} = useTheme();
    const {values, setValues, isSubmitting, handleSubmit, errors} =
      useFormikContext();
    const {t} = useTranslation();
    const userMobile = useSelector(getUserMobile);
    const consumerId = useSelector(getUserConsumerId);
    const showingNameBasedOnLang = useSelector(getUserShowingNameBasedOnLang);
    const multiStepContext: AddExpenseContextType2 =
      React.useContext(MultiStepFlowContext);
    const addContactsRef = useRef();
    const [renderParty, setRenderParty] = React.useState(false);
    React.useImperativeHandle(ref, () => ({
      getCutrrentPartcicpent: () => ({
        expenseSplitMethod: values.method,
        expensePaidByPartyMobile: !values.paidBy
          ? multiStepContext.config.expensePaidByPartyMobile
          : values.paidBy,
        expenseName: !values.expenseName
          ? multiStepContext.config.expenseName
          : values.expenseName,
        participants: values.participants,
      }),
    }));
    useFocusEffect(
      React.useCallback(() => {
        setTimeout(() => {
          setRenderParty(true);
        }, 500);
      }, [])
    );

    const getParticipants = useMemo(() => {
      // do not change this !!
      let participants = {...values.participants};
      let user = participants[userMobile];
      delete participants[userMobile];
      let iteratorItem = Object.values(participants).sort(
        (elementOne, elementTwo) =>
          elementOne.fullName > elementTwo.fullName ? 1 : -1
      );
      if (user !== undefined) {
        iteratorItem.unshift(user);
      }
      return iteratorItem;
    }, [Object.values(values.participants)?.length]);

    const array = React.useMemo(() => {
      return Object.keys(values.participants)
        .filter((element) => values.participants[element].isURPay)
        .sort()
        .map((element, index) => ({
          label: Util.Functions.returnSplitExpenseDisplayedContactNumber(
            element,
            values.participants[element].fullName
          ),
          value: element,
        }));
    }, [Object.values(values.participants)?.length, values.paidBy]);
    const splitOptions = [
      // TODO Add to constants
      {label: t('expenses.equally'), value: 'EQUALLY'},
      {label: t('expenses.custom'), value: 'MANUALLY'},
      {label: t('expenses.percent'), value: 'PERCENTAGE'},
      {label: t('expenses.share'), value: 'SHARES'},
    ];

    const removeItem = (item: string) => {
      let newParticipants = {...values.participants};
      delete newParticipants[item];
      const paidBy = getPaidBy(newParticipants);
      setValues({
        ...values,
        participants: props.reset(
          false,
          values.method,
          newParticipants,
          paidBy
        ),
        paidBy,
      });
    };

    const onChangePaidBy = (paidBy: string) => {
      if (values.method === 'EQUALLY') {
        setValues({
          ...values,
          paidBy,
          participants: props.reset(
            false,
            values.method,
            values.participants,
            paidBy
          ),
        });
      } else {
        setValues({
          ...values,
          paidBy,
        });
      }
    };

    const isDisabled = () => {
      if (
        Object.keys(values.participants).length < 2 &&
        multiStepContext.config.selectedGroupID === '1'
      ) {
        return true;
      }
      if (
        Object.keys(values.participants).length < 2 &&
        multiStepContext.config.selectedGroupID !== '1'
      ) {
        return true;
      } else if (
        values.method === 'MANUALLY' ||
        values.method === 'PERCENTAGE'
      ) {
        if (Number(props.calculateRemaining(values)) !== 0) {
          return true;
        }
      }
      if (Number.isNaN(props.calculateRemaining(values))) {
        return true;
      }

      return false;
    };

    const validateFields = (
      validationType: 'mandatory' | 'english',
      value,
      index
    ) => {
      let error = '';
      switch (validationType) {
        case 'mandatory':
          if (!value) {
            error = t('general.pleaseEnter');
          }
          break;
        case 'english':
          if (!value) {
            error = t('general.pleaseEnter');
          } else {
            const engReg = new RegExp('^[a-zA-Z0-9 ]{0,200}$');
            if (engReg.test(value.replace(/\s/g, '')) === false) {
              error = t('general.messages.validValue');
            }
          }
          break;
      }
      return error;
    };
    const addParticipants = () => {
      addContactsRef.current.open('top');
    };
    const renderHeader = () => {
      return (
        <View {...getTestId('View.b42c8598-73c6-4e0f-8f25-c226bef1d0a0')}>
          <PageSpace
            {...getTestId('PageSpace.00ee80e9-d2d4-4683-b844-95cb3c65f23d')}
          />
          <Dashboard_HeaderText
            {...getTestId(
              'Dashboard_HeaderText.dda73100-8296-472f-b940-454f56bc52de'
            )}
            title={t('expenses.splitDetails')}
            seeAllAction={addParticipants}
            iconName={'AddCircle'}
            iconText={t('expenses.addContactsTitle')}
            titleSize={5}
            titleWeight={'bold'}
          />
        </View>
      );
    };
    const mapUser = () => {
      return {
        fullName: showingNameBasedOnLang,
        mobile: userMobile,
        isURPay: true,
        partyId: consumerId,
      };
    };
    const includeMe = (status: boolean) => {
      let participants = values.participants;
      if (!status) {
        return removeItem(userMobile);
      } else {
        participants[userMobile] = mapUser();
      }
      setValues({
        ...values,
        participants: props.reset(
          false,
          values.method,
          participants,
          values.paidBy
        ),
      });
    };

    const updateSplitOption = (option: string) => {
      setValues({
        ...values,
        method: option,
        participants: props.reset(
          false,
          option,
          values.participants,
          values.paidBy
        ),
      });
    };
    const closeAddParticipants = (participants: any[]) => {
      const paidBy = getPaidBy(participants);
      let newParticipants = props.reset(
        false,
        values.method,
        participants,
        paidBy
      );

      return setValues({...values, participants: newParticipants, paidBy});
    };

    const getPaidBy = (participants: any[]) => {
      let paidBy = values.paidBy;
      if (participants[paidBy] !== undefined) {
        return paidBy;
      }
      let paidByCandidate = Object.values(participants).filter(
        (element) => element.isURPay
      );
      let keys = Object.keys(paidByCandidate).sort();
      return paidByCandidate[keys[0]]?.mobile;
    };
    const renderSplitParty = ({item, index}) => (
      <SplitContactCard
        index={index}
        {...getTestId(
          'SplitContactCard.ed5eb447-e1c5-4bc8-9e19-19dcc8b929d2' + index
        )}
        {...item}
        removeItem={removeItem}
      />
    );
    const handleFormScroll = () => {
      if (errors) {
        multiStepContext?.scrollToTop();
      }
      handleSubmit();
    };
    return (
      <View {...getTestId('View.a3b83f08-63a6-40b6-a6b4-eeda535293d0')}>
        <View
          {...getTestId('View.fdb38696-a035-4495-9d3c-5906cf8d9c34')}
          style={{marginTop: 5}}>
          <Text
            {...getTestId('Text.f9fd74e8-2759-41ef-ba55-2249b6c7bf24')}
            color={AppStylesV2.content_paragraph}
            weight={'regular'}
            size={4}>
            {t('expenses.splitOption').toUpperCase()}
          </Text>
          <PageSpace
            {...getTestId('PageSpace.38489a97-ca0b-4a00-bca1-c7f7d4a3503d')}
          />

          <View
            {...getTestId('View.deb724bd-3892-4bfc-a5f2-cfcd197bfede')}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            {splitOptions.map((option, index) => {
              return (
                <View
                  {...getTestId('View.2c2112f3-44be-4dab-940e-f3c748178643')}
                  style={[
                    {
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginBottom: 15,
                    },
                    props.style,
                  ]}>
                  <CheckBox
                    isActive={option.value === values.method}
                    color={AppStylesV2.secondary_yellow}
                    size={25}
                    id={index}
                    style={{borderColor: AppStylesV2.border_default}}
                    onClick={() => updateSplitOption(option.value)}
                  />
                  <Text
                    {...getTestId('Text.e6aabf91-7416-4603-ac9f-cf4b8f59b153')}
                    size={5}
                    style={{marginLeft: 5}}>
                    {option.label}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        <View
          {...getTestId('View.4933a069-5bbd-4e19-95aa-a29c6882a5d8')}
          style={{
            flexDirection: 'row',
            marginVertical: 5,
            alignItems: 'center',
          }}>
          <Switcher
            {...getTestId('Switcher.6ea01d22-34ef-4f7b-a396-3a64b8d3a3fa')}
            value={values.participants[userMobile] !== undefined}
            upperFunction={includeMe}
          />

          <Text
            {...getTestId('Text.6dad55c9-3d44-408b-bd23-eac663d61867')}
            weight={'regular'}
            color={AppStylesV2.primary_600}
            style={{marginStart: 5}}
            align={'center'}
            size={5}>
            {t('expenses.includeMe')}
          </Text>
        </View>
        <PageSpace
          {...getTestId('PageSpace.3fd03d49-5361-43cc-9645-283e11fb821e')}
        />
        {!!renderParty && (
          <ListView
            {...getTestId('ListView.ad5c95a3-6f6c-4d0f-b009-068ce880dc7e')}
            data={getParticipants}
            renderHeader={renderHeader}
            extraData={renderParty}
            isScrollEnabled={false}
            withFooter={false}
            keyExtractor="mobile"
            EmptyComponent={'no users added'}
            onRefresh={() => Promise.resolve()}
            onLoadMore={() => Promise.resolve()}
            renderComponent={renderSplitParty}
          />
        )}
        <PageSpace
          {...getTestId('PageSpace.5b1d29da-8a8f-4951-9c09-7086b820a894')}
        />
        <Field
          {...getTestId('Field.3f88f746-04bb-422c-9df9-99829bc3cc31')}
          name={'paidBy'}
          component={SelectInput}
          label={t('expenses.expensePaidBy')}
          options={array}
          onValueChange={onChangePaidBy}
          validate={validateFields.bind(this, 'mandatory')}
        />
        <AddExpenseContactSlider
          {...getTestId(
            'AddExpenseContactSlider.1833c50d-d158-4cca-b640-43f67676110b'
          )}
          closeAddParticipants={closeAddParticipants}
          ref={addContactsRef}
          allMembers={multiStepContext.config?.allGroupMembers}
        />
        <Button
          label={t('expenses.next')}
          action={handleFormScroll}
          type={'primary'}
          loading={isSubmitting}
          disabled={isSubmitting || isDisabled(values)}
          style={{marginTop: AppStylesV2.page_padding}}
        />
      </View>
    );
  }
);
