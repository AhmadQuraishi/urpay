import React, { useMemo } from 'react';

import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import { useTheme } from 'src/Theme/useTheme';

import Screen from 'src/v2/components/templates/screens/screen';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Image from 'src/v2/components/atoms/media/image';
import EligibleModal from 'src/v2/features/advanceSalary/components/eligibleModal';
import useController from './useController';

const AdvanceSalaryOnboarding = () => {
  const { AppStylesV2 } = useTheme();
  const viewStyle = useStyle(styles);

  const {
    loading,
    termsUrl,
    eligibleModalRef,
    ineligibleErrorCode,
    onNextPress,
  } = useController();

  const footerProps = useMemo(
    () => ({
      acceptancelinks: [
        {
          label: { key: 'Accept.TNC' },
          buttonLabel: { key: 'TNC.Button2' },
          link: termsUrl,
        },
        {
          label: { key: 'Emkan.AdvSal.Hint2' },
          link: '',
          buttonLabel: ''
        },
      ],
      primaryButton: {
        label: { key: 'General.Next' },
        onPress: onNextPress,
      },
    }),
    [termsUrl, onNextPress]
  );

  return (
    <Screen
      headerProps={{
        headerLabel: { key: 'AdvanceSalary.Header' },
        closeIndicator: 'POP',
      }}
      screenLoader={loading}
      footerProps={footerProps}
    >
      <View style={viewStyle.hero}>
        <Image
          name={'advanceSalaryOnBoardingII'}
          width={260}
          height={260}
          resizeMode={'contain'}
          style={viewStyle.image}
        />
        <View>
          <Text
            label={{ key: 'Emkan.AdvSal.Title1' }}
            textSize={'XXL'}
            weight={'bold'}
            align={'center'}
          />

          <Text
            label={{ key: 'Emkan.AdvSal.Des1' }}
            textSize={'S'}
            weight={'light'}
            align={'center'}
            color={AppStylesV2.content_paragraph}
            style={viewStyle.description}
          />
        </View>
      </View>

      <EligibleModal
        modalRef={eligibleModalRef}
        errorCode={ineligibleErrorCode}
      />
    </Screen>
  );
};

export default React.memo(AdvanceSalaryOnboarding);
