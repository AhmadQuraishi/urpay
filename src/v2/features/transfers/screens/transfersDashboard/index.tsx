import React, {useCallback, useMemo, useState} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import useController, {TransferAction} from './useController';
import SectionHeader from 'src/v2/components/molecules/sectionHeader';
import {Section} from 'src/v2/components/organisms/screenSectionList';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import View from 'src/v2/components/atoms/view';
import BeneficiaryItem from '../../components/beneficiaryItem';
import FrequentBeneficiaries from '../../components/frequentBeneficiaries';
import TransferActionCard from '../../components/transferActionCard';
import CellView from 'src/v2/components/molecules/cellView';
import {MusandEmployee} from '../../hooks/useMusand';
import Header from 'src/v2/components/atoms/header';
import Loader from 'src/v2/components/atoms/loader';
import {TBeneficiariesTypes} from '../../features/beneficiaries/types/index';
import {Util} from 'urpay/utils/index';
import {I18nManager, Platform, ScrollView} from 'react-native';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import { AdContainer } from 'src/v2/features/advertisements';
import {EntitlementWrapper} from 'src/components/entitlementWrapper';

export default function TransfersDashboard() {
  const viewStyle = useStyle(styles);
  const [refreshVersion] = useState(0);
  const [searchValue, setSearchValue] = useState('');

  const {
    fetchData,
    selectedChip,
    chipsList,
    emptyViewProps,
    errorViewProps,
    version,
    initialIndex,
    handleChipPress,
    groupingFunction,
    getBadgeIconName,
    handlePress,
    hasContactPermission,
    navigateToBeneficiaries,
    headerActions = [],
    adBannerProps,
    canShowFrequentBeneficiary,
  } = useController(refreshVersion, searchValue);

  const isKid = Util.Functions.isKidAccount();

  const renderSectionHeader = (section: Section<any>) => (
    <SectionHeader header={{label: section.title!}} />
  );

  const renderItem = useCallback(
    (item: TBeneficiariesTypes) => {
      if (!item) {
        return null;
      }

      if (!canShowFrequentBeneficiary) {
        const musandItem = item as unknown as MusandEmployee;
        return (
          <CellView
            {...musandItem}
            onPress={(_, cellItem) => handlePress?.(cellItem)}
          />
        );
      }

      const badgeIconName = getBadgeIconName?.(item);

      return (
        <BeneficiaryItem
          item={item}
          selectedChip={selectedChip}
          badgeIconName={badgeIconName}
          onPress={handlePress}
          showInviteButton={false}
        />
      );
    },
    [canShowFrequentBeneficiary, selectedChip, getBadgeIconName, handlePress]
  );

  const ActionView = useMemo(
    () => (headerActions.length > 3 ? ScrollView : View),
    [headerActions.length]
  );

  const quickActionCardWidth = useMemo(
    () => (getScreenWidth(100) - 32) / Math.min(3, headerActions.length),
    [headerActions.length]
  );

  return (
    <>
      <ScreenWithSectionList<any>
        isReversed
        disableBottomPadding
        contentStyle={{paddingBottom: Platform.OS === 'ios' ? 68 : 0}}
        headerProps={{
          closeIndicator: 'CUSTOM',
          rightActions: [
            {
              iconName: 'twoUsersClose',
              onPress: navigateToBeneficiaries,
            },
          ],
          leftComponent: (
            <Header label={{key: 'Transfer.Header'}} headerStyle="SCREEN" />
          ),
        }}
        footerProps={{
          style: {paddingBottom: 0},
        }}
        filterProps={
          isKid
            ? undefined
            : {
                chipsList,
                initialIndex,
                onPress: handleChipPress,
              }
        }
        searchProps={{
          placeholderKey: 'SearchBeneficiary.Placeholder',
          onSearchChange: (text: string) => {
            setSearchValue(text);
          },
        }}
        headerView={
          <View style={viewStyle.headerContainer}>
            {adBannerProps && (
              <View>
                <AdContainer {...adBannerProps} onLoadAd={() => {}} />
              </View>
            )}
            {!searchValue && headerActions.length > 0 && (
              <ActionView
                 {...(headerActions.length > 3
                  ? {
                      contentOffset: {
                        x: I18nManager.isRTL
                          ? -(
                              headerActions.length * quickActionCardWidth +
                              (headerActions.length - 1) * 16 -
                              (getScreenWidth(100) - 32)
                            )
                          : 0,
                      },
                    }
                  : {})}
                showsHorizontalScrollIndicator={false}
                horizontal={true}
                style={{width: '100%'}}>
                <View style={{flexDirection: 'row', gap: 16}}>
                  {headerActions.map((action: TransferAction) => (
                    <EntitlementWrapper key={action.iconName} pageKey={action.pageKey}>
                      <View
                        style={[
                          viewStyle.quickActionsRow,
                          headerActions.length > 3 && {
                            width: quickActionCardWidth,
                          },
                          {flex: 1},
                        ]}>
                        <TransferActionCard {...action} />
                      </View>
                    </EntitlementWrapper>
                  ))}
                </View>
              </ActionView>
            )}

            {canShowFrequentBeneficiary && !searchValue && (
              <FrequentBeneficiaries
                activeFilter={selectedChip}
                hasContactsPermission={hasContactPermission}
              />
            )}
          </View>
        }
        fetchData={fetchData}
        groupingFunction={groupingFunction}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        emptyViewProps={emptyViewProps!}
        errorViewProps={errorViewProps!}
        version={version}
        refreshable
        sectionListStyle={{
          contentContainerStyle: viewStyle.sectionListStyle,
        }}
      />
    </>
  );
}
