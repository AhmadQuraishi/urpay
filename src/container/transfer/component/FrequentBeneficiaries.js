import getTestId from 'urpay/utils/getTestId';
import React, {useRef, useState} from 'react';
import {FlatList, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {ListItemCard} from '../../../components/ListItemCard';
import {EmptyView} from '../../../components/emptyView';
import {ActivityIndicator} from '../../../components/ActivityIndicator';
import {Util} from 'urpay/utils';
import API from 'urpay/api';
import {TextV2} from 'urpay/components';
import {useFrequentBeneficiaryData} from 'src/container/transfer/hooks/useFrequentBeneficiaryData';
import NationalAddressModal from 'src/container/transfer/international/nationalAddress/NationalAddressModal';

export const FrequentBeneficiaries = () => {
  const [frequentUsers, setFrequentUsers] = useState(null);
  const {t} = useTranslation();
  const nationalAddressAlertModalRef = useRef();

  React.useEffect(() => {
    API.API_Calls.Beneficiaries.getFrequentBeneficiaries().then((res) => {
      setFrequentUsers([
        ...res.body?.beneficiaries,
        ...(res.body?.wallets || []).map((v) => ({...v, isUrpay: true})),
      ]);
    });
  }, []);

  return (
    <View
      {...getTestId('View.5555f980-e680-474d-b73a-45fbea434369')}
      style={{marginHorizontal: 15, flex: 1}}>
      {frequentUsers === null ? (
        <ActivityIndicator
          {...getTestId(
            'ActivityIndicator.4887e9ad-de8a-4ee4-adaa-5c6a9b2abcd8',
          )}
        />
      ) : (frequentUsers || [])?.length > 0 ? (
        <FlatList
          contentContainerStyle={{paddingBottom: 100}}
          data={frequentUsers || []}
          renderItem={({item, index}) => (
            <FrequentListItem
              item={item}
              index={index}
              length={frequentUsers?.length - 1}
              nationalAddressAlertModalRef={nationalAddressAlertModalRef}
            />
          )}
        />
      ) : (
        <EmptyView
          {...getTestId('EmptyView.e0645322-7430-447d-9863-36c08601bdd4')}
          title={t('IntTransfer.EmptyBen.Title')}
          icon={{
            name: 'FrequentTransfer',
            withBackground: true,
            iconSize: 64,
          }}
          descriptionStyle={{
            maxWidth: 239,
          }}
          description={t('IntTransfer.EmptyBen.Description')}
          containerStyle={{
            flex: 1,
            justifyContent: 'flex-start',
            paddingHorizontal: 30,
          }}
        />
      )}
      <NationalAddressModal ref={nationalAddressAlertModalRef} />
    </View>
  );
};

const FrequentListItem = ({
  item,
  index,
  length,
  nationalAddressAlertModalRef,
}) => {
  const {contactSelectionHandler, name, label, icon} =
    useFrequentBeneficiaryData(item, nationalAddressAlertModalRef);
  return (
    <ListItemCard
      index={index}
      {...getTestId(
        'ListItemCard.1ef9f27c-8c33-4e7c-8517-15d9525b9979.' + index,
      )}
      key={`frequentUsers-${item.otherWalletNameEn}-${index}`}
      onPress={contactSelectionHandler}
      mainText={
        <TextV2 style={{fontSize: 16, textTransform: 'capitalize'}}>
          {name}
        </TextV2>
      }
      subText={
        <TextV2 style={{fontSize: 12, color: '#6A7483', flex: 1}}>
          {label}
        </TextV2>
      }
      style={{backgroundColor: 'transparent', paddingHorizontal: 0}}
      textContainerStyle={{gap: 4}}
      icon={{
        name: item?.profilePicture
          ? Util.Functions.GetProfileImageURI(item.profilePicture)
          : name,
        bgColor: Util.Functions.GetNameBgColor(name),
        type: item?.profilePicture ? 'img' : 'text',
      }}
      isLast={index === length}
      secondaryIcon={icon}
    />
  );
};
