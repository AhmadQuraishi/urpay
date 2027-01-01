// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { FlatList, Platform, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { SquircleView } from 'react-native-figma-squircle';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/core';
import { TouchableOpacity } from 'react-native-gesture-handler';

import PageContainer from '../../../components/PageContainer';
import Text from '../../../components/TextV2';
import { SearchInputV2 } from '../../../components/SearchInputV2';
import { Avatar } from '../../../components/Avatar';
import { MultiStepFlowContext } from '../../../components/MultiStepFlow/multiStepFlow';
import { ActivityIndicator } from '../../../components/ActivityIndicator';
import { CircleIconView } from '../../../components/CircleIconView';
import { AppHeader } from '../../../components/AppHeaderV2';
import Button from '../../../components/ButtonV2';
import { Loader } from '../../../components/Loader';
import {
  LOCAL_TRANSFER_INITIAL_STATE,
  SendMoneyToLocalBeneficiary,
} from './SendMoneyToLocalBeneficiary.types';
import { EmptyView } from '../../../components/emptyView';

import { Util } from 'urpay/utils';
import API from 'urpay/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserWallets } from 'urpay/redux/redux.selectors';
import { FilterDataWithSearchKey } from 'src/components/contactsList/Util';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import { GetMostFrequent } from 'src/features/dashboard/apis/ApiCalls';
import {
  getPurposeOfTransfer,
  TRANSFER_TYPES,
} from 'urpay/utils/purposeOfTransferStorage';

const RawFrequentUsers = ({ contactSelectionHandler }) => {
  const { AppStylesV2 } = useTheme();

  const [frequentUsers, setFrequentUsers] = useState(null);

  const userWallets = useSelector(getUserWallets);

  const { i18n } = useTranslation();

  useEffect(() => {
    GetMostFrequent(userWallets[0].id)
      .then((res) => {
        setFrequentUsers(res.slice(0, 5));
      })
      .catch((e) => {
        console.error('GetMostFrequent', e);
      });
  }, []);

  return (
    <SquircleView
      {...getTestId('SquircleView.32dea4f1-3067-4133-964a-6be5ed275606')}
      squircleParams={{
        cornerSmoothing: 1,
        cornerRadius: 16,
        fillColor: AppStylesV2.background_light,
      }}
    >
      <View
        {...getTestId('View.b3992cfe-bd0d-4b8f-b6a0-256bd20520cc')}
        style={{
          width: '100%',
          borderRadius: 16,
          flexDirection: 'row',
          justifyContent: 'flex-start',
          padding: AppStylesV2.page_padding,
        }}
      >
        {frequentUsers?.map((item, index) => {
          return (
            <TouchableOpacity
              {...getTestId(
                'TouchableOpacity.ef6263a7-2327-4fed-828f-c95d466b8203' + index
              )}
              activeOpacity={0.7}
              onPress={() => contactSelectionHandler(item)}
              style={{
                width: 56,
                marginStart: 10,
                marginEnd: 10,
                justifyContent: 'center',
                alignItems: 'flex-start',
              }}
            >
              <Avatar
                type={item.profilePicture !== undefined ? 'img' : 'text'}
                name={
                  item.profilePicture !== undefined
                    ? Util.Functions.GetProfileImageURI(item.profilePicture)
                    : i18n.language == 'ar'
                    ? item.otherWalletNameAr
                    : item.otherWalletNameEn
                }
                size={56}
                bgColor={Util.Functions.GetNameBgColor(item.otherWalletNameEn)}
                color={AppStylesV2.content_heading}
              />
              <Text
                {...getTestId('Text.e0b68105-b4a3-4e01-a936-9959551871f9')}
                size="14"
                weight={'light'}
                style={{
                  fontFamily: 'SF Pro',
                  marginTop: 6,
                  textTransform: 'capitalize',
                }}
                numberOfLines={1}
              >
                {i18n.language == 'ar'
                  ? item.otherWalletNameAr
                  : item.otherWalletNameEn}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SquircleView>
  );
};

const FrequentUsers = memo(RawFrequentUsers, () => true);

const recordPerCall = 20;

function useDebounce(value, delay) {
  // State and setters for debounced value
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(
    () => {
      // Update debounced value after delay
      const handler = setTimeout(() => {
        setDebouncedValue(value);
      }, delay);
      // Cancel the timeout if value changes (also on delay change or unmount)
      // This is how we prevent debounced value from updating if value is changed ...
      // .. within the delay period. Timeout gets cleared and restarted.
      return () => {
        clearTimeout(handler);
      };
    },
    [value, delay] // Only re-call effect if value or delay changes
  );
  return debouncedValue;
}

export const ContactsList = () => {
  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);
  const navigation = useNavigation();
  const [searchText, setSearchText] = useState(undefined);
  const [beneficiaries, setBeneficiaries] = useState([]);
  const debouncedSearchTerm = useDebounce(searchText, 300);
  const [loading, setLoading] = useState(true);
  const [loading2, setLoading2] = useState(false);
  const dispatch = useDispatch();

  const filteredBeneficiaries = useMemo(() => {
    if (!debouncedSearchTerm || debouncedSearchTerm.trim() === '') {
      return beneficiaries;
    }

    return FilterDataWithSearchKey(
      beneficiaries,
      ['accountHolderName'],
      debouncedSearchTerm.toLowerCase()
    );
  }, [beneficiaries, debouncedSearchTerm]);

  useEffect(() => {
    setLoading(false);
  }, [filteredBeneficiaries]);

  const { t, i18n } = useTranslation();
  const multiStepContext: SendMoneyToLocalBeneficiary =
    useContext(MultiStepFlowContext);

  const getBeneficiariesList = useCallback(async (pageNumber: number = 0) => {
    const response = await API.API_Calls.Beneficiaries.getBeneficiaries({
      limit: recordPerCall,
      offset: 0,
      type: 'LOCAL',
    });

    if (response.withError === true) {
      dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      return;
    }

    //get total pages
    const totalPages = response.body.count / recordPerCall;
    const beneficiariesList = [
      ...response.body.beneficiariesList.filter((b) => b.status === 'ACTIVE'),
    ];
    const allPagesCalls = [];
    if (totalPages > 1) {
      for (let x = 1; x < totalPages; x++) {
        allPagesCalls.push(
          API.API_Calls.Beneficiaries.getBeneficiaries({
            limit: recordPerCall,
            offset: x * recordPerCall,
            type: 'LOCAL',
          })
        );
      }
      const responses = await Promise.all(allPagesCalls);
      responses.forEach((res) => {
        beneficiariesList.push(
          ...res.body.beneficiariesList.filter((b) => b.status === 'ACTIVE')
        );
      });
    }

    setBeneficiaries(beneficiariesList);
  }, []);

  useEffect(() => {
    getBeneficiariesList().then();
  }, []);

  const onSearch = (search: string) => {
    if (search.trim()?.length > 0) {
      setLoading(true);
    }
    setSearchText(search);
  };

  // const getPurposeOfTransfer = async (beneficiaryId) => {
  //   try {
  //     setLoading2(true);
  //     const response = await API.API_Calls.Transfers.getPurposeOfTransfer({
  //       beneficiaryId: beneficiaryId,
  //     });
  //     setLoading2(false);
  //     if (response.withError === true) {
  //       dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
  //       return;
  //     }
  //     if (response.purposeOfTransfer) {
  //       multiStepContext.setState((prev) => ({
  //         ...prev,
  //         selectedPurpose: response.purposeOfTransfer,
  //       }));
  //     } else {
  //       multiStepContext.setState((prev) => ({
  //         ...prev,
  //         selectedPurpose: null,
  //       }));
  //     }
  //   } catch (e) {
  //     setLoading2(false);
  //   }
  // };

  const contactSelectionHandler = async (item) => {
    const isBeneficiaryChanged =
      item.beneficiaryId !==
      multiStepContext.state.selectedContact?.beneficiaryId;

    const defaultPurpose =
      getPurposeOfTransfer(TRANSFER_TYPES.LOCAL, item.beneficiaryId) ?? null;

    // if (
    //   isBeneficiaryChanged ||
    //   !multiStepContext.state.selectedContact?.beneficiaryId
    // ) {
    //   await getPurposeOfTransfer(item.beneficiaryId);
    // }
    multiStepContext.setState((prev) => {
      return {
        ...prev,
        isNewBeneficiary: false,
        activeStep: 1,
        selectedContact: item,
        selectedPurpose: defaultPurpose,
        ...(isBeneficiaryChanged
          ? {
              additionalNotes: undefined,
            }
          : {}),
      };
    });
  };

  const prevStep = () => {
    multiStepContext.close?.();
  };

  const transferToNewBeneficiary = () => {
    multiStepContext.setState((prev) => {
      return {
        ...prev,
        activeStep: 2,
        isNewBeneficiary: true,
        selectedContact: LOCAL_TRANSFER_INITIAL_STATE.selectedContact,
      };
    });
  };

  const renderContactListItem = useCallback(({ item, index }) => {
    return (
      <TouchableOpacity
        {...getTestId(
          'TouchableOpacity.8c2db26f-194e-411f-b12a-dd5ea16d47a1.' + index
        )}
        activeOpacity={0.7}
        onPress={() => contactSelectionHandler(item)}
        style={{
          flexDirection: 'row',
          padding: 8,
          alignItems: 'center',
        }}
      >
        <>
          <CircleIconView
            {...getTestId(
              'CircleIconView.31b181ce-4f69-4b87-846d-d30a386818e8'
            )}
            type={item.img ? 'img' : 'text'}
            icon={
              item.img
                ? { name: item.img }
                : { color: AppStylesV2.content_inverted }
            }
            size={42}
            bg={Util.Functions.GetNameBgColor(item.accountHolderName)}
            label={item.accountHolderName}
            withShadow={false}
          />
          <View
            {...getTestId('View.a53d4879-4cb7-48d4-be52-a4f0618df932.' + index)}
            style={{
              marginStart: 8,
            }}
          >
            <Text
              {...getTestId(
                'Text.03eee1ed-8e27-4213-8c07-da4539c591e0.' + index
              )}
              size="16"
              weight={'bold'}
              align={'left'}
              color={AppStylesV2.content_heading}
              style={{}}
            >
              {item.accountHolderName}
            </Text>
            <Text
              {...getTestId(
                'Text.256539b2-3640-4bc5-be35-3881ae07a9fe.' + index
              )}
              size="12"
              weight={'bold'}
              align={'left'}
              color={AppStylesV2.content_paragraph}
              style={{}}
            >
              {item.bankName}
            </Text>
          </View>
        </>
      </TouchableOpacity>
    );
  }, []);

  const renderEmptyView = () => {
    return (
      <View
        {...getTestId('View.1ee24a55-ea8f-43b4-8d19-8938d3f7674c')}
        style={{ marginTop: 50 }}
      >
        <EmptyView
          {...getTestId('EmptyView.535d8e2c-5df1-4833-abe3-b67b4509e7a0')}
          icon={{
            name: 'peopleCircle',
            iconSize: 46,
            fill: AppStylesV2.border_dark,
            styles: {
              backgroundColor: AppStylesV2.skeleton_secondary,
              width: 120,
              height: 120,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 60,
            },
          }}
          title={t('IntTransfer.EmptyBen2.Title')}
          description={t('IntTransfer.EmptyBen2.Description')}
          containerStyle={{ flex: 1, padding: 30 }}
        />
      </View>
    );
  };

  return (
    <>
      <SafeAreaView
        {...getTestId('SafeAreaView.19af547a-5fc1-4a18-8cf9-9c1a91f5c51f')}
        style={{
          height: '100%',
          backgroundColor: AppStylesV2.background_default,
        }}
      >
        <AppHeader disableSafeArea 
          bgColor={AppStylesV2.background_default}
          statusBarStyle={'dark-content'}
          headerText={t('LocalTransfer.Header')}
          leftIcon={{
            icon: 'ArrowLeft',
            action: prevStep,
          }}
          rightIcon={[
            {
              icon: 'Cancel',
              fill: AppStylesV2.primary,
              action: navigation.goBack,
            },
          ]}
        />
        <PageContainer
          {...getTestId('PageContainer.9e1db8e5-5141-4883-830c-7c5b011be1b9')}
          style={{
            paddingBottom: Platform.select({
              ios: 48,
              android: 60,
            }),
          }}
          bgColor={AppStylesV2.background_default}
          withBottomPadding={false}
        >
          <SearchInputV2
            {...getTestId('SearchInputV2.24bc5067-81b9-43cd-ac83-b9b04ea570f6')}
            onChange={onSearch}
            placeholder={t('Contacts.Placeholder')}
            style={styles.searchBox}
          />
          <View
            {...getTestId('View.bbf2ae22-d842-4ec6-be43-115277bf10f0')}
            style={{
              flex: 1,
              borderRadius: 10,
              marginBottom: 16,
              marginTop: 16,
            }}
          >
            {loading ? (
              <View
                {...getTestId('View.972d39a5-4fb5-4b0b-9f90-705dedcfe4cd')}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ActivityIndicator
                  {...getTestId(
                    'ActivityIndicator.87d8f99c-e4f2-4e57-8b71-729d56faeca3'
                  )}
                  size={'small'}
                />
              </View>
            ) : (
              <FlatList
                {...getTestId('FlatList.18688a1e-38e5-4a74-aa42-b61fd36ba0f0')}
                data={filteredBeneficiaries}
                keyExtractor={(item, index) => item.beneficiaryId}
                renderItem={renderContactListItem}
                ItemSeparatorComponent={() => (
                  <View
                    {...getTestId('View.32dc8a2d-49c8-4690-ad9a-899dbfbc933a')}
                    style={{
                      height: 8,
                      marginStart: 42 + 16,
                      borderTopWidth: 1,
                      borderTopColor: AppStylesV2.background_light_10,
                    }}
                  />
                )}
                estimatedItemSize={100}
                ListEmptyComponent={renderEmptyView}
              />
            )}
          </View>
        </PageContainer>
        <View
          {...getTestId('View.425835c2-b88f-488f-b976-0ac6faa43b2f')}
          style={{
            width: '100%',
            alignItems: 'center',
            flex: 0,
            backgroundColor: 'transparent',
            position: 'absolute',
            bottom: Platform.select({
              ios: 24,
              android: 0,
            }),
            paddingHorizontal: 16,
            paddingVertical: 10,
          }}
        >
          <Button
            label={t('LocalTransfer.NewBeneficiary.Header')}
            action={transferToNewBeneficiary}
            containerStyle={{ width: '100%' }}
            disabled={loading2}
          />
        </View>
        <Loader
          {...getTestId('Loader.440baabf-9770-4001-9ec0-0752edabf092')}
          visible={loading2}
        />
      </SafeAreaView>
    </>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    searchBox: {
      marginTop: 16,
      shadowColor: AppStylesV2.background_dark_5,
      shadowOffset: { width: -2, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 3,
    },
  });
