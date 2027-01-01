// @flow
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {useSelector} from 'react-redux';
import IconsV2 from '../../components/IconsV2';
import TextV2 from '../../components/TextV2';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import ButtonV2 from '../../components/ButtonV2';
import {getUserAvailableBalance} from 'urpay/redux/redux.selectors';
import TopupModel from 'src/container/addMoney/components/topupModel';
import {useTheme} from 'src/Theme/useTheme';

export const JoodInsuffcientBalance = (props: Props) => {
  const {AppStylesV2} = useTheme();

  const {t} = useTranslation();
  const availableBalance = useSelector(getUserAvailableBalance);
  const [isAddMoneyModalOpen, setIsAddMoneyModalOpen] = React.useState(false);
  const close = () => {
    props.modalRef.current.close();
  };
  const topUpModal = () => {
    setIsAddMoneyModalOpen(true);
    props.modalRef.current.close();
  };

  const closeInsufficant = () => {
    setIsAddMoneyModalOpen(false);
    props.update();
  };

  return (
    <View {...getTestId('View.00fbfaa8-88a4-4c4c-9603-7a82bedc44a2')}>
      <View
        {...getTestId('View.db474012-c9f1-4995-9aa7-807001d3b9f3')}
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 20,
        }}>
        <IconsV2
          {...getTestId('IconsV2.086c395b-a846-4c2c-b508-67b2ef8ffa2a')}
          name={'AddMoney'}
          height={80}
          width={80}
        />
        <TextV2
          {...getTestId('TextV2.7df52ecd-aa36-48ee-a664-99d3cad1d068')}
          style={{
            marginTop: 30,
          }}
          size={24}>
          {t('cards.insufficientBalance')}
        </TextV2>
        <PageSpace
          {...getTestId('PageSpace.2ced0409-d7e0-4f22-af76-9d3905e932bc')}
        />
        <TextV2
          {...getTestId('TextV2.2e3adfc5-0304-4350-a419-2e01248faba5')}
          size={16}
          align={'center'}
          color={AppStylesV2.content_paragraph}
          weight={'regular'}
          style={{width: '80%'}}>
          {t('sawaRecharge.insufficientBalance', {
            var: availableBalance,
          })}
        </TextV2>
      </View>
      <View
        {...getTestId('View.b8ed3e47-bc44-4b1c-aaa0-410369d4af65')}
        style={{
          paddingLeft: 35,
          paddingRight: 35,
          marginTop: 40,
        }}>
        <ButtonV2
          {...getTestId('ButtonV2.2ee2e179-a8d0-48a8-bd80-912ac0f33db0')}
          label={t('EditAmount.Button')}
          type={'secondary'}
          action={close}
        />
        <View
          {...getTestId('View.c08c50f0-4a12-4ac0-bf26-174bf7e6b240')}
          style={{
            marginTop: 10,
          }}>
          <ButtonV2
            {...getTestId('ButtonV2.b5cb7895-fbc3-40a2-b5ab-42036e852dac')}
            label={t('cards.overDraftModel.button1')}
            type={'primary'}
            action={topUpModal}
          />
        </View>
      </View>
      <TopupModel
        {...getTestId('TopupOptions.a5b81c2a-860f-430d-a218-a45a8bf492dc')}
        isOpen={isAddMoneyModalOpen}
        onClose={closeInsufficant}
      />
    </View>
  );
};
