import { View } from 'react-native';
import { useTheme } from 'src/Theme/useTheme';
import Text from 'src/v2/components/atoms/text';
import { dateFormatter } from 'src/util/dateUtil.ts';
import Icon from 'src/v2/components/atoms/media/icon';
import { useStyle } from 'src/Theme/useStyle';

export const WaitingView = ({ children, waitingExpiryDate, width, height }) => {
  const { AppStylesV2 } = useTheme();
  const style = useStyle(styles);

  console.log({ waitingExpiryDate });

  return (
    <View
      style={{
        width,
        height,
        borderRadius: 16,
        overflow: 'hidden',
      }}
    >
      {children}
      {!!waitingExpiryDate && (
        <View style={[{ width, height }, style.blurView]}>
          <Text
            label={{ key: 'neopCards.CardsOrder.ErrorHint1' }}
            color={AppStylesV2.content_inverted}
            align={'center'}
            textSize={'S'}
          />
          <View style={style.dateView}>
            <Icon
              name={'CalendarIII'}
              width={16}
              height={16}
              fill={AppStylesV2.content_inverted}
            />
            <Text
              label={dateFormatter(waitingExpiryDate)}
              color={AppStylesV2.content_inverted}
              align={'center'}
              textSize={'S'}
            />
          </View>
        </View>
      )}
    </View>
  );
};

const styles = (AppStylesV2) => ({
  blurView: {
    backgroundColor: '#00000099',
    zIndex: 999,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    justifyContent: 'center',
    alignItems: 'center',
    padding: AppStylesV2.page_padding,
    gap: 16,
  },
  dateView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
});
