import React, {useMemo} from 'react';
import View from 'src/v2/components/atoms/view';
import {useStyle} from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import ConfirmSheet from 'src/v2/components/templates/sheets/confirmSheet';
import Avatar from 'src/v2/components/atoms/avatar';
import Tags from 'src/v2/components/atoms/tags';
import Title from 'src/v2/components/atoms/title';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import RejectSheet from '../../components/rejectSheet';
import {getUsername} from '../../utils/requestHelpers';
import useController from './controller';
import styles from './styles';

const FamilyRequestDetails = () => {
  const viewStyle = useStyle(styles);

  const {
    name,
    bgColor,
    profileImg,
    statusTagType,
    statusLabel,
    cardDetailsData,
    item,
    isKidAccount,
    isPending,
    actionLoading,
    selectedItem,
    onApprovePress,
    onRejectPress,
    onCancelPress,
    delinkConfirmSheetRef,
    handleDelinkConfirm,
    mobileConfirmSheetRef,
    handleMobileConfirm,
    rejectConfirmSheetRef,
    confirmReject,
    cancelConfirmSheetRef,
    confirmCancel,
  } = useController();

  const footerProps: IScreenFooterProps | undefined = useMemo(() => {
    if (!isPending) return undefined;

    if (isKidAccount) {
      return {
        primaryButton: {
          label: {key: 'CancelRequest.Button'},
          onPress: onCancelPress,
          loading: actionLoading,
        },
      };
    }

    return {
      horizontal: true,
      secondaryButton: {
        label: {key: 'Reject.Button'},
        onPress: onRejectPress,
      },
      primaryButton: {
        label: {key: 'Approve.Button'},
        onPress: onApprovePress,
        loading: actionLoading,
      },
    };
  }, [
    isPending,
    isKidAccount,
    actionLoading,
    onApprovePress,
    onRejectPress,
    onCancelPress,
  ]);

  const selectedName = useMemo(() => getUsername(selectedItem), [selectedItem]);

  return (
    <ScreenWithScroll
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: {key: 'FWRevamp.RequestDetails.Title'},
      }}
      footerProps={footerProps}>
      <View style={viewStyle.profileSection}>
        <Avatar
          text={item?.profilePicture ? undefined : name}
          imageName={item?.profilePicture ? profileImg : undefined}
          backgroundColor={bgColor}
          size="large"
        />
        <View style={viewStyle.nameStatusContainer}>
          <Title label={name as any} />
          <Tags
            type={statusTagType as any}
            size="XS"
            label={statusLabel}
          />
        </View>
      </View>

      <View style={viewStyle.contentStyle}>
        <CardDetails cellType="KeyValCellView" data={cardDetailsData} />
      </View>

      {/* Delink approve confirmation */}
      <ConfirmSheet
        ref={delinkConfirmSheetRef}
        onConfirm={handleDelinkConfirm}
        titleLabel={{key: 'FWRevamp.Delink.Title'}}
        descriptionLabel={{
          key: 'FWRevamp.Delink.Description',
          interpolationMap: {Name: selectedName},
        }}
        confirmButtonLabel={{key: 'Confirm.Button'}}
        cancelButtonLabel={{key: 'Back.Button'}}
        iconName="Insufficient"
      />

      {/* Change mobile approve confirmation */}
      <ConfirmSheet
        ref={mobileConfirmSheetRef}
        onConfirm={handleMobileConfirm}
        titleLabel={{key: 'FWRevamp.Confirm.Title'}}
        descriptionLabel={{
          key: 'FWRevamp.Confirm.Description',
          interpolationMap: {mobileNum: selectedItem?.mobileNumber || ''},
        }}
        confirmButtonLabel={{key: 'Confirm.Button'}}
        cancelButtonLabel={{key: 'Back.Button'}}
        iconName="Mobile2"
      />

      {/* Reject bottom sheet */}
      <RejectSheet
        ref={rejectConfirmSheetRef}
        selectedItem={selectedItem}
        onConfirmReject={confirmReject}
      />

      {/* Cancel request confirmation (requester) */}
      <ConfirmSheet
        ref={cancelConfirmSheetRef}
        onConfirm={confirmCancel}
        titleLabel={{key: 'FWRevamp.CancelReq.Title'}}
        descriptionLabel={{key: 'FWRevamp.CancelReq.Decription'}}
        confirmButtonLabel={{key: 'CancelRequest.Button'}}
        cancelButtonLabel={{key: 'NoThanks.Button'}}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(FamilyRequestDetails);
