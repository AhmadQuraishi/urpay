import React from 'react';
import {View, ActivityIndicator, Text as TextRN} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useStyle} from 'src/Theme/useStyle';
import Icon from 'src/v2/components/atoms/media/icon';
import Button from 'src/v2/components/atoms/button';
import styles from './styles';
import Title from '../../atoms/title';
import SubTitle, {ISubTitleProps} from '../../atoms/subTitle';
import ResendCodeReview, {
  IReSendCodeReviewProps,
} from '../../molecules/resendCodeReview';
import Lottie from '../../atoms/media/lottie';

interface IIVRCallProps {
  subTitle: ISubTitleProps;
  resendCodeProps?: IReSendCodeReviewProps;
}

const IVRCall: React.FC<IIVRCallProps> = ({subTitle, resendCodeProps}) => {
  const viewStyle = useStyle(styles);

  return (
    <View style={viewStyle.container}>
      <Lottie
        name="IVRCall"
        style={viewStyle.icon}
      />
      <View style={viewStyle.innerContainer}>
        <Title
          textSize="XXL"
          label={{key: 'IVR.Call'}}
          style={viewStyle.ivrTitle}
        />
        <SubTitle {...subTitle} style={viewStyle.descriptionTitle} />

        {resendCodeProps && <ResendCodeReview {...resendCodeProps} />}
      </View>
    </View>
  );
};

export default React.memo(IVRCall);
