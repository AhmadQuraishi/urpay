// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {AppHeader} from '../AppHeader';
import {useTranslation} from 'react-i18next';
import {ActivityIndicator} from '../ActivityIndicator';
import PageContainer from '../PageContainer';
import LabelValue from '../LabelValue/labelValue';
import Card from '../Card';
import {PageSpace} from '../PageSpace/pageSpace';
import {ActionCard} from '../Cards.Action/actionCard';

type Props = {
  pageTitle: string,
  onGoBack: () => void,
  topContainerRowsData: {
    key1: string,
    value1: string,
    key2: string,
    value2: string,
  }[],
  bottomContainerRowsData: {
    key1: string,
    value1: string,
    key2: string,
    value2: string,
  }[],
  actionsList: {label: string, icon: string, action: () => void}[],
};
export const Pages_TransactionalDetails = (props: Props) => {
  const {t} = useTranslation();

  const renderTopContainer = () => {
    const finalList = [];
    props.topContainerRowsData.forEach((x) => {
      if (x.key1) {
        finalList.push({label: x.key1, value: x.value1 || '---'});
      }
      if (x.key2) {
        finalList.push({label: x.key2, value: x.value2 || '---'});
      }
    });
    return finalList;
  };

  const renderBottomContainer = () => {
    const finalList = [];
    props.bottomContainerRowsData.forEach((x) => {
      if (x.key1) {
        finalList.push({label: x.key1, value: x.value1 || '---'});
      }
      if (x.key2) {
        finalList.push({label: x.key2, value: x.value2 || '---'});
      }
    });
    return finalList;
  };

  if (!props.topContainerRowsData) {
    return (
      <PageContainer
        {...getTestId('PageContainer.508efb19-f082-4316-bbe3-3f55a078b00d')}
        withBottomPadding={false}
        withPadding={false}
        withScroll={false}>
        <AppHeader
          headerText={props.pageTitle}
          leftIcon={{icon: 'Back', action: props.onGoBack}}
          style={{backgroundColor: 'transparent'}}
        />
        <PageContainer
          {...getTestId('PageContainer.edd872c1-3375-416f-b833-a9858d29512c')}
          withPadding={true}
          withScroll={true}
          withBottomPadding={true}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.f00a9250-1317-44ea-849b-f68cc91274d8'
            )}
          />
        </PageContainer>
      </PageContainer>
    );
  }
  return (
    <PageContainer
      {...getTestId('PageContainer.14ce58d5-d105-42dd-b5be-d477c7ec4140')}
      withPadding={false}
      withScroll={false}
      withBottomPadding={false}>
      <AppHeader
        headerText={props.pageTitle}
        leftIcon={{icon: 'Back', action: props.onGoBack}}
        style={{backgroundColor: 'transparent'}}
      />
      <PageContainer
        {...getTestId('PageContainer.0e526787-aa47-4acc-9451-0243e01933a3')}
        withPadding={true}
        withScroll={true}>
        <PageSpace
          {...getTestId('PageSpace.5ad26ffc-2a81-483a-9142-076e377aefad')}
        />
        <Card>
          <LabelValue data={renderTopContainer()} />
          <LabelValue data={renderBottomContainer()} />
          <View
            style={{
              alignItems: 'center',
              flexDirection: 'row',
              justifyContent: 'center',
            }}>
            {props.actionsList.map((action, index) => {
              return (
                <ActionCard
                  key={index}
                  style={{width: 60, marginHorizontal: 5}}
                  label={action.label}
                  icon={action.icon}
                  action={action.action}
                />
              );
            })}
          </View>
        </Card>
      </PageContainer>
    </PageContainer>
  );
};
