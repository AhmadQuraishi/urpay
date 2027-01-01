import React, {useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import View from 'src/v2/components/atoms/view';
import CellView from 'src/v2/components/molecules/cellView';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {
  BUTTON_TYPES,
  BUTTON_APPEARANCE,
} from 'src/v2/components/atoms/button/constants';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import SectionHeader from 'src/v2/components/molecules/sectionHeader';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import styles from './styles';
import useController from './useController';
import { AppStylesV2 } from 'src/AppV2.style';

const ConfirmOneTimeTransferScreen: React.FC = () => {
  const style = useStyle(styles);

  const {
    amount,
    purpose,
    purposeIcon,
    note,
    beneficiaryName,
    mobile,
    formattedMobile,
    // fees/vat/total are available via controller but not used in this screen
    contact,
    handleConfirm,
    handleEditAmount,
    handleEditPurpose,
    handleEditNote,
    handleEditMobile,
    loading,
    disabled,
    prefixCode
  } = useController();

  const headerProps: IScreenHeaderProps = useMemo(() => {
    return {
      headerLabel: {key: 'neopRemit.ConDet.Title'},
       closeIndicator: 'BOTH'
    };
  }, []);

  const footerProps: IScreenFooterProps = useMemo(() => {
    return {
      primaryButton: {
        label: {key: 'Confirm.Button'},
        onPress: handleConfirm,
        loading: loading,
        disabled: loading || disabled,
      },
    };
  }, [handleConfirm, loading, disabled]);

  const amountDetailsData = useMemo(
    () => [
      {
        id: 'amount',
        title: {key: 'neopLocal.TeansferConf.Label5'},
        button: {
          id: 'edit-amount',
          iconName: 'pen',
          onPress: handleEditAmount,
          amount: {value: amount},
          appearance: BUTTON_APPEARANCE.INPUT_FIELD_BUTTON,
          type: BUTTON_TYPES.TERTIARY_DEFAULT,
          style: style.amountCell,
        },
      },
    ],
    [amount, style.amountCell, handleEditAmount]
  );

  const purposeData = useMemo(
    () => [
      {
        id: 'purpose',
        title: {key: purpose},
        subtitle: '',
        avatar: {iconName: purposeIcon, size: 'small' as const, backgroundColor: 'transparent'},

        button: {
          id: 'edit-purpose',
          iconName: 'pen',
          type: BUTTON_TYPES.TEXT_ACTION,
          onPress: handleEditPurpose,
        },
      },
    ],
    [handleEditPurpose, purposeIcon, purpose]
  );

  const noteData = useMemo(
    () => [
      {
        id: 'note',
        title: note?.trim() ? note : '-',
        subtitle: '',
        trailingIconProps: {name: 'pen', onPress: handleEditNote},
      },
    ],
    [note, handleEditNote]
  );

  return (
    <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
      <CardDetails
        header={{label: {key: 'neopRemit.ConDet.Section1'}}}
        cellType={CellType.KEY_VAL_CELL_VIEW}
        data={amountDetailsData}
      />

      <PageSpace />

      <View style={style.beneficiaryContainer}>
        <SectionHeader
          style={style.header}
          header={{label: {key: 'neopRemit.ConDet.Section2'}}}
        />
        <CellView
          id={'sent-to'}
          avatar={{
            iconName: contact?.isURPay ? undefined : 'person#revamp',
            text: contact?.isURPay ? (prefixCode || beneficiaryName?.[0]) : undefined,
            badgeIconName:
              contact?.isURPay || contact?.isUrpay ? 'UrpayBadge' : undefined,
            size: 'small',
          fill:AppStylesV2.content_inverted,
            backgroundColor: !contact?.isURPay ? AppStylesV2.primary_300 : undefined,
          }}
          contentStyle={style.cellContentStyle}
          title={beneficiaryName || formattedMobile || mobile || '-'}
          subtitle={formattedMobile || mobile || '-'}
          // onPress={handleEditMobile}
          // button={{
          //   id: 'edit-mobile',
          //   iconName: 'pen',
          //   type: BUTTON_TYPES.TEXT_ACTION,
          //   onPress: () => handleEditMobile(),
          // }}
        />
      </View>
      <PageSpace />

      <CardDetails
        header={{label: {key: 'neopRemit.ConDet.Section3'}}}
        cellType={CellType.CELL_VIEW}
        data={purposeData}
      />

      <PageSpace />

      <CardDetails
        header={{label: {key: 'neopRemit.ConDet.Section4'}}}
        cellType={CellType.KEY_VAL_CELL_VIEW}
        data={noteData}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(ConfirmOneTimeTransferScreen);
