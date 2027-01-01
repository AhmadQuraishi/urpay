import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, StyleSheet} from 'react-native';
import TextV2 from '../../components/TextV2';
import PageContainer from 'src/components/PageContainer';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {RadioButton} from '../../components/InputFieldsV2';
import ButtonV2 from '../../components/ButtonV2';
import {AppHeader} from '../../components/AppHeaderV2';

import {useTranslation} from 'react-i18next';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useSelector, useDispatch} from 'react-redux';
import {getUserTierDetails, getGlobalState} from 'urpay/redux/redux.selectors';
import {sortAndFilter, getNextRoute} from './utils/functions';
import {Loader} from '../../components/Loader/Loader.tsx';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {SetToast} from 'urpay/redux/redux.actions/setToast.js';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';

const CaseSelection = (props) => {
  const {AppStylesV2} = useTheme();
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const route = useRoute();
  const navigation = useNavigation();
  const {cases} = route.params;
  const [selected, setSelected] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const userTier = useSelector(getUserTierDetails);
  const state = useSelector(getGlobalState);

  const sortedCases = sortAndFilter(cases, userTier.code, state);

  const handleCaseSelect = async () => {
    try {
      setLoading(true);

      // Find the selected case from the list of cases
      const selectedOption = cases.find((item) => item.id === selected);

      const nextRoute = await getNextRoute(selectedOption);
      setLoading(false);

      if (nextRoute && nextRoute.screen) {
        navigation.navigate(nextRoute.screen, nextRoute.params);
      }
    } catch (error) {
      setLoading(false);
      dispatch(SetToast(t('general.messages.generalError')), 'danger');
      console.error('Error handling case selection:', error);
    }
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.2662b55c-319e-47d2-9606-1a10284a43f9')}
      withPadding={true}
      withBottomPadding={false}
      style={styles.container}
      bgColor={AppStylesV2.background_default}>
      <Loader visible={loading} />
      <AppHeader
        headerText={t('Help.Category.Header')}
        headerColor={AppStylesV2.content_inverted}
        bgColor={'transparent'}
        headerTextStyle={{color: AppStylesV2.content_heading}}
        style={{paddingRight: 0, paddingLeft: 0}}
        rightIcon={[
          {
            icon: 'Cancel',
            action: () =>
              navigation.navigate(
                PrivateRoutes.HELP_AND_SUPPORT.HELP_AND_SUPPORT
              ),
          },
        ]}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => navigation.goBack(),
        }}
      />
      <PageSpace
        {...getTestId('PageSpace.1eb61985-0bde-411a-adbf-0c091b68553d')}
        size={20}
      />
      <TextV2
        {...getTestId('TextV2.4582414d-22fb-4485-b316-2010f7a6d724')}
        size={24}
        color={AppStylesV2.content_heading}>
        {t('Help.Card.Section')}
      </TextV2>
      <PageSpace
        {...getTestId('PageSpace.76bd37e8-1650-45de-a862-ca9ee2afb8c9')}
        size={20}
      />
      <View
        {...getTestId('View.2c42f675-f415-4661-a5fb-23ebb7f8914b')}
        style={{
          flex: 1,
          justifyContent: 'space-between',
        }}>
        <RadioButton
          type={'filled'}
          options={sortedCases.map((caseItem) => ({
            label: languageUtil.translate(caseItem.title),
            value: caseItem.id,
          }))}
          value={selected}
          onChange={(id) => setSelected(id)}
        />

        <ButtonV2
          {...getTestId('ButtonV2.e94860de-5c27-4e9c-ad4c-26c2ecafa73d')}
          label={t('General.Next')}
          action={handleCaseSelect}
          disabled={!selected}
        />
      </View>
    </PageContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: 29,
  },
});

export default CaseSelection;
