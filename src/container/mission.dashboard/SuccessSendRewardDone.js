// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';

import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';

import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {View} from 'react-native';
import Icon from '../../components/Icons';
import CardsTitle from '../../components/CardsTitle/CardsTitle';
import Button from '../../components/ButtonV2';
import styles, {modalStyle} from './styles';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

/* Success Payment */

type Props = {
  onSuccess: () => void,
  payment: () => void,
};

let SuccessSendRewardDone = (props: Props, ref) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const modalStyles = useStyle(modalStyle);
  const [activeStep, setActiveStep] = React.useState(0);
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();

  const sendRewardDone = () => {
    props?.onSuccess();
  };
  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.cc2eb0ed-11ba-4aeb-b27f-d1e2772aba08')}
      ref={ref}
      isFullPage={true}
      showsVerticalScrollIndicator={false}
      scrollEnabled={false}
      style={modalStyles.slider}>
      <View
        {...getTestId('View.94ee1473-7627-4542-856b-0c6bafacd541')}
        style={style.successFullContainer}>
        <Icon
          {...getTestId('Icon.8fc09887-0600-4d63-965d-30df1669dee9')}
          name={'SuccessCheck2'}
          fill={AppStylesV2.content_inverted}
          width={100}
          height={100}
        />
        <CardsTitle
          {...getTestId('CardsTitle.b87bec2b-d37e-47cb-941a-020d622244d2')}
          title={t('musand.labelThankYou')}
          message={t('FamilyWallets.SuccessExecution.Description')}
          style={{marginTop: 50}}
        />
        <Button
          style={{marginVertical: 200}}
          label={t('musand.labelButtonDone')}
          type="primary"
          action={sendRewardDone}
        />
      </View>
    </SliderModalV2>
  );
};
SuccessSendRewardDone = React.forwardRef<Props>(SuccessSendRewardDone);

export {SuccessSendRewardDone};
