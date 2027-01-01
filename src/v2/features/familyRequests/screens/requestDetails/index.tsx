import React, {useMemo} from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import View from 'src/v2/components/atoms/view';
import Avatar from 'src/v2/components/atoms/avatar';
import Tags from 'src/v2/components/atoms/tags';
import Text from 'src/v2/components/atoms/text';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import RequestDetailsContent from '../../components/requestDetailsContent';
import RejectFamilyRequest from '../../components/rejectRequest';
import CancelFamilyRequest from '../../components/cancelFamilyRequest';
import useController from './controller';
import styles from './styles';

const FamilyRequestDetail = () => {
  const viewStyles = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const {
    requestDetail,
    headerTitle,
    name,
    statusItem,
    statusTagType,
    imageBgColor,
    profileImg,
    userProfilePic,
    isKidAccount,
    isPending,
    loading,
    rejectSliderRef,
    cancelFamilyRequestRef,
    handleAcceptRequest,
    openRejectSlider,
    onCancelRequest,
    getFamilyRequestDetail,
    handleUpdateStatuses,
  } = useController();

  const footerProps: IScreenFooterProps | undefined = useMemo(() => {
    if (!isPending || loading) return undefined;
    if (isKidAccount) {
      return {
        primaryButton: {
          label: {key: 'CancelRequest.Button'},
          onPress: onCancelRequest,
        },
      };
    }
    return {
      horizontal: true,
      secondaryButton: {
        label: {key: 'Reject.Button'},
        onPress: openRejectSlider,
      },
      primaryButton: {
        label: {key: 'Approve.Button'},
        onPress: handleAcceptRequest,
      },
    };
  }, [
    isPending,
    loading,
    isKidAccount,
    onCancelRequest,
    openRejectSlider,
    handleAcceptRequest,
  ]);

  const avatarText = isKidAccount
    ? userProfilePic
      ? undefined
      : name
    : requestDetail?.profilePicture
    ? undefined
    : name;

  const avatarImage = isKidAccount
    ? userProfilePic || undefined
    : requestDetail?.profilePicture
    ? profileImg
    : undefined;

  return (
    <ScreenWithScroll
      headerProps={{closeIndicator: 'POP', headerLabel: headerTitle}}
      footerProps={footerProps}>
      <View style={viewStyles.profileSection}>
        <Avatar
          text={avatarText}
          imageName={avatarImage}
          backgroundColor={imageBgColor}
          size="large"
        />
        <View style={viewStyles.nameSpace} />
        <Text
          label={name}
          textSize="M"
          align="center"
          color={AppStylesV2.content_heading}
        />
        <View style={viewStyles.tagSpace} />
        <Tags
          type={statusTagType as any}
          size="XS"
          label={statusItem?.label}
          style={viewStyles.tag}
        />
      </View>

      <View style={viewStyles.contentSpace} />
      <RequestDetailsContent requestDetail={requestDetail} />

      <RejectFamilyRequest
        ref={rejectSliderRef}
        selectedItem={requestDetail}
        updateStatuses={getFamilyRequestDetail}
      />
      <CancelFamilyRequest
        ref={cancelFamilyRequestRef}
        selectedItem={requestDetail}
        updateStatuses={handleUpdateStatuses}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(FamilyRequestDetail);
