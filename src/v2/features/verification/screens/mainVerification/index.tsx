import React, {useMemo} from 'react';
import View from 'src/v2/components/atoms/view';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';
import Loader from 'src/v2/components/atoms/loader';
import {CustomTimeline, MainVerificationItem} from '../../components';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';

const MainVerification = () => {
  const {
    loading,
    expandedItem,
    setExpandedItem,
    verificationSteps,
    isNafathNeeded,
    isParentVerificationNeeded,
    title,
    message,
    onConfirm,
  } = useController();

  const viewStyle = useStyle(styles);

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'NONE' as const,
      headerLabel:
        isNafathNeeded && !isParentVerificationNeeded
          ? ''
          : {key: 'Verification.list.title'},
    }),
    [isNafathNeeded && !isParentVerificationNeeded]
  );

  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'General.Next'},
        onPress: onConfirm,
        disabled: !expandedItem,
      },
    }),
    [expandedItem, onConfirm]
  );

  return (
    <ScreenWithScroll
      headerProps={headerProps}
      footerProps={footerProps}
      screenLoader={loading}
      scrollEnabled
      style={viewStyle.container}>
      <View style={viewStyle.titleContainer}>
        <Title label={{key: title}} textSize="L" />
        <SubTitle label={{key: message}} textSize="S" />
      </View>
      <View style={viewStyle.IconContainer}>
        <Icon
          name={
            isNafathNeeded && !isParentVerificationNeeded
              ? 'policyUser'
              : 'accountVerification'
          }
          height={80}
          width={80}
        />
      </View>

      {verificationSteps.length ? (
        verificationSteps.map((elm, index) => {
          return (
            <MainVerificationItem
              key={index}
              elm={elm}
              expandedItem={expandedItem}
              setExpandedItem={setExpandedItem}
              oneOption={verificationSteps.length === 1}
              stepper={
                !!elm.timeline && (
                  <CustomTimeline
                    steps={elm.timeline.steps}
                    circleColor={elm.timeline?.stepperCircleColor}
                    circleTextStyle={elm.timeline?.stepperCircleTextStyle}
                  />
                )
              }
            />
          );
        })
      ) : (
        <Text
          label={{key: 'LoginReg.Approval.Description'}}
          style={viewStyle.approvalDescription}
          textSize="S"
        />
      )}
    </ScreenWithScroll>
  );
};

export default React.memo(MainVerification);
