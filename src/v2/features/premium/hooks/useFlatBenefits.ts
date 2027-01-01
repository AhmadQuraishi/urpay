import {useMemo} from 'react';
import {Util} from 'src/util';
import {useTheme} from 'src/Theme/useTheme';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';

export const useFlatBenefits = (max = undefined) => {
  const {AppStylesV2} = useTheme();

  return useMemo(() => {
    const list = Util.RemoteConfig.getPremiumConfigV2()
      .benefits?.flatMap((b) => b.list)
      ?.slice(0, max);

    return list.map((item, i) => {
      return {
        id: String(i),
        title: {key: item.title},
        subtitle: {key: item.description},
        avatar: {
          size: 'small',
          iconName: item.icon,
          fill: AppStylesV2.premium,
          backgroundColor: AppStylesV2.content_tertiary,
        },
      } as ICellViewProps;
    });
  }, [AppStylesV2, max]);
};
