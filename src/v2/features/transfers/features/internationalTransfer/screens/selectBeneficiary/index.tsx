// @ts-nocheck
import React, { useCallback, useMemo, useRef } from 'react';
import { useNavigation } from '@react-navigation/core';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import SectionHeader from 'src/v2/components/molecules/sectionHeader';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import { useController, IBeneficiaryListItem } from './useController';
import {
  InternationalTransferScreenNames,
  TransferJourneyMode,
} from '../../types';
import { Section } from 'src/v2/components/organisms/screenSectionList';
import BeneficiaryItem from 'src/v2/features/transfers/components/beneficiaryItem';
import { SanctionCheckModal, ISanctionCheckModalRef } from '../../components';
import View from 'src/v2/components/atoms/view';
import TransferActionCard from 'src/v2/features/transfers/components/transferActionCard';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { BeneficiaryScreens } from '../../../beneficiaries/types';
import { BENEFICIARY_STATUS } from '../../constants';

const SelectBeneficiary: React.FC = () => {
  const navigation = useNavigation<any>();
  const {
    isLoading,
    globalWallet,
    walletName,
    isGlobalWalletFlow,
    version,
    fetchData,
    selectBeneficiary,
    groupingFunction,
    goToScreen,
    selectedMtoId,
  } = useController();

  const sanctionCheckModalRef = useRef<ISanctionCheckModalRef>(null);

  const onItemPress = useCallback(
    async (item: any) => {
      const beneficiaryId = item?.beneficiaryId || item?.id;

      if (!beneficiaryId) {
        return;
      }
     if ((item as any).status != BENEFICIARY_STATUS.ACTIVE || (item as any).status == BENEFICIARY_STATUS.MORE_INFO_NEEDED) {
        navigation.navigate(PrivateRoutes.BENEFICIARIES.ALL, {
          screen: BeneficiaryScreens.INTERNATIONAL_DETAILS,
          params: {
            beneficiaryId,
            journeyMode: isGlobalWalletFlow
              ? TransferJourneyMode.GLOBAL_WALLET_SERVICE
              : TransferJourneyMode.TRANSFER,
          },
        });
        return;
      }

      // BeneficiaryItem uses the old beneficiary shape; we only need beneficiaryId here
      const canProceed = await selectBeneficiary(
        {
          beneficiaryId,
          accountHolderName: item?.accountHolderName,
          nickName: item?.nickName,
          countryCode: item?.countryCode,
          status: item?.status,
        },
        {
          onSanctionBlocked: () => sanctionCheckModalRef.current?.open(),
        }
      );
      if (!canProceed) return;
      if (isGlobalWalletFlow) {
        goToScreen?.(InternationalTransferScreenNames.ENTER_AMOUNT);
      } else {
        goToScreen?.(
          InternationalTransferScreenNames.PURPOSE_OF_TRANSFER,
          { screenNameSuffix: selectedMtoId }
        );
      }
    },
    [isGlobalWalletFlow, navigation, selectBeneficiary, selectedMtoId]
  );

  const renderItem = useCallback(
    (
      item: IBeneficiaryListItem,
      index: number,
      section: Section<IBeneficiaryListItem>
    ) => {
      return (
        <BeneficiaryItem
          item={item as any}
          selectedChip="INTERNATIONAL"
          onPress={onItemPress}
        />
      );
    },
    [onItemPress]
  );

  const renderSectionHeader = useCallback(
    (section: Section<IBeneficiaryListItem>) => {
      return <SectionHeader header={{ label: { key: section.title || '' } }} />;
    },
    []
  );

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'BOTH',
      headerLabel: walletName || { key: 'neopRemitt.SelectBne.Title' },
      subTitleLabel: walletName
        ? undefined
        : { key: 'neopRemitt.SelectBne.Description' },
    }),
    [walletName, isGlobalWalletFlow]
  );

  const headerView = useMemo(() => {
    if (!walletName || !isGlobalWalletFlow) {
      return null;
    }

    return (
      <TransferActionCard
        title={{ key: 'AddNewBeneficiary.Button' }}
        subtitle={{ key: 'neopRemitt.TransB.Des2' }}
        iconName="userAdd_revamp"
        ishorizontal
        onPress={() =>
          navigation.navigate(PrivateRoutes.BENEFICIARIES.ALL, {
            screen: BeneficiaryScreens.INTERNATIONAL_ADD,
            params: {
              isGlobalWalletFlow: true,
              startAtDetails: true,
              globalWallet,
            },
          })
        }
      />
    );
  }, [globalWallet, isGlobalWalletFlow, navigation, walletName]);

  const searchProps = useMemo(
    () => ({
      placeholderKey: 'neopRemitt.SelectBne.SearchPlaceholder',
    }),
    []
  );

  return (
    <>
      <ScreenWithSectionList<IBeneficiaryListItem>
        headerProps={headerProps}
        searchProps={searchProps}
        headerView={headerView}
        fetchData={fetchData}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        groupingFunction={groupingFunction}
        refreshable={true}
        isIdel={isLoading}
        version={version}
        emptyViewProps={{
          iconName:"RevampUserWorld",
          subTitleKey: { key: 'beneficiaries.messages.noBeneficiaries' },
           cta: {
          label: { key: 'AddNewBeneficiary.Button' },
          iconName: 'plus',
          onPress: () =>
            navigation.replace(PrivateRoutes.BENEFICIARIES.ALL, {
              screen: PrivateRoutes.BENEFICIARIES.ADD_INTERNATIONAL,
              params: isGlobalWalletFlow ? {
                isGlobalWalletFlow: true,
                startAtDetails: true,
                globalWallet,
              } : {},
            }),
        },
        }}
        errorViewProps={{
          subTitleLabel: { key: 'General.ErrorMessage' },
        }}
      />
      <SanctionCheckModal ref={sanctionCheckModalRef} />
    </>
  );
};

export default React.memo(SelectBeneficiary);
