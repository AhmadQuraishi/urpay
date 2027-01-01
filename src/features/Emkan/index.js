//@flow
import type {Node} from 'react';

import {StackActions, useNavigation, useRoute} from '@react-navigation/core';
import React, {Fragment, useCallback, useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Linking, StyleSheet, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {ListView} from '../../components/ListView';
import Screen from '../sadad/components/screen';
import {PrivateRoutes} from '../../routes/RoutesList';
import {CancelRequestModal} from './screens/dashboard/CancelRequestModal';
import {RequestItem} from './screens/dashboard/RequestItem';
import {useLookups} from './hooks/useLookups';
import type {LookupReturnType, SelectedApplication} from './types';
import type {SliderRefProps} from '../../container/transactions.list/accountListDetails/index.type';
import {useGetApplications} from './hooks/useGetApplications';
import {useApplication} from './hooks/useApplication';
import {Loader} from '../../components/Loader/Loader.tsx';
import {useDeclaration} from './hooks/useDeclaration';
import Const from './constant.js';
import {Skeleton} from './components/Skeleton';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const EmkanDashboard = (): Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {params} = useRoute();
  const {bottom} = useSafeAreaInsets();
  const {lookupLoading, getLookups} = useLookups();
  const {getApplications, loading, applications, eligibleForNewApplication} =
    useGetApplications();
  const {applicationLoading, cancelApplication} = useApplication();
  const {declarationLoading, getDeclaration} = useDeclaration();
  const styles = useStyle(style);

  const [lookups, setLookups] = useState<
    null | LookupReturnType['ApplicationStatus'],
  >(null);
  const [selectedItem, setSelectedItem] = useState<SelectedApplication | null>(
    null
  );

  const onPress = useCallback(async () => {
    const declaration = await getDeclaration();
    if (declaration) {
      navigation.navigate(PrivateRoutes.EMKAN.EMKAN_APPLICATION_FLOW, {
        declaration,
      });
    }
  }, [navigation]);

  const cancelModalRef = useRef<SliderRefProps>(null);

  useEffect(() => {
    (async () => {
      const response = await getApplications();
      if (!response.applications.length) {
        navigation.dispatch(
          StackActions.replace(PrivateRoutes.EMKAN.EMKAN_ONBOARDING)
        );
        return;
      }
      const result = await getLookups('ApplicationStatus');
      setLookups(result?.ApplicationStatus || null);
    })();
  }, [navigation]);

  const HEADER_CONFIG = {
    headerText: t('Emkan.Dashboard.Header'),
    withDefaultLeftIcon: true,
    withDefaultRightIcon: false,
  };

  const closeModal = useCallback(() => cancelModalRef.current?.close(), []);
  const openModal = useCallback(() => cancelModalRef.current?.open(), []);

  const onPressCancel = useCallback(
    (item: Record<string, string>) => {
      setSelectedItem(item);
      openModal();
    },
    [openModal]
  );

  const onPressComplete = useCallback(
    (item: Record<string, string>) => {
      setSelectedItem(item);
      navigation.navigate(PrivateRoutes.EMKAN.EMKAN_APPLICATION_FLOW, {
        applicationId: item.applicationId,
      });
    },
    [navigation]
  );

  const onPressItem = useCallback(async () => {
    try {
      const canOpenURL = await Linking.canOpenURL(Const.EMKAN_SCHEME_URI);
      await Linking.openURL(
        canOpenURL ? Const.EMKAN_SCHEME_URI : Const.EMKAN_STORE_URL
      );
    } catch (err) {
      console.log(err.message);
    }
  }, []);

  const renderItem = useCallback(
    ({item, index}: {item: Record<string, string>, index: number}) => {
      return (
        <RequestItem
          item={item}
          index={index}
          lookups={lookups}
          onPressItem={onPressItem}
          onPressCancel={onPressCancel}
          onPressComplete={onPressComplete}
        />
      );
    },
    [lookups, onPressCancel, onPressComplete, onPressItem]
  );

  const onRefresh = useCallback(async () => {
    await getApplications();
  }, []);

  const onCancelApplication = useCallback(
    async (item: typeof selectedItem) => {
      if (!item) {
        return;
      }
      const result = await cancelApplication({
        applicationId: item?.applicationId,
      });
      if (result) {
        closeModal();
        await onRefresh();
      }
    },
    [onRefresh, closeModal]
  );

  return (
    <Screen
      withBottomPadding
      withBottomStickyButton={!!eligibleForNewApplication}
      bottomStickyBtn={{
        label: t('ApplyLoan.Button'),
        onPress: onPress,
      }}
      header={HEADER_CONFIG}>
      <ListView
        data={applications?.applications || []}
        isSectionList={false}
        isNoLineSeperater={true}
        renderComponent={renderItem}
        listStyle={styles.listStyle}
        EmptyComponent={
          loading
            ? Array(5)
                .fill(1)
                .map((item, index) => (
                  <View style={{marginTop: 2}} key={index.toString()}>
                    <Skeleton />
                  </View>
                ))
            : null
        }
        listContainerStyle={{
          paddingHorizontal: 0,
          paddingBottom: bottom + AppStylesV2.page_padding,
        }}
        onRefresh={onRefresh}
      />

      <CancelRequestModal
        selectedItem={selectedItem}
        ref={cancelModalRef}
        onCancelApplication={onCancelApplication}
      />
      <Loader visible={applicationLoading || declarationLoading} />
    </Screen>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    listStyle: {backgroundColor: 'transparent'},
  });
