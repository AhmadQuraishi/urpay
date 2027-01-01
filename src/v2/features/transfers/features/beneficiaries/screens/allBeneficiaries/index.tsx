import React, {useCallback, useEffect, useRef, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {DeviceEventEmitter} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import useController from './useController';

import {useNavigation} from '@react-navigation/core';
import SectionHeader from 'src/v2/components/molecules/sectionHeader';
import {Section} from 'src/v2/components/organisms/screenSectionList';
import ScreenWithSectionList from 'src/v2/components/templates/screens/screenWithSectionList';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {TBeneficiariesTypes} from '../../types/index';
import {BeneficiaryScreens} from '../../types';
import {AppStylesV2} from 'src/AppV2.style';
import BeneficiaryItem from '../../../../components/beneficiaryItem';
import {BENEFICIARIES_TYPE} from '../../util/constant';
import {Util} from 'urpay/utils/index';
import {
  INTERNATIONAL_BENEFICIARY_CHANGE_EVENT,
  LOCAL_BENEFICIARY_CHANGE_EVENT,
} from 'src/v2/features/transfers/constants';

export default function AllBeneficiaries() {
  const style = useStyle(styles);
  const navigation = useNavigation();
  const [refreshVersion, setRefreshVersion] = useState<number | undefined>(
    undefined
  );
  const [searchValue, setSearchValue] = useState('');
  const isFirstMount = React.useRef(true);
  const isKid = Util.Functions.isKidAccount();

  useFocusEffect(
    useCallback(() => {
      if (isFirstMount.current) {
        isFirstMount.current = false;
        return;
      }
      setRefreshVersion((prev) => (prev === undefined ? 1 : prev + 1));
    }, [])
  );

  useEffect(() => {
    const refreshList = () => {
      setRefreshVersion((prev) => (prev === undefined ? 1 : prev + 1));
    };

    const internationalSub = DeviceEventEmitter.addListener(
      INTERNATIONAL_BENEFICIARY_CHANGE_EVENT,
      refreshList,
    );
    const localSub = DeviceEventEmitter.addListener(
      LOCAL_BENEFICIARY_CHANGE_EVENT,
      refreshList,
    );

    return () => {
      internationalSub.remove();
      localSub.remove();
    };
  }, []);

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
    handleBeneficiaryPress,
    handleInviteContact,
    isGlobalWalletFlow,
  } = useController(refreshVersion, searchValue);

  const listRef = useRef<any>(null);
  const handleAddBeneficiary = () => {
    // Navigate to appropriate add beneficiary flow based on selected chip
    // Since we're already inside the BeneficiariesDashboard stack, use BeneficiaryScreens enum
    if (isGlobalWalletFlow || selectedChip === BENEFICIARIES_TYPE.GLOBAL_WALLET) {
      // @ts-ignore
      navigation.navigate(BeneficiaryScreens.INTERNATIONAL_ADD_GLOBAL_WALLET, {
        isGlobalWalletFlow: true,
      });
    } else if (selectedChip === BENEFICIARIES_TYPE.INTERNATIONAL) {
      // @ts-ignore
      navigation.navigate(BeneficiaryScreens.INTERNATIONAL_ADD);
    } else {
      // @ts-ignore
      navigation.navigate(BeneficiaryScreens.ADD);
    }
  };

  const handleScanQR = () => handleAddBeneficiary();

  const renderSectionHeader = (section: Section<any>) => (
    <SectionHeader
      header={{label: section.title!}}
      style={style.sectionHeader}
    />
  );

  const renderItem = useCallback(
    (item: TBeneficiariesTypes) => {
      if (!item) {
        return null;
      }

      const badgeIconName = getBadgeIconName(item);

      return (
        <BeneficiaryItem
          item={item}
          selectedChip={selectedChip}
          badgeIconName={badgeIconName}
          onPress={handleBeneficiaryPress}
          onInvite={handleInviteContact}
        />
      );
    },
    [selectedChip, getBadgeIconName, handleBeneficiaryPress]
  );

  useEffect(() => {
    listRef.current?.reloadData?.();
  }, [selectedChip]);
  return (
    <ScreenWithSectionList<any>
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: {key: 'Beneficiaries.IconicButton'},
        subTitleLabel:{key:"neopLocal.Benef.Description2"},
        subTitleProp: {style: {marginBottom: 10}},
        rightActions: [
          // {
          //   iconName: 'QRIcon',
          //   iconColor: AppStylesV2.primary,
          //   onPress: handleScanQR,
          // },
          ...(selectedChip !== BENEFICIARIES_TYPE.CONTACT
            ? [
                {
                  iconName: 'Plus',
                  onPress: handleAddBeneficiary,
                },
              ]
            : []),
        ],
      }}
      filterProps={ isKid ? undefined : {
        chipsList,
        initialIndex,
        onPress: handleChipPress,
      }}
      searchProps={{
        placeholderKey: 'neopLocal.Benef.Placeholder',
        onSearchChange: (text: string) => {
          setSearchValue(text);
        },
      }}
      // skeletonNumber={10}
      fetchData={fetchData}
      groupingFunction={groupingFunction}
      renderItem={renderItem}
      renderSectionHeader={renderSectionHeader}
      emptyViewProps={emptyViewProps!}
      errorViewProps={errorViewProps!}
      version={version}
      refreshable
    />
  );
}
