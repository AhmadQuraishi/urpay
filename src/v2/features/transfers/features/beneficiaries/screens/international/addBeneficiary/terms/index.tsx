import React from 'react';
import {useRoute, useNavigation} from '@react-navigation/native';
import ScreenWithMicroSite from 'src/v2/components/templates/screens/screenWithMicroSite';
import Button from 'src/v2/components/atoms/button';
import {
  BUTTON_APPEARANCE,
  BUTTON_TYPES,
} from 'src/v2/components/atoms/button/constants';
import i18n from 'i18next';


const InternationalBeneficiaryTerms: React.FC = () => {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const {url} = route.params || {};

  return (
    <ScreenWithMicroSite
      headerProps={{
        closeIndicator: 'CUSTOM',
        leftComponent: (
          <Button
            type={BUTTON_TYPES.HEADER_DEFAULT_ICON}
            appearance={BUTTON_APPEARANCE.SMALL}
              iconName={i18n.language === 'ar' ? 'ArrowRight' : 'ArrowLeft'}
            onPress={() => navigation.goBack()}
          />
        ),
      }}
      url={url || ''}
      onClose={() => {
        navigation.goBack();
      }}
    />
  );
};

export default React.memo(InternationalBeneficiaryTerms);

