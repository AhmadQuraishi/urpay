import { useNavigation } from '@react-navigation/native';
import { TravelINSNavProp } from 'src/v2/features/travelINS/routes/types.ts';
import { useCallback, useMemo } from 'react';
import type { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useTravelINSFlow } from 'src/v2/features/travelINS/routes/context';

export const useTakafulINSTypeController = () => {
  const navigation = useNavigation<TravelINSNavProp>();
  const { tripType, setTripType } = useTravelINSFlow();

  const { selectedArea } = tripType;

  const onAreaSelect = useCallback(
    (areaId: string) => {
      setTripType((current) => ({ ...current, selectedArea: areaId }));
    },
    [setTripType]
  );

  const tripAreaOptions = useMemo<ICellViewProps[]>(
    () => [
      {
        id: '1',
        radioButtonProps: {
          selected: selectedArea === '1',
          id: '1',
          onSelect: onAreaSelect,
          showSelectionBackground: true,
        },
        title: { key: 'neopC&P.TripType.Label2' },
      },
      {
        banner: {
          icon: { name: 'FlashII' },
          label: { key: 'ComingSoon.Tag1' },
        },
        id: '2',
        radioButtonProps: {
          selected: selectedArea === '2',
          id: '2',
          disabled: true,
          onSelect: onAreaSelect,
          showSelectionBackground: true,
        },
        title: { key: 'neopC&P.TripType.Label3' },
      },
      {
        banner: {
          icon: { name: 'FlashII' },
          label: { key: 'ComingSoon.Tag1' },
        },
        id: '3',
        radioButtonProps: {
          selected: selectedArea === '3',
          id: '3',
          disabled: true,
          onSelect: onAreaSelect,
          showSelectionBackground: true,
        },
        title: { key: 'neopC&P.TripType.Label4' },
      },
    ],
    [onAreaSelect, selectedArea]
  );

  const onNextPress = useCallback(() => {
    navigation.navigate(PrivateRoutes.TRAVEL_INS.FORM);
  }, [navigation]);

  return {
    onNextPress,
    tripAreaOptions,
  };
};
