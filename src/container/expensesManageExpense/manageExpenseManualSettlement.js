// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';

import {useDispatch} from 'react-redux';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import Button from '../../components/ButtonV2';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {
  SliderModalTitle,
  SliderModalV2,
} from '../../components/SliderModalV2/sliderModalV2';
import Text from '../../components/Text';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {Loader} from '../../components/Loader';
import {useRef} from 'react';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const ManageExpenseManualSettlement: * = React.forwardRef(
  (props: Props, ref): * => {
    const {AppStylesV2} = useTheme();
    const {t} = useTranslation();

    const multiStepContext = React.useContext(MultiStepFlowContext);
    const [submitting, setSubmitting] = React.useState(false);
    const dispatch = useDispatch();
    const modalRef = useRef();

    const settleExpense = async () => {
      try {
        setSubmitting(true);
        let settleObject = {
          expenseId: multiStepContext.data.expenseDetails.expenseId,
          groupId: multiStepContext.data.expenseDetails.groupId,
          shareId: props.shareId,
          sharePartyId: props.sharePartyId,
        };
        if (props.sharePartyId !== undefined) {
          settleObject.sharePartyId = props.sharePartyId;
        } else {
          settleObject.shareMobile = props.shareMobile;
        }
        const response =
          await API.API_Calls.Splitwise.settleExpenseShare(settleObject);
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          setSubmitting(false);
          return;
        }
        // to update list of shares
        multiStepContext.shareSettled();
        if (typeof multiStepContext.refresh === 'function') {
          multiStepContext.refresh();
        } else {
          close();
        }
        //multiStepContext.setActiveStep(4);
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
      setSubmitting(false);
    };

    //Access component open and close from the parent without any event
    React.useImperativeHandle(ref, () => ({
      close: close,
      open: open,
    }));

    const open = () => {
      modalRef.current.open('top');
    };

    const onClose = () => {
      //close();
    };

    const close = () => {
      //onClose();
      modalRef.current.close();
    };

    return (
      <>
        <SliderModalV2
          {...getTestId('SliderModalV2.a89f70ca-31f7-48ed-8057-fab239f41dc2')}
          ref={modalRef}
          snapPoint={600}
          onClose={onClose}
          biggerHeader={true}
          maxHeight={450}
          footerComponent={() => {
            return (
              <View
                {...getTestId('View.59a48c0e-977e-4d0a-a674-4c149a9a474b')}
                style={{
                  alignItems: 'center',
                  paddingBottom: 2 * AppStylesV2.page_padding,
                }}>
                <Button
                  label={t('expenses.messages.sure')}
                  action={settleExpense}
                  type={'primary'}
                  style={{width: '90%'}}
                />
                <PageSpace
                  {...getTestId(
                    'PageSpace.13704556-5b78-4c38-bf84-d3a7990281dd'
                  )}
                />
                <Button
                  label={t('expenses.cancel')}
                  action={close}
                  type={'tertiary'}
                  style={{width: '90%'}}
                />
              </View>
            );
          }}
          style={{
            backgroundColor: AppStylesV2.background_light,
          }}
          withBack={true}
          backAction={close}>
          <SliderModalTitle
            {...getTestId(
              'SliderModalTitle.5fe2c801-1183-4d2a-be5e-1dedde00aa74'
            )}
            title={t('expenses.messages.markAsSettled')}
            icon={{
              onPress: close,
              size: 15,
              color: AppStylesV2.secondary_yellow,
              name: 'Back',
            }}
          />
          <View
            {...getTestId('View.5fd15058-2559-4c15-87b1-1b0f4b01d446')}
            style={{marginHorizontal: 40, marginVertical: 20}}>
            <Text
              {...getTestId('Text.39d9812d-8e39-4b17-96ee-f9286954ec1f')}
              size={8}
              style={{textAlign: 'center'}}
              color={AppStylesV2.content_paragraph}>
              {t('expenses.messages.confirmSettleMsg', {
                shareName: props.shareName,
              })}
            </Text>
          </View>
        </SliderModalV2>
        <Loader
          {...getTestId('Loader.a7c04db3-8517-427b-b1b6-f0ff9fc37c3d')}
          visible={submitting}
        />
      </>
    );
  }
);
