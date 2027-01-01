/**
 * Wallet Selection Screen for International Wallet Beneficiary Creation
 *
 * Displays available wallets for international transfers in a single-column list.
 * Each wallet includes country, MTO type, and currency information.
 * Supports search functionality to filter wallets by name.
 */

import React, {useCallback, useMemo} from 'react';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import {useController} from './useController';
import WalletItem from '../../../../components/WalletItem';
import {IWallet} from '../../../../types';

const WalletsScreen: React.FC = () => {
  const {handleSelectWallet, fetchData} = useController();

  // Render a single wallet item
  const renderItem = useCallback(
    (wallet: IWallet): React.ReactElement => (
      <WalletItem walletItem={wallet} onSelect={handleSelectWallet} />
    ),
    [handleSelectWallet]
  );

  const headerProps = useMemo(
    () => ({
      headerLabel: {key: 'GlobalWalletTransfer.Header'},
      subTitleLabel: {key: 'InTransfer.golbalBenif.Title2'},
      closeIndicator: 'POP' as const,
    }),
    []
  );

  const searchProps = useMemo(
    () => ({
      placeholderKey: 'SearchByCountry.Placeholder',
    }),
    []
  );

  const emptyViewProps = useMemo(
    () => ({
      iconName: 'wallet',
      titleKey: {
        key: 'GlobalWalletTransfer.EmptyTitle',
        interpolationMap: {defaultValue: 'No wallets found'},
      },
      subTitleKey: {
        key: 'GlobalWalletTransfer.EmptyDescription',
        interpolationMap: {
          defaultValue: 'Try searching with a different country or wallet name',
        },
      },
    }),
    []
  );

  return (
    <ScreenWithListView<IWallet>
      fetchData={fetchData}
      renderItem={renderItem}
      headerProps={headerProps}
      searchProps={searchProps}
      emptyViewProps={emptyViewProps}
      refreshable={true}
      pageCount={100}
      withoutBackground={true}
      skeletonNumber={10}
    />
  );
};

export default React.memo(WalletsScreen);
