// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useEffect} from 'react';
import PageContainer from '../../../../components/PageContainer';
import {useTranslation} from 'react-i18next';
import {Dimensions, View} from 'react-native';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import Text from '../../../../components/Text';
import Icon from '../../../../components/Icons';
import {PageSpace} from '../../../../components/PageSpace/pageSpace';
import {MissionEntryStyle} from '../styles';
import Images from 'src/components/images';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {};

export const MissionEntry = (props) => {
  const {AppStylesV2} = useTheme();
  const MissionEntryStyles = useStyle(MissionEntryStyle);
  const {t} = useTranslation();
  const multiStepContext = React.useContext(MultiStepFlowContext);

  const MissionChecks = [
    {title: 'Label1'},
    {title: 'Label2'},
    {title: 'Label3'},
    {title: 'Label4'},
  ];
  return (
    <PageContainer
      {...getTestId('PageContainer.9a71d96e-8d1f-49cb-8ccd-35da725d2193')}
      withScroll={true}
      withPadding={true}
      style={MissionEntryStyles.mainContainer}
      bgColor={AppStylesV2.background_light}>
      <View
        {...getTestId('View.21158d84-4674-4184-a551-7a95c605c048')}
        style={MissionEntryStyles.pageContainer}>
        <Text
          {...getTestId('Text.37b0730a-fef7-4a58-a63d-2e94a2634937')}
          size={18}
          weight={'bold'}
          align={'center'}>
          {t('FamilyWallets.MissionEntry.Title')}
        </Text>
        <Images
          name={'FamilyMissionEntry'}
          {...getTestId('MissionEntryIm.177fc10b-3eec-463d-962a-bdbb9c5e4771')}
          width={250}
          height={250}
        />
        <View
          {...getTestId('View.e9fe1c85-5646-4a5b-bace-085b7df23fc5')}
          style={{width: '80%'}}>
          <Text
            {...getTestId('Text.fb06a0ff-f66f-46c3-9b14-296dec575e72')}
            size={13}
            weight={'light'}
            align={'center'}>
            {t('FamilyWallets.MissionEntry.Description').toUpperCase()}
          </Text>
        </View>
        <PageSpace
          {...getTestId('PageSpace.1da1ecac-2329-44d9-a24c-daefc9135266')}
          size={34}
        />
        <View
          {...getTestId('View.11485234-9192-41e6-90c7-4ca742ab1ef2')}
          style={MissionEntryStyles.buttonLisContainer}>
          <View
            {...getTestId('View.e49f2177-c648-4b32-8fb9-e7abb2526d5e')}
            style={MissionEntryStyles.checksListContainer}>
            {MissionChecks.map((check, index) => (
              <View
                {...getTestId(
                  'View.0f3ca1e6-8b92-4f24-86cc-30d540ea4eb0.' + index
                )}
                key={check.title}
                style={MissionEntryStyles.checkContainer}>
                <Icon
                  {...getTestId(
                    'Icon.e30e533b-ba45-4906-ab07-fc08775bb72f.' + index
                  )}
                  name={'Checked'}
                  width={21}
                  height={21}
                />
                <Text
                  {...getTestId(
                    'Text.97ef1f7d-d4aa-4148-8f78-e56e37074c84.' + index
                  )}
                  style={MissionEntryStyles.checkText}
                  size={6}
                  weight={'light'}
                  align={'start'}>
                  {t(`FamilyWallets.MissionEntry.${check.title}`)}
                </Text>
              </View>
            ))}
          </View>
          <View {...getTestId('View.9c1e322c-7a43-4e16-a575-4b6f745771f5')}>
            {/*<Button*/}
            {/*  label={t('FamilyWallets.MissionEntry.PrimaryButton')}*/}
            {/*  action={() => multiStepContext.setActiveStep(Mission.Details)}*/}
            {/*/>*/}
          </View>
        </View>
      </View>
    </PageContainer>
  );
};
