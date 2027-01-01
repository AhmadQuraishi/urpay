import React, { useCallback, useMemo, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';

import { useSelector } from 'react-redux';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import Card from 'src/v2/components/atoms/card';
import Carousel from 'src/v2/components/atoms/carousel';
import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import { DISCLAMIER_TYPES } from 'src/v2/components/molecules/disclaimer/constants';
import VerticalCellView from 'src/v2/components/molecules/verticalCellView';
import ActionBar from 'src/v2/components/organisms/actionBar';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import { CellType } from 'src/v2/components/organisms/cardDetails/constants';
import CardDetailsWithTransactions from 'src/v2/components/organisms/cardDetailsWithTransactions';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import ConfirmSheet from 'src/v2/components/templates/sheets/confirmSheet';
import { getUserWallets } from 'urpay/redux/redux.selectors';
import { getScreenWidth } from 'urpay/utils/dimensionsUtil';
import { Util } from 'urpay/utils/index';
import styles from './styles';
import useController from './useController';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';
import { BENEFICIARY_STATUS } from '../../../../internationalTransfer/constants';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

export default function InternationalBeneficiaryDetails() {
  const style = useStyle(styles);
  const {
    details,
    fullName,
    badgeIconName,
    confirmDeleteRef,
    confirmDelete,
    actionItems,
    isActive,
    statusColor,
    statusTranslationKey,
    mtoOptions,
    handleMtoPress,
    getMtoIconName,
    loading,
  } = useController();
  const { AppStylesV2 } = useTheme();
  const carouselRef = useRef<any>(null);
  const navigation = useNavigation<any>();
  const beneficiaryDetails = useMemo(() => {
    if (!details) {
      return [];
    }
    return [
      {
        id: 'fullName',
        title: { key: 'neopRemitt.BenPDet.Label1' },
        subtitle: details?.firstName + ' ' + details?.lastName || 'N/A',
      },
      {
        id: 'nickname',
        title: { key: 'neopRemitt.BenPDet.Label2' },
        subtitle: details?.nickName || 'N/A',
      },
      {
        id: 'relationship',
        title: { key: 'neopRemitt.BenPDet.Label3' },
        subtitle: details?.relationship
          ? {
              key: `general.relation_ship_moneygram_lov.${details.relationship}`,
            }
          : 'N/A',
      },
      {
        id: 'deliveryOption',
        title: { key: 'neopRemitt.BenPDet.Label4' },
        subtitle: details?.deliveryOption
          ? { key: `beneficiaries.${details.deliveryOption}` }
          : 'N/A',
      },
    ];
  }, [details]);

  const handleMoreInfoNeededPress = useCallback(() => {
    if (details?.status === BENEFICIARY_STATUS.MORE_INFO_NEEDED) {
      navigation.navigate(PrivateRoutes.REMITTANCE.AMLOCK_FROM, {
        beneficiaryId: details?.beneficiaryId,
      });
    }
  }, [details, navigation]);
  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: { key: 'neopLocal.BenefDets.Title' },
        closeIndicator: 'POP',
      }}
      screenLoader={loading}
      style={style.screenStyle}
    >
      <View style={style.profileSection}>
        <VerticalCellView
          text={fullName}
          iconName={badgeIconName}
          badgeCountryCode={details?.countryCode}
          title={fullName}
          subtitle={Util.Functions.getCountryNameFromCode(details?.countryCode)}
          size="large"
          badgeSize="large"
        />
        {details?.status &&
          details?.status != BENEFICIARY_STATUS.MORE_INFO_NEEDED && (
            <View
              style={[style.statusTag, { backgroundColor: `${statusColor}1A` }]}
            >
              <Icon name="info" fill={statusColor} height={12} width={12} />
              <Text
                label={{ key: statusTranslationKey }}
                textSize="XXS"
                color={statusColor}
              />
            </View>
          )}
      </View>
      {details && (
        <View style={style.actionButtonsContainer}>
          <ActionBar actionItems={actionItems} />
        </View>
      )}

      {details?.status === BENEFICIARY_STATUS.MORE_INFO_NEEDED && (
        <Disclaimer
          message={{ key: 'neopInterna.BenDetails.MoreInfoNeeded' }}
          type={DISCLAMIER_TYPES.WARNING}
          actionLabel={{ key: 'neopInterna.BenDetails.MoreInfoNeededButton' }}
          onActionPress={handleMoreInfoNeededPress}
          showCloseButton={false}
        />
      )}

      {details && (
        <CardDetails
          cellType={CellType.KEY_VAL_CELL_VIEW}
          data={beneficiaryDetails}
        />
      )}
      {isActive && mtoOptions && mtoOptions.length > 0 && (
        <Card style={style.mtoIconContainer}>
          <Text
            label={{ key: 'IntTransfer.Manage.Section' }}
            textSize="L"
            color={AppStylesV2.content_heading}
            style={style.transferOptionsTitle}
          />
          <Carousel
            ref={carouselRef}
            data={mtoOptions}
            itemWidth={getScreenWidth(33) - 64 / 3}
            itemHeight={120}
            end={getScreenWidth(8)}
            gap={8}
            renderItem={({ item: mto }: { item: string; index: number }) => {
              return (
                <VerticalCellView
                  title={mto}
                  iconName={getMtoIconName(mto)}
                  iconInCenter={false}
                  size="mediumI"
                  textSize="M"
                  textColor={AppStylesV2.content_body}
                  numberOfLines={1}
                  onPress={() => handleMtoPress(mto)}
                />
              );
            }}
          />
        </Card>
      )}
      <CardDetailsWithTransactions
        navigationConfig={{
          header: {
            title: { key: 'neopInterna.TransTT.Title1' },
            subtitle: { key: 'neopInterna.TransTT.Description' },
          },
          filters: {
            available: [],
          },
          hideAccountStatement: true,
          hideBanner: true,
          params: details?.beneficiaryId
            ? {
                targetBenificiaryId: details.beneficiaryId,
              }
            : undefined,
        }}
      />
      <PageSpace size={40} />
      <ConfirmSheet
        ref={confirmDeleteRef}
        titleLabel={{ key: 'neopInterna.DBenif.Title1' }}
        descriptionLabel={{ key: 'neopInterna.DBenif.Description1' }}
        confirmButtonLabel={{ key: 'Delete.Button' }}
        closeClickOutSide
        cancelButtonLabel={{ key: 'Cancel.Button' }}
        iconName="trash"
        iconFill={AppStylesV2.background_negative}
        onConfirm={confirmDelete}
      />
    </ScreenWithScroll>
  );
}
