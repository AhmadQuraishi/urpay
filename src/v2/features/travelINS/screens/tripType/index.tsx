import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from 'src/Theme/useTheme';
import { useTakafulINSTypeController } from './useController';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CellView from 'src/v2/components/molecules/cellView';
import { TravelINSStackParamList } from 'src/v2/features/travelINS/routes/types.ts';
import Text from 'src/v2/components/atoms/text';
import { PageSpace } from 'src/components';
import { View } from 'react-native';

type Props = NativeStackScreenProps<
  TravelINSStackParamList,
  'TravelINSTripType'
>;

const TravelINSTripType: React.FC<Props> = () => {
  const { AppStylesV2 } = useTheme();

  const { onNextPress, tripAreaOptions } = useTakafulINSTypeController();

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: { key: 'neopC&P.TripType.Title' },
        subTitleLabel: { key: 'neopC&P.TripType.Description2' },
        stepsProps: {
          currentStep: 1,
          steps: 4,
        },
        closeIndicator: 'POP',
      }}
      footerProps={{
        primaryButton: {
          label: { key: 'General.Next' },
          onPress: onNextPress,
        },
      }}
    >
      <View style={{ gap: 16 }}>
        <CellView
          id={'OUTBOUND'}
          radioButtonProps={{
            selected: true,
            id: 'OUTBOUND',
            showSelectionBackground: true,
            onSelect: () => {},
          }}
          title={{ key: 'neopC&P.TripType.Label1' }}
          subtitle={{ key: 'neopC&P.TripType.Description' }}
          avatar={{
            iconName: 'world#revamp',
            fill: AppStylesV2.new_color_73,
            backgroundColor: 'transparent',
          }}
        />
        <Text
          label={{ key: 'neopC&P.TripType.Section' }}
          textSize={'XL'}
          color={AppStylesV2.content_body}
        />
        {tripAreaOptions.map((option, index) => (
          <CellView
            key={`${option.id}-${index}`}
            {...option}
            contentStyle={{ minHeight: 70 }}
          />
        ))}
      </View>
    </ScreenWithScroll>
  );
};

export default TravelINSTripType;
