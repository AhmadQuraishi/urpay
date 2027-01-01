import { useNavigation } from '@react-navigation/native';
import React, { useContext, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { PrivateRoutes } from 'src/routes/RoutesList';
import {
  getContactsList,
  getUserTierCode,
  getUserTierDetails,
} from 'urpay/redux/redux.selectors';
import getTestId from 'urpay/utils/getTestId';
import { AppHeader } from '../../../../components/AppHeaderV2';
import Button from '../../../../components/ButtonV2';
import { ContactList } from '../../../../components/contactsList';
import { Loader } from '../../../../components/Loader';
import { MultiStepFlowContext } from '../../../../components/MultiStepFlow/multiStepFlow';
import PageContainer from '../../../../components/PageContainer';
import { SearchInputV2 } from '../../../../components/SearchInputV2';
import Text from '../../../../components/TextV2';
import useDebounce from '../../../../hooks/useDebounce';
import { FilterDataWithSearchKey } from 'src/components/contactsList/Util';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

export const W2WSelectContacts = () => {
  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);
  const { t, i18n } = useTranslation();
  const multiStepContext = useContext(MultiStepFlowContext);

  const tierDetails = useSelector(getUserTierDetails);
  const isUserKid = tierDetails?.code === 'FAMILY';
  const navigation = useNavigation();
  const tierDetailsCode = useSelector(getUserTierCode);
  const reduxContactList = useSelector(getContactsList);

  const [searchKeyword, setSearchKeyword] = useState('');
  const [loading, setLoading] = useState(false);

  const debouncedSearchKeyword = useDebounce(searchKeyword, 300);

  const filteredContactsList = useMemo(() => {
    try {
      let _filteredContacts = reduxContactList;
      if (debouncedSearchKeyword?.length > 0) {
        _filteredContacts = FilterDataWithSearchKey(
          reduxContactList,
          ['fullName', 'mobile'],
          debouncedSearchKeyword.toLowerCase()
        );
      }
      return _filteredContacts.map((item) => {
        const isArbTier =
          item.tier === 'EXTERNAL_FAMILY' &&
          tierDetailsCode !== 'EXTERNAL_FAMILY';
        return { ...item, disabled: isArbTier };
      });
    } catch (error) {}
    return [];
  }, [reduxContactList, debouncedSearchKeyword]);

  const payThoughQRCode = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.SCAN_QR_CODE_SCREEN);
  };

  const { bottom } = useSafeAreaInsets();

  return (
    <View
      {...getTestId('View.0724c8c8-6002-485f-98c0-d9b85b71c678')}
      style={{
        flex: 1,
        backgroundColor: AppStylesV2.background_default,
      }}
    >
      <SafeAreaView
        {...getTestId('SafeAreaView.a54f8b14-939f-4931-af76-e1b17241027f')}
      
      />
      <AppHeader
        disableSafeArea
        statusBarStyle={'dark-content'}
        bgColor={AppStylesV2.background_default}
        headerText={
          multiStepContext.state.editTransfer
            ? t('W2W.PurposeEdit.Header')
            : t('W2W.Amount.Header')
        }
        leftIcon={
          !multiStepContext.state.editTransfer
            ? {
                icon: 'ArrowLeft',
                fill: AppStylesV2.primary,
                action: navigation.goBack,
              }
            : undefined
        }
        rightIcon={
          multiStepContext.state.editTransfer
            ? [
                {
                  icon: 'Cancel',
                  fill: AppStylesV2.primary,
                  action: navigation.goBack,
                },
              ]
            : isUserKid
            ? []
            : [
                {
                  icon: 'QRIcon',
                  size: 20,
                  iconStyle: { padding: 7 },
                  fill: AppStylesV2.primary,
                  action: payThoughQRCode,
                },
              ]
        }
      />
      <PageContainer
        {...getTestId('PageContainer.97952872-5ba7-4c84-9bf7-6ba578b883ee')}
        bgColor={AppStylesV2.background_default}
        withScroll={false}
        withBottomPadding={true}
      >
        <Text
          {...getTestId('Text.d90673db-8c50-4d64-ba5d-8f979b98bb05')}
          size={'24'}
          color={AppStylesV2.content_heading}
          weight={'regular'}
          style={{ marginTop: 32 }}
        >
          {t('Contacts.SubTitle')}
        </Text>
        <SearchInputV2
          {...getTestId('SearchInputV2.9d803f5a-8bdf-4932-9a1c-26a1cda1d375')}
          onChange={setSearchKeyword}
          placeholder={t('Contacts.Placeholder')}
          style={styles.searchInput}
          textInputProps={{
            returnKeyType: 'done',
          }}
        />
        <ContactList
          {...getTestId('ContactList.045e8321-4e54-4b9c-b675-2f64177d6871')}
          containerStyle={{ flexGrow: 1, paddingBottom: 80 + bottom }}
          contactList={filteredContactsList}
          search={searchKeyword}
          onPress={async (contact) => {
            try {
              setLoading(true);
              await multiStepContext.setSelectedContact(contact, () => {
                if (!contact.isUrpay) {
                  multiStepContext.openModal();
                } else {
                  if (multiStepContext.state.editTransfer) {
                    multiStepContext.mergeState({ activeStep: 4 });
                  } else {
                    multiStepContext.mergeState({ activeStep: 1 });
                  }
                }
              });
            } finally {
              setLoading(false);
            }
          }}
          type={'default'}
        />
      </PageContainer>
      <Button
        style={{ position: 'absolute', bottom: 12 + bottom, width: '95%' }}
        label={t('LocalTransfer.Button')}
        action={() => {
          if (multiStepContext.state.editTransfer) {
            multiStepContext.mergeState({ activeStep: 2 });
          } else {
            multiStepContext.mergeState({ activeStep: 2 });
          }
        }}
      />
      <Loader
        {...getTestId('Loader.21ead93a-5850-43d1-962f-fc1802933bd2')}
        visible={loading}
      />
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    safeAreaView: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    searchInput: {
      marginTop: 16,
      shadowColor: AppStylesV2.background_dark_5,
      shadowOffset: { width: -2, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 3,
    },
    list: {
      marginTop: 24,
      flex: 1,
    },
  });
