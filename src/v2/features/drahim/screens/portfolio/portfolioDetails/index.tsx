import React, { memo } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import ScreenWithScroll from '../../../../../components/templates/screens/screenWithScroll';
import View from '../../../../../components/atoms/view';
import Card from '../../../../../components/atoms/card';
import Title from '../../../../../components/atoms/title';
import SubTitle from '../../../../../components/atoms/subTitle';
import Text from '../../../../../components/atoms/text';
import Icon from '../../../../../components/atoms/media/icon';
import Image from '../../../../../components/atoms/media/image';
import AvatarView from '../../../../../components/atoms/avatar';
import Button from '../../../../../components/atoms/button';
import Sheet from '../../../../../components/templates/sheets/sheet';
import Badge from 'src/v2/features/drahim/components/badge';
import useDetailController from './controller';
import styles from './styles';

const DrahimPortfolioDetails: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const {
    headerLabel,
    subTitleLabel,
    stats,
    holdings,
    notableCompanyLogos = [],
    notableCompaniesCount = 0,
    sheetRef,
    isLoading,
    onSelect,
    onDiscard,
    onConfirmSelect,
  } = useDetailController();

  return (
    <ScreenWithScroll
      headerProps={{
        closeIndicator: 'POP',
        headerLabel,
        subTitleLabel,
      }}
      footerProps={{
        primaryButton: { label: {key:'Select.Button'}, onPress: onSelect, loading: isLoading, disabled: isLoading },
      }}
    >
      <View style={viewStyle.container}>
        <Card style={viewStyle.section}>
          <Title
            label={{ key: 'neopWallet&Vas.PortfInfo.Title' }}
            textSize="L"
            weight="medium"
            color={AppStylesV2.content_accent}
          />

          <View style={viewStyle.chartImageWrapper}>
            <Image name="chartPerformance" resizeMode="contain" style={viewStyle.chartImage} />
          </View>

          <View style={viewStyle.chartYearsRow}>
            <Text label="2022" textSize="XS"/>
            <Text label="2023" textSize="XS"/>
            <Text label="2024" textSize="XS"/>
            <Text label="2025" textSize="XS"/>
            <Text label="2026" textSize="XS"/>
          </View>
        </Card>

        <Card style={viewStyle.statsCard} type="NONE">
          {stats.map((metric) => (
            <View key={metric.id} style={viewStyle.statRow}>
              <AvatarView
                iconName={metric.iconName}
                size="small"
                backgroundColor={AppStylesV2.primary_50}
                fill={AppStylesV2.content_accent}
              />
              <Text label={metric.value} textSize="M" weight="bold" />
              <Text label={metric.label} textSize="S" color={AppStylesV2.content_paragraph} />
            </View>
          ))}
        </Card>

        <View style={viewStyle.section}>
          <View style={viewStyle.holdingsGrid}>
            {holdings.map((holding) => (
              <Card key={holding.id} style={viewStyle.holdingCard}>
                <Badge
                  label={holding.category}
                  iconName={holding.iconName}
                  backgroundColor={holding.colorHex ?? AppStylesV2.neutrals_1000}
                  contentColor={AppStylesV2.content_inverted}
                />
                <Text label={holding.name} textSize="S" weight="medium" numberOfLines={2} />
                <Text label={holding.percentage} textSize="XS" color={AppStylesV2.content_paragraph} />
              </Card>
            ))}
          </View>
        </View>

        <Card style={viewStyle.section}>
          <Title label={{key:"neopWallet&Vas.PortfInfo.Section"}} textSize="L" weight="medium" />
          <View style={viewStyle.companiesRow}>
            {notableCompanyLogos.slice(0, 5).map((logoUrl, index) => (
              <AvatarView
                key={logoUrl}
                imageName={logoUrl}
                imageResizeMode="contain"
                iconStyle={viewStyle.companyLogoImage}
                backgroundColor={AppStylesV2.background_light}
                withBorder
                borderColor={AppStylesV2.border_default}
                size="small"
                style={index > 0 && viewStyle.companyLogo}
              />
            ))}
            {notableCompaniesCount > 5 && (
              <Badge
                label={`+${notableCompaniesCount - 5}`}
                backgroundColor={AppStylesV2.background_light_accent}
                contentColor={AppStylesV2.content_accent}
                style={viewStyle.companiesCountBadge}
                weight="bold"
              />
            )}
          </View>
        </Card>
      </View>

      <Sheet
        ref={sheetRef}
        sheetSize="S"
        adjustToContentHeight
        footerComponent={
          <View style={viewStyle.sheetFooter}>
            <Button
              type="secondary_default"
              appearance="button_medium"
              label={{key:"Discard.Button"}}
              onPress={onDiscard}
              style={viewStyle.sheetButton}
            />
            <Button
              type="primary_default"
              appearance="button_medium"
              label={{key:"AgreeConfirm.Button"}}
              onPress={onConfirmSelect}
              style={viewStyle.sheetButton}
            />
          </View>
        }
      >
        <View style={[viewStyle.sheetIcon, { backgroundColor: AppStylesV2.primary_50 }]}>
          <Icon name="NotificationBell" width={30} height={42} fill={AppStylesV2.content_accent} />
        </View>
        <Title
          textSize="XXL"
          label={{key:"neopWallet&Vas.AnotherPortf.Title"}}
          align="center"
          style={viewStyle.sheetTitle}
        />
        <SubTitle
          textSize="M"
          label={{key:"neopWallet&Vas.AnotherPortf.Description"}}
          align="center"
          style={viewStyle.sheetDescription}
        />
      </Sheet>
    </ScreenWithScroll>
  );
};

export default memo(DrahimPortfolioDetails);
