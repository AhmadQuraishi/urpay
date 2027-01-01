import React, { memo, useMemo } from 'react';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import styles from './styles';
import useController from './controller';

const ConsentsScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();

  const { loading, consentCardData } = useController();

  const headerProps: IScreenHeaderProps = useMemo(() => {
    return {
      headerLabel: { key: 'neopProfile.Consents.Title' },
      subTitleLabel: { key: 'neopProfile.Consents.SubTitle' },
      closeIndicator: 'POP',
    };
  }, []);

  const subtitleComponent = useMemo(() => {
    return consentCardData.map((consent) => {
      return {
        ...consent,
        subtitleCustomComponent: (
          <View style={viewStyle.subtitleContainer}>
            <Text
              label={`Ver ${consent.item.policyVersion}`}
              textSize="S"
              color={AppStylesV2.content_paragraph}
            />
            <View
              style={[
                viewStyle.statusChip,
                {
                  backgroundColor: !consent.item.consentStatus
                    ? AppStylesV2.background_light_negative
                    : AppStylesV2.background_light_positive,
                },
              ]}
            >
              <Text
                label={
                  !consent.item.consentStatus
                    ? { key: 'Rejected.Status' }
                    : { key: 'Completed.Status' }
                }
                textSize="XS"
                color={
                  !consent.item.consentStatus
                    ? AppStylesV2.content_negative
                    : AppStylesV2.content_positive
                }
              />
            </View>
          </View>
        ),
        withArrow: true,
      };
    });
  }, [consentCardData, AppStylesV2, viewStyle]);

  return (
    <ScreenWithScroll headerProps={headerProps} refreshable={false}>
      <View style={viewStyle.container}>
        {/* Consent Cards */}
        <CardDetails data={subtitleComponent} skeleton={loading} />
      </View>
    </ScreenWithScroll>
  );
};

export default memo(ConsentsScreen);
