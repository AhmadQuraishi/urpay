// @flow
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {
  View,
  TextInput,
  ScrollView,
  StyleSheet,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useSelector} from 'react-redux';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import _ from 'lodash';
import {getContactsList} from 'urpay/redux/redux.selectors';
import {AppHeader} from 'src/components/AppHeaderV2';
import PageContainer from 'src/components/PageContainer';
import Button from 'src/components/ButtonV2';
import Text from 'src/components/TextV2/TextV2';
import {SingleContact} from 'src/components/contactsListWithCheckbox';
import KeyboardAvoidingView from 'src/components/KeyboardAvoidingView';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const isIOS = Util.Functions.IsIOS();
const TEXT_FIELD_HEIGHT = 44;

const SplitAmount = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const contactsList = useSelector(getContactsList);
  const [amounts, setAmounts] = React.useState({});

  const multiStepContext = React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();

  React.useEffect(() => {
    handleAmounts();
  }, []);

  const handleAmounts = () => {
    const contacts = multiStepContext?.multiContactData?.contacts;
    if (contacts?.length > 0) {
      const amountsData = contacts?.map((el) => {
        return {
          [el?.mobile]: el?.amount,
        };
      });
      const resObj = Object.assign({}, ...amountsData);
      setAmounts(resObj);
    }
  };

  const getContactImgAndName = (mobile: string) => {
    const user = _.find(contactsList, {mobile: mobile});
    if (user) {
      return {img: user.img, name: user.fullName};
    } else {
      return null;
    }
  };

  const onSubmit = React.useCallback(async () => {
    const selectedUsersInfo = [];
    for (const mobile in amounts) {
      const contactDetails = getContactImgAndName(mobile);
      selectedUsersInfo.push({
        mobile: mobile,
        name:
          contactDetails?.name ||
          multiStepContext?.selectedContacts[mobile]?.fullName,
        amount: amounts[mobile],
        currency: Util.Constants.CURRENCY,
        nationality: multiStepContext?.selectedContacts[mobile]?.nationality,
      });
    }

    const total = _.sumBy(selectedUsersInfo, (x) =>
      Number(parseFloat(x.amount).toFixed(2))
    );
    const data = {contacts: selectedUsersInfo, total: total};
    multiStepContext.setMultiContactData(data);
    multiStepContext.next();
  }, [amounts]);

  const onChangeText = React.useCallback((value: string, mobile: string) => {
    const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
    const ENGLISH_DIGITS = '0123456789';
    const translateArabicToEnglishDigits = (arabicStr: string) => {
      return arabicStr.replace(
        /[٠١٢٣٤٥٦٧٨٩]/g,
        (char) => ENGLISH_DIGITS[ARABIC_DIGITS.indexOf(char)]
      );
    };
    const sanitizeNumberInput = (input: string) => {
      let sanitizedValue = translateArabicToEnglishDigits(input);
      sanitizedValue = sanitizedValue.replace(/[^0-9.]/g, '');

      const matched = /(\d{1,5})[^.]*((?:\.\d{0,2})?)/.exec(sanitizedValue);
      if (!matched) {
        return '';
      }

      return matched[1] + (matched[2] || '');
    };
    const finalValue = sanitizeNumberInput(value);
    setAmounts((item) => ({...item, [mobile]: finalValue}));
  });

  const checkAllNoteEmpty = () => {
    if (Object.keys(multiStepContext.selectedContacts)?.length === 0) {
      return true;
    }
    if (Object.keys(amounts)?.length === 0) {
      return true;
    }
    if (
      Object.values(amounts).length !==
      Object.keys(multiStepContext.selectedContacts)?.length
    ) {
      return true;
    }
    return !Object.values(amounts).every((item) => Number(item) >= 0.1);
  };

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.639a11e5-116d-4eb8-a11f-6be56cd3fd57')}
      style={styles.container}>
      <AppHeader disableSafeArea 
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('MoneyReq.Split.Header')}
        headercolor={AppStylesV2.content_heading}
        leftIcon={{
          icon: 'ArrowLeft',
          fill: AppStylesV2.primary,
          action: () => multiStepContext.prevStep(),
        }}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: () => multiStepContext.closeModel(),
          },
        ]}
      />
      <KeyboardAvoidingView
        {...getTestId(
          'KeyboardAvoidingView.781636bc-b8c8-4ccc-b021-5855c72c813c'
        )}
        behavior="padding"
        keyboardVerticalOffset={Util.Functions.IsIOS() ? 20 : 33}>
        <PageContainer
          {...getTestId('PageContainer.f561078f-c251-426f-bf23-d776d5fea600')}
          bgColor={AppStylesV2.background_default}
          withBottomPadding={false}>
          <View
            {...getTestId('View.70754a9b-0262-4afb-81b3-b27661013fa3')}
            style={styles.contentContainer}>
            <View
              {...getTestId('View.95ce035c-ef76-40ca-b3e1-a110cd575c3a')}
              style={styles.formInnerContainer}>
              <View
                {...getTestId('View.95ce035c-ef76-40ca-b3e1-a110cd575c3a')}
                style={styles.mainTopContainer}>
                <Text
                  {...getTestId('Text.3cfd9067-f473-41c4-b069-dd65539f2092')}
                  size={24}
                  color={AppStylesV2.content_heading}
                  style={styles.pageTitle}>
                  {t('MoneyReq.Split.Title')}
                </Text>
                <Text
                  {...getTestId('Text.3cfd9067-f473-41c4-b069-dd65539f2092')}
                  size={14}
                  color={AppStylesV2.content_paragraph}
                  style={styles.pageSubTitle}>
                  {t('MoneyReq.Split.Des')}
                </Text>
                <ScrollView
                  {...getTestId(
                    'ScrollView.530f78cd-14fe-4d57-8033-5d319831b400'
                  )}
                  style={styles.contactsContainer}>
                  {Object.keys(multiStepContext?.selectedContacts)?.map(
                    (item, ind) => {
                      const contactData =
                        multiStepContext?.selectedContacts[item];
                      return (
                        <View
                          {...getTestId(
                            'View.a0dbf2a8-721e-44a8-950f-2905c6f51612'
                          )}
                          key={`${contactData.mobile}-${ind}`}
                          style={styles.contactBox}>
                          <SingleContact
                            {...getTestId(
                              'SingleContact.95a9cc5c-674e-45a7-a3c6-82b456a0b714'
                            )}
                            hideLine
                            item={{
                              ...contactData,
                            }}
                            hideCheck={true}
                            nameContainerStyle={
                              styles.contactnameContainerStyle
                            }
                          />
                          <View
                            {...getTestId(
                              'View.924d3642-3951-49d8-8178-bbf9472a2d2e'
                            )}
                            style={styles.amountInputBox}>
                            <TextInput
                              {...getTestId(
                                'TextInput.a503c53c-9001-48a2-b744-1b3e13ff9cd2'
                              )}
                              key={`TextInput-${contactData.mobile}`}
                              editable={true}
                              style={styles.inputStyle}
                              keyboardType="decimal-pad"
                              returnKeyType={'done'}
                              placeholder="0.00"
                              value={
                                amounts && Object.keys(amounts)?.length > 0
                                  ? amounts[contactData.mobile]
                                  : ''
                              }
                              placeholderTextColor={
                                AppStylesV2.content_paragraph
                              }
                              maxLength={10}
                              onChangeText={(value) =>
                                onChangeText(value, contactData.mobile)
                              }
                              contextMenuHidden={true}
                            />
                            <Text
                              {...getTestId(
                                'Text.dbe9ff8a-66d4-4efb-bcfc-1a46b4745e6a'
                              )}
                              weight="light"
                              size="16"
                              style={styles.sarStyle}
                              color={AppStylesV2.content_heading}>
                              {t('general.sar')}
                            </Text>
                          </View>
                        </View>
                      );
                    }
                  )}
                </ScrollView>
              </View>
              <View
                {...getTestId('View.8a6b5f8c-0c2d-43c2e-8f8d-6c7f3f5b9f9b')}
                style={styles.buttonContainer}>
                <Button
                  {...getTestId('Button.8a6b5f8c-0c2d-4b1e-8f8d-6c7f3f5b9f9b')}
                  label={t('ReqMoney.AddMoney4.PrimaryButton')}
                  action={onSubmit}
                  disabled={checkAllNoteEmpty()}
                />
              </View>
            </View>
          </View>
        </PageContainer>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SplitAmount;

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 0,
      height: '100%',
      backgroundColor: AppStylesV2.background_default,
    },
    formContainer: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
      paddingHorizontal: 0,
      paddingBottom: 0,
    },
    formInnerContainer: {
      alignSelf: 'stretch',
      paddingTop: 32,
      flex: 1,
      justifyContent: 'space-between',
    },
    pageTitle: {
      fontWeight: '500',
      marginBottom: 8,
      lineHeight: 29,
    },
    pageSubTitle: {
      fontWeight: '400',
      lineHeight: 16.7,
      maxWidth: Util.Functions.GetDeviceDimensions()?.width / 1.3,
    },
    contentContainer: {flex: 1},
    mainTopContainer: {
      flex: 1,
      alignSelf: 'stretch',
    },
    contactsContainer: {
      alignSelf: 'stretch',
      marginVertical: 16,
    },
    contactBox: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    contactnameContainerStyle: {
      flexGrow: 0,
      maxWidth: '60%',
      marginLeft: 4,
    },
    amountInputBox: {
      flexDirection: 'row',
      alignItems: 'center',
      position: 'absolute',
      right: 0,
      columnGap: 4,
      paddingHorizontal: isIOS ? AppStylesV2.page_padding : undefined,
      paddingVertical: isIOS ? AppStylesV2.page_padding * 0.75 : undefined,
      padding: isIOS ? undefined : 10,
      borderRadius: 10,
      maxHeight: TEXT_FIELD_HEIGHT,
      shadowColor: `${AppStylesV2.content_heading}50`,
      shadowRadius: 1,
      shadowOpacity: 1,
      shadowOffset: {height: 1},
      backgroundColor: AppStylesV2.background_light,
      marginRight: 2,
    },
    inputStyle: {
      fontSize: 16,
      backgroundColor: 'transparent',
      color: AppStylesV2.content_heading,
      height: TEXT_FIELD_HEIGHT,
    },

    sarStyle: {
      textAlignVertical: 'center',
      marginBottom: 1.5,
    },
    buttonContainer: {marginBottom: 29, marginTop: 16},
  });
