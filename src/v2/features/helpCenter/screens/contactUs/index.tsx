import React, { memo, useMemo, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Title from 'src/v2/components/atoms/title';
import Button from 'src/v2/components/atoms/button';
import Card from 'src/v2/components/atoms/card';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import useController from './controller';
import styles from './styles';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Icon from 'src/v2/components/atoms/media/icon';

const ContactUs: React.FC = () => {
    const { t } = useTranslation();
  const viewStyle = useStyle(styles);
    const { AppStylesV2 } = useTheme();

  const {
    socials,
    handleCall,
    handleEmail,
    openUrl,
    phoneNumbers,
    emailAddress,
  } = useController();

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
            headerLabel: { key: 'Help&Sup.Call.Header' },
      closeIndicator: 'POP',
    }),
    []
  );

  const handleCallFromSaudi = useCallback(() => {
    handleCall(phoneNumbers.fromSaudi);
  }, [handleCall, phoneNumbers.fromSaudi]);

  const handleCallFromOther = useCallback(() => {
    handleCall(phoneNumbers.fromOtherCountries);
  }, [handleCall, phoneNumbers.fromOtherCountries]);

  const renderCallSection = useMemo(
    () => (
      <Card>
        {/* Call from Saudi */}
        <View style={viewStyle.callRow}>
          <View style={viewStyle.callColumn}>
            <SubTitle
              textSize="XS"
              color={AppStylesV2.content_paragraph}
                            label={{ key: 'Help&Sup.Call.Label1' }}
            />
            <Text
              textSize="M"
              weight="bold"
              label={phoneNumbers.fromSaudi || ''}
            />
          </View>
          <Button
                        label={{ key: 'general.call' }}
            type="secondary_default"
            appearance="button_small"
            iconName="phone#revamp"
            onPress={handleCallFromSaudi}
          />
        </View>

        <View style={viewStyle.divider} />

        {/* Call from other countries */}
        <View style={viewStyle.callRow}>
          <View style={viewStyle.callColumn}>
            <SubTitle
              textSize="XS"
              color={AppStylesV2.content_paragraph}
                            label={{ key: 'Help&Sup.Call.Label2' }}
            />
            <Text
              textSize="M"
              weight="bold"
              label={phoneNumbers.fromOtherCountries || ''}
            />
          </View>
          <Button
                        label={{ key: 'general.call' }}
            type="secondary_default"
            appearance="button_small"
            iconName="phone#revamp"
            onPress={handleCallFromOther}
          />
        </View>

        <View style={viewStyle.divider} />

        {/* Email */}
        <View style={viewStyle.callRow}>
          <View style={viewStyle.callColumn}>
            <SubTitle
              textSize="XS"
              color={AppStylesV2.content_paragraph}
              label={{key: 'Help&Sup.Call.Label4'}}
            />
            <Text textSize="M" weight="bold" label={emailAddress || ''} />
          </View>
          <Button
            label={{key: 'Email.Button'}}
            type="secondary_default"
            appearance="button_small"
            iconName="RevampContactUsEmail"
            onPress={handleEmail}
          />
        </View>
      </Card>
    ),
    [
      viewStyle,
      AppStylesV2,
      phoneNumbers,
      emailAddress,
      handleCallFromSaudi,
      handleCallFromOther,
      handleEmail,
    ]
  );

  const renderSocialIcons = useMemo(
    () => (
      <View style={viewStyle.socialsRow}>
        {socials.map((social: any) => (
                    <Card key={social.name} onPress={() => openUrl(social.url)} style={viewStyle.socialCard}>
            <Icon name={social.icon} width={28} height={28} />
          </Card>
        ))}
      </View>
    ),
    [viewStyle, socials, openUrl]
  );

  return (
    <ScreenWithScroll headerProps={headerProps}>
      <View style={viewStyle.container}>
        {/* Call Customer Care Section */}
        {renderCallSection}

        {/* Find us on Section */}
                <Title label={{ key: 'Help&Sup.Call.Section3' }} textSize="XXL" />
        {renderSocialIcons}
      </View>
    </ScreenWithScroll>
  );
};

export default memo(ContactUs);
