import React, {useMemo, useState} from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import Screen from 'src/v2/components/templates/screens/screen';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import Icon from 'src/v2/components/atoms/media/icon';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import {
  CustomTimeline,
  MainVerificationItem,
} from 'src/v2/features/verification/components';
import {VerificationScreenNames} from 'src/v2/features/verification/types';
import {useController} from './useController';
import {style} from './styles';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import { useDisableBackButton } from '../../hooks/useDisableBackButton';

export const NafathChangeMobileGuide: React.FC = () => {
  const styles = useStyle(style);
  const {loading, onConfirm, title, message, iconName, nafathVerificationItem} =
    useController();
  
  useDisableBackButton();

  const [expandedItem, setExpandedItem] =
    useState<VerificationScreenNames | null>(
      VerificationScreenNames.NAFATH_VERIFICATION
    );


  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'NONE' as const,
    }),
    []
  );

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'General.Next'},
        onPress: onConfirm,
        loading,
        disabled: loading,
      },
    }),
    [onConfirm, loading]
  );

  return (
    <Screen headerProps={headerProps} footerProps={footerProps}>
      <View style={styles.container}>
        <View style={styles.titleContainer}>
          <Title label={{key: title}} textSize="XXL" />
          <PageSpace />
          <SubTitle label={{key: message}} textSize="S" />
        </View>

        <View style={styles.iconContainer}>
          <Icon name={iconName} height={140} width={140} />
        </View>

        <MainVerificationItem
          key={0}
          elm={nafathVerificationItem}
          expandedItem={expandedItem}
          setExpandedItem={setExpandedItem}
          oneOption={true}
          stepper={
            !!nafathVerificationItem.timeline && (
              <CustomTimeline
                steps={nafathVerificationItem.timeline.steps}
                circleColor={
                  nafathVerificationItem.timeline?.stepperCircleColor
                }
                circleTextStyle={
                  nafathVerificationItem.timeline?.stepperCircleTextStyle
                }
              />
            )
          }
        />
      </View>
    </Screen>
  );
};

export default NafathChangeMobileGuide;
