import React from 'react';
import { useTranslation } from 'react-i18next';
import Screen from 'src/v2/components/templates/screens/screen';
import View from 'src/v2/components/atoms/view';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Link from 'src/v2/components/atoms/link';
import Button from 'src/v2/components/atoms/button';
import Icon from 'src/v2/components/atoms/media/icon';
import Avatar from 'src/v2/components/atoms/avatar';
import Sheet from 'src/v2/components/templates/sheets/sheet';
import RequestListItem from 'src/v2/features/familyRequests/components/requestListItem';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import { useController } from './useController';
import styles from './styles';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';

const ApprovalPendingScreen = () => {
  const { t } = useTranslation();
  const { AppStylesV2 } = useTheme();
  const viewStyles = useStyle(styles);

  const {
    item,
    isLoadingItem,
    isRejected,
    descriptionText,
    primaryButtonLabelKey,
    notJuniorSheetRef,
    logoutSheetRef,
    unlinking,
    onLogOut,
    onConfirmLogOut,
    openNotJuniorSheet,
    handleNotJuniorConfirm,
    onPrimaryButtonPress,
  } = useController();

  return (
    <Screen
      headerProps={{
        closeIndicator: 'CUSTOM',
        leftComponent: (
          <Button
            iconName="logout#revamp"
            appearance="button_small"
            onPress={onLogOut}
          />
        ),
      }}
      footerProps={
        isLoadingItem
          ? undefined
          : {
              ...(isRejected
                ? {
                    primaryButton: {
                      label: { key: primaryButtonLabelKey },
                      onPress: onPrimaryButtonPress,
                    },
                  }
                : {}),
              bottomChildren: (
                <View style={viewStyles.juniorButton}>
                  <Link
                    label={t('ImNotJunior.Button')}
                    textSize="S"
                    weight="light"
                    onPress={openNotJuniorSheet}
                  />
                </View>
              ),
            }
      }
    >
      <View style={viewStyles.contentContainer}>
        <View
          skeleton={isLoadingItem}
          style={{ width: 140, height: 140, borderRadius: 70 }}
        >
          {isLoadingItem ? null : (
            <Icon name={isRejected ? 'warning4' : 'time'} width={140} height={140} />
          )}
        </View>
        <PageSpace/>
        <Title
          label={isRejected ? t('NewFWUi.Rejected.Title') : t('NewFWUi.ParentApproval.Title')}
          align="center"
          color={AppStylesV2.content_body}
          skeleton={isLoadingItem}
        />
        <PageSpace/>
        <SubTitle
          label={descriptionText}
          align="center"
          color={AppStylesV2.content_paragraph}
          skeleton={isLoadingItem}
        />
        <View style={viewStyles.requestSpace} />
        {isLoadingItem || isRejected ? null : item ? (
          <View style={viewStyles.requestItemContainer}>
            <RequestListItem
              item={item}
              isLogin
              onPressReject={() => {}}
              onPressApprove={() => {}}
              onRefreshRequest={() => {}}

            />
          </View>
        ) : null}
      </View>

      <Sheet
        ref={notJuniorSheetRef}
        sheetSize="S"
        footerComponent={
          <View style={viewStyles.sheetButtonsRow}>
            <View style={viewStyles.sheetButtonHalf}>
              <Button
                type="secondary_default"
                appearance="button_large"
                label={{ key: 'No.Button' }}
                onPress={() => notJuniorSheetRef.current?.close()}
              />
            </View>
            <View style={viewStyles.sheetButtonSpacing} />
            <View style={viewStyles.sheetButtonHalf}>
              <Button
                type="primary_default"
                appearance="button_large"
                label={{ key: 'Confirm.Button' }}
                onPress={handleNotJuniorConfirm}
              />
            </View>
          </View>
        }
      >
        <View style={viewStyles.sheetContentContainer}>
          <Title
            label={t('NewFWUi.Junior.Title')}
            align="center"
            color={AppStylesV2.content_body}
            style={viewStyles.sheetTitle}
          />
          <SubTitle
            label={t('NewFWUi.Junior.Decription')}
            align="center"
            color={AppStylesV2.content_paragraph}
          />
        </View>
      </Sheet>
      <Sheet
        ref={logoutSheetRef}
        sheetSize="S"
        footerComponent={
          <View style={viewStyles.sheetButtonsRow}>
            <View style={viewStyles.sheetButtonHalf}>
              <Button
                type="primary_default"
                appearance="button_large"
                label={{ key: 'UnlinkDevice.Button' }}
                onPress={onConfirmLogOut}
                loading={unlinking}
              />
            </View>
            <View style={viewStyles.sheetButtonSpacing} />
            <View style={viewStyles.sheetButtonHalf}>
              <Button
                type="secondary_default"
                appearance="button_large"
                label={{ key: 'Cancel.Button' }}
                onPress={() => logoutSheetRef.current?.close()}
                disabled={unlinking}
              />
            </View>
          </View>
        }
      >
        <View style={viewStyles.sheetContentContainer}>
          <Avatar
            iconName="logout#revamp"
            size="large"
            fill={AppStylesV2.content_action}
            backgroundColor={AppStylesV2.content_tertiary}
          />
          <Title
            label={t('ProfileSet.Unlink.Title')}
            align="center"
            color={AppStylesV2.content_body}
            style={viewStyles.sheetTitle}
          />
          <SubTitle
            label={t('ProfileSet.Unlink.Description')}
            align="center"
            color={AppStylesV2.content_paragraph}
          />
        </View>
      </Sheet>
    </Screen>
  );
};

export default ApprovalPendingScreen;
