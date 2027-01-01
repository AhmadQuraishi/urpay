import React, {useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import useController from './controller';
import styles from './styles';

const ConfirmationScreen: React.FC = () => {
  const style = useStyle(styles);
  const {
    isSingleContact,
    isFamilyFlow,
    contactsData,
    amountDetailsData,
    noteData,
    familyBreakdownData,
    singleContactData,
    handleConfirm,
    handleEditContacts,
    isSubmitting,
    requestAmount,
  } = useController();

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      headerLabel: {key: 'neopMoneyReq.NewReq.Section1'},
      closeIndicator: 'POP',
    }),
    []
  );

  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'ReqMoney.AddMoney5.PrimaryButton'},
        onPress: handleConfirm,
        loading: isSubmitting,
        disabled: isSubmitting,
      },
    }),
    [handleConfirm, isSubmitting]
  );

  // Request To data for single contact - CellView type with avatar and amount
  const singleRecipientData = useMemo(() => {
    if (!isSingleContact || !singleContactData) return [];
    return [
      {
        id: 'recipient',
        avatar: {
          text: singleContactData.initials,
          imageName: singleContactData.image,
          badgeIconName: singleContactData.contact?.isURPay
            ? 'UrpayBadge'
            : undefined,
          size: 'medium' as const,
        },
        title:
          singleContactData.contactName ||
          singleContactData.contact?.mobile ||
          '-',
        subtitle: singleContactData.contact?.mobile || '-',
        button: {
          id: 'edit-recipient',
          iconName: 'pen' as const,
          type: 'text_action' as const,
          onPress: () => handleEditContacts(),
        },
      },
    ];
  }, [isSingleContact, singleContactData, requestAmount]);

  // Request To data for multiple contacts - CellView type with avatar and amount
  const multipleRecipientsData = useMemo(() => {
    if (isSingleContact) return [];
    return contactsData.map((contact) => ({
      id: contact.id,
      avatar: {
        text: contact.avatar?.text || '?',
        imageName: contact.avatar?.imageName,
        badgeIconName: contact.avatar?.badgeIconName,
        size: 'medium' as const,
      },
      title: contact.title || '-',
      subtitle: contact.subtitle || '-',
      amount: `${contact.amount || '0'} SAR`,
    }));
  }, [isSingleContact, contactsData]);

  return (
    <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
      {/* Family Flow - Breakdown with fee detail (same as KidRequestMoney sheet) */}
      {isFamilyFlow ? (
        <>
          <CardDetails
            header={{
              label: {key: 'sendMoney.confirmation'},
            }}
            cellType={CellType.KEY_VAL_CELL_VIEW}
            data={familyBreakdownData}
          />
          <PageSpace />
        </>
      ) : (
        <>
          {/* Amount Details Section - CardDetails with header */}
          <CardDetails
            header={{
              label: {key: 'neopLocal.TeansferConf.Section3'},
            }}
            cellType={CellType.KEY_VAL_CELL_VIEW}
            data={amountDetailsData}
          />
          <PageSpace />

          {/* Request To Section - Single Contact */}
          {isSingleContact && singleRecipientData.length > 0 && (
            <>
              <CardDetails
                header={{
                  label: {key: 'neopMoneyReq.Confirm.Section'},
                }}
               
                headerStyle={{gap: 0}}
                cellType={CellType.CELL_VIEW}
                data={singleRecipientData}
                style={style.cardDetails}
              />
              <PageSpace />
            </>
          )}

          {/* Request To Section - Multiple Contacts */}
          {!isSingleContact && multipleRecipientsData.length > 0 && (
            <>
              <CardDetails
                header={{
                  label: {key: 'neopDashboard.TurnOn.Section9'},
                }}
                tailIcon={{
                  name: 'OutlinedEditPen',
                  type: 'text_action',
                  onPress: handleEditContacts,
                }}
                headerStyle={{gap: 0}}
                cellType={CellType.CELL_VIEW}
                data={multipleRecipientsData}
                style={style.cardDetails}
              />
              <PageSpace />
            </>
          )}

          {/* Notes Section - CardDetails with header */}
          <CardDetails
            header={{label: {key: 'MoneyReq.AddNote.PlaceHolder'}}}
            cellType={CellType.KEY_VAL_CELL_VIEW}
            data={noteData}
          />
        </>
      )}
    </ScreenWithScroll>
  );
};

export default React.memo(ConfirmationScreen);
