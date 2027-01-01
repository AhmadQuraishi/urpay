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
import Loader from 'src/v2/components/atoms/loader';
import ConfirmSheet from 'src/v2/components/templates/sheets/confirmSheet';
import Sheet from 'src/v2/components/templates/sheets/sheet';
import RequestListItem from 'src/v2/features/familyRequests/components/requestListItem';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import { useController } from './useController';
import styles from './styles';

const ParentApprovalPending = () => {
  const { t } = useTranslation();
  const { AppStylesV2 } = useTheme();
  const viewStyles = useStyle(styles);

  const {
    item,
    isLoadingItem,
    hideJuniorSection,
    notJuniorSheetRef,
    logoutSheetRef,
    onLogOut,
    onConfirmLogOut,
    openNotJuniorSheet,
    handleNotJuniorConfirm,
  } = useController();

  return (
    <Screen
      headerProps={{
        closeIndicator: 'CUSTOM',
        leftComponent: (
          <Button
            type="icon_button"
            iconName="logout#revamp"
            appearance="button_small"
            onPress={onLogOut}
          />
        ),
      }}
    >
      <View style={viewStyles.contentContainer}>
        <Icon name="time" width={140} height={140} />
        <Title
          label={t('NewFWUi.ParentApproval.Title')}
          align="center"
          color={AppStylesV2.content_body}
        />
        <SubTitle
          label={t('NewFWUi.ParentApproval.Description')}
          align="center"
          color={AppStylesV2.content_paragraph}
        />
        <View style={viewStyles.requestSpace} />
        {isLoadingItem ? (
          <Loader />
        ) : item ? (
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
      {hideJuniorSection ? null : (
        <View style={viewStyles.juniorButton}>
          <Link
            label={t('ImNotJunior.Button')}
            textSize="S"
            weight="light"
            onPress={openNotJuniorSheet}
          />
        </View>
      )}
      <ConfirmSheet
        ref={notJuniorSheetRef}
        titleLabel={t('NewFWUi.Junior.Title')}
        descriptionLabel={t('NewFWUi.Junior.Decription')}
        confirmButtonLabel={t('Confirm.Button')}
        cancelButtonLabel={t('No.Button')}
        onConfirm={handleNotJuniorConfirm}
        onCancel={() => notJuniorSheetRef.current?.close()}
      />
      <Sheet
        ref={logoutSheetRef}
        sheetSize="S"
        footerComponent={
          <View style={viewStyles.logoutButtonsRow}>
            <View style={viewStyles.logoutButtonHalf}>
              <Button
                type="primary_default"
                appearance="button_large"
                label={{ key: 'Logout.Button' }}
                onPress={onConfirmLogOut}
              />
            </View>
            <View style={viewStyles.logoutButtonSpacing} />
            <View style={viewStyles.logoutButtonHalf}>
              <Button
                type="secondary_default"
                appearance="button_large"
                label={{ key: 'Cancel.Button' }}
                onPress={() => logoutSheetRef.current?.close()}
              />
            </View>
          </View>
        }
      >
        <View style={viewStyles.logoutSheetContainer}>
          <Avatar
            iconName="logout#revamp"
            size="large"
            fill={AppStylesV2.content_action}
            backgroundColor={AppStylesV2.content_tertiary}
          />
          <Title
            label={t('Pro&More.Logout.Title1')}
            align="center"
            color={AppStylesV2.content_body}
            style={viewStyles.logoutSheetTitle}
          />
          <SubTitle
            label={t('Pro&More.Logout.Des1')}
            align="center"
            color={AppStylesV2.content_paragraph}
          />
        </View>
      </Sheet>
    </Screen>
  );
};

export default ParentApprovalPending;
