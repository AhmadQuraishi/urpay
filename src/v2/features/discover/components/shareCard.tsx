import React from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import Button from 'src/v2/components/atoms/button';
import Image, {IImageProps} from 'src/v2/components/atoms/media/image';
import SubTitle from 'src/v2/components/atoms/subTitle';
import styles from './style';
import Title from 'src/v2/components/atoms/title';
import {useNavigation} from '@react-navigation/core';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

interface IShareCardProps {
  title?: LabelTranslationType;
  description?: LabelTranslationType;
  imageProps?: IImageProps;
}

const ShareCard: React.FC<IShareCardProps> = ({
  title,
  description,
  imageProps,
}) => {
  const viewStyle = useStyle(styles);
  const navigation = useNavigation<any>();
  const handleNavigateToInvite = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.INVITE_AND_EARN);
  }

  return (
    <View style={viewStyle.container}>
      <View style={viewStyle.verticalContainer}>
        <View style={viewStyle.textContainer}>
          <Title label={title || {key: 'Pro&More.More.Title1'}} />
          <SubTitle
            label={description || {key: 'Pro&More.More.Des'}}
            textSize="XXS"
          />
        </View>
        <Button
          onPress={handleNavigateToInvite}
          label={{key: 'InviteFriend.InviteFriend'}}
          appearance="button_small"
          style={viewStyle.buttonStyle}
        />
      </View>
      <Image
        name={'invite_reward'}
        height={100}
        width={100}
        resizeMode="contain"
        {...imageProps}
      />
    </View>
  );
};

export default ShareCard;
