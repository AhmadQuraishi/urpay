import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Icon from 'src/v2/components/atoms/media/icon';
import styles from './styles';

export interface IConsentPeriodTimelineProps {
  daysUntilExpiry: number;
  creationDate: string;
  expiryDate: string;
}

// Active consent period: remaining-days pill followed by a two-node
// start -> end timeline.
const ConsentPeriodTimeline: React.FC<IConsentPeriodTimelineProps> = ({
  daysUntilExpiry,
  creationDate,
  expiryDate,
}) => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);

  return (
    <View style={viewStyle.consentPeriodContainer}>
      <View style={viewStyle.consentPeriodPill}>
        <Icon
          name="ClockV3"
          width={20}
          height={20}
          fill={AppStylesV2.button_action}
        />
        <View style={viewStyle.consentPeriodPillTextContainer}>
          <Title
            textSize="S"
            weight="bold"
            label={{
              key: 'neopWallet&Vas.OpenBMain.Label2',
              interpolationMap: {value: daysUntilExpiry},
            }}
          />
          <SubTitle
            textSize="XS"
            label={{key: 'neopWallet&Vas.OpenBMain.Section6'}}
          />
        </View>
      </View>

      <View style={viewStyle.timelineList}>
        <View style={viewStyle.timelineItem}>
          <View style={viewStyle.timelineIconColumn}>
            <View style={viewStyle.timelineIconCircle}>
              <Icon
                name="Calender"
                width={18}
                height={18}
                fill={AppStylesV2.button_action}
              />
            </View>
            <View style={viewStyle.timelineConnector} />
          </View>
          <View style={viewStyle.timelineTextContainer}>
            <SubTitle
              textSize="XS"
              label={{key: 'neopWallet&Vas.ConsentStat.Label1'}}
            />
            <Title textSize="S" weight="bold" label={creationDate} />
            <SubTitle
              textSize="XS"
              label={{key: 'neopWallet&Vas.ConsentStat.Label2'}}
            />
          </View>
        </View>

        <View style={viewStyle.timelineItem}>
          <View style={viewStyle.timelineIconColumn}>
            <View style={viewStyle.timelineIconCircle}>
              <Icon
                name="family_requests_revamp"
                width={18}
                height={18}
                fill={AppStylesV2.button_action}
              />
            </View>
          </View>
          <View style={viewStyle.timelineTextContainer}>
            <SubTitle
              textSize="XS"
              label={{key: 'neopWallet&Vas.ConsentStat.Label3'}}
            />
            <Title textSize="S" weight="bold" label={expiryDate} />
            <SubTitle
              textSize="XS"
              label={{key: 'neopWallet&Vas.ConsentStat.Label4'}}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default React.memo(ConsentPeriodTimeline);
