import getTestId from 'urpay/utils/getTestId';
import React, {useEffect} from 'react';
import PageContainer from '../../components/PageContainer/index.js';
import {AppHeader} from '../../components/AppHeaderV2/index.js';
import TextV2 from '../../components/TextV2/index.ts';
import {RadioButton} from '../../components/InputFieldsV2/index.js';
import {PageSpace} from '../../components/PageSpace/pageSpace.tsx';
import {View, StyleSheet} from 'react-native';
import ButtonV2 from '../../components/ButtonV2/index.js';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {useSelector, useDispatch} from 'react-redux';
import {getUserTierDetails, getGlobalState} from 'urpay/redux/redux.selectors';
import {sortAndFilter, getNextRoute} from './utils/functions.js';
import {getCategories} from 'src/database/firestore/managers/helpAndSupport';
import {Loader} from '../../components/Loader/Loader.tsx';
import {SetToast} from 'urpay/redux/redux.actions/setToast.js';
import languageUtil from 'src/util/languageUtil';
import {useTheme} from 'src/Theme/useTheme';

function CategorySelection(props) {
  const {AppStylesV2} = useTheme();
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const [selected, setSelected] = React.useState('');
  const [categories, setCategories] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const navigation = useNavigation();

  const userTier = useSelector(getUserTierDetails);
  const state = useSelector(getGlobalState);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      let data = await getCategories();
      data = sortAndFilter(data, userTier.code, state);
      setCategories(data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error('Categories Error from firebase ========> : ', error);
    }
  };

  const handleCategoryConfirm = async () => {
    try {
      setLoading(true);
      const selectedOption = categories.find((item) => item.id === selected);

      const nextRoute = await getNextRoute(selectedOption);
      setLoading(false);

      if (nextRoute && nextRoute.screen) {
        navigation.navigate(nextRoute.screen, nextRoute.params);
      }
    } catch (error) {
      setLoading(false);
      dispatch(SetToast(t('general.messages.generalError')), 'danger');
      console.error('Error handling category confirmation:', error);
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
            action: () => navigation.goBack(),
          },
        ]}
      />
      <PageSpace
        {...getTestId('PageSpace.1eb61985-0bde-411a-adbf-0c091b68553d')}
        size={20}
      />
      <TextV2
        {...getTestId('TextV2.bd8c8f43-0ad0-4303-aa1d-5d679b454ad5')}
        size={24}
        color={AppStylesV2.content_heading}>
        {t('Help.Category.Section')}
      </TextV2>
      <PageSpace
        {...getTestId('PageSpace.1eb61985-0bde-411a-adbf-0c091b68553d')}
        size={20}
      />
      <View
        {...getTestId('View.70c24acc-d9a8-498e-bcd9-6225c03f6f5c')}
        style={{
          flex: 1,
          justifyContent: 'space-between',
        }}>
        <RadioButton
          type={'filled'}
          options={categories.map((category) => ({
            label: languageUtil.translate(category.title),
            value: category.id,
          }))}
          value={selected}
          onChange={(id) => setSelected(id)}
        />
        <ButtonV2
          {...getTestId('ButtonV2.48f3669b-2a67-40e7-93df-ca3294c14942')}
          label={t('Next.Button')}
          action={handleCategoryConfirm}
          disabled={!selected}
        />
      </View>
    </PageContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 29,
  },
});

export default CategorySelection;
