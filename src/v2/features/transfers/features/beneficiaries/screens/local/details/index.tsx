import React, {useMemo} from 'react';

import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import AvatarView from 'src/v2/components/atoms/avatar';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import ActionBar from 'src/v2/components/organisms/actionBar';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import ConfirmSheet from 'src/v2/components/templates/sheets/confirmSheet';
import styles from './styles';
import useController from './useController';
import CardDetailsWithTransactions from 'src/v2/components/organisms/cardDetailsWithTransactions';
import {useSelector} from 'react-redux';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';

export default function BeneficiaryDetails() {
  const style = useStyle(styles);
  const {
    details,
    fullName,
    ibanPretty,
    badgeIconName,
    confirmDeleteRef,
    confirmDelete,
    actionItems,
    loading,
  } = useController();
  const {AppStylesV2} = useTheme();
  const useWallet = useSelector(getUserWallets)[0];

  return (
    <ScreenWithScroll
      enableKeyboardAvoidance
      screenLoader={loading}
      headerProps={{
        headerLabel: {key: 'neopLocal.BenefDets.Title'},
        closeIndicator: 'POP',
      }}>
      <View style={style.profileSection}>
        <AvatarView
          size="large"
          text={fullName}
          badgeIconName={badgeIconName}
          badgeSize="large"
        />
        <Text
          label={fullName}
          textSize="L"
          color={AppStylesV2.content_heading}
        />
        <Text
          label={ibanPretty}
          textSize="XS"
          color={AppStylesV2.content_paragraph}
        />
      </View>
      {details && (
        <View style={style.actionButtonsContainer}>
          <ActionBar actionItems={actionItems} />
        </View>
      )}

      <CardDetails
        cellType={CellType.KEY_VAL_CELL_VIEW}
        data={[
          {
            id: 'nickname',
            title: {key: 'neopLocal.ActivateBen.Label3'},
            subtitle: details?.nickName || 'N/A',
          },
          {
            id: 'bankName',
            title: {key: 'neopLocal.ActivateBen.Label2'},
            subtitle: details?.bankName || 'N/A',
          },
          {
            id: 'iban',
            title: {key: 'neopLocal.ActivateBen.Label1'},
            subtitle: ibanPretty || 'N/A',
          },
        ]}
      />
      <PageSpace />
      <CardDetailsWithTransactions
        navigationConfig={{
          header: {
            title: {key: 'neopLocal.Transactions.Title'},
            subtitle: {key: 'neopLocal.Transactions.Description'},
          },
          filters: {
            available: [],
          },
          hideBanner: true,
          hideAccountStatement: true,
          params: details?.beneficiaryId
            ? {
                targetBenificiaryId: details.beneficiaryId,
              }
            : undefined,
        }}
      />
      <ConfirmSheet
        ref={confirmDeleteRef}
        titleLabel={{key:"neopLocal.DeleteBen.Title"}}
        descriptionLabel={{key:"neopLocal.DeleteBen.Description"}}
        confirmButtonLabel={{key:"Delete.Button"}}
        cancelButtonLabel={{key:"Cancel.Button"}}
        iconName="trash"
        iconFill={AppStylesV2.background_negative}
        onConfirm={confirmDelete}
      />
    </ScreenWithScroll>
  );
}
