import React from 'react';
import {View, Image} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';
import styles from './styles';

interface IStepFlowItem {
  iconName: string | any;
  iconFill?: string;
  bgColor?: string;
  TextContent: string;
}

interface IStepsFlowProps {
  iconWidth?: number;
  iconHeight?: number;
  textMaxWidth?: number;
  style?: any;
  contents: IStepFlowItem[];
}

const StepsFlow: React.FC<IStepsFlowProps> = ({
  style: customStyle,
  iconWidth = 40,
  iconHeight = 40,
  textMaxWidth = 180,
  contents = [],
}) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  return (
    <Card style={[style.container, customStyle]}>
      <View style={style.stepsContainer}>
        {contents.length ? (
          contents.map((element, index) => (
            <React.Fragment key={index}>
              <View style={style.stepItem}>
                <View style={style.stepItemContent}>
                  {typeof element.iconName === 'string' ? (
                    <View
                      style={[
                        style.iconContainer,
                        {
                          backgroundColor:
                            element.bgColor || AppStylesV2.background_dark_10,
                        },
                      ]}>
                      <Icon
                        name={element.iconName}
                        width={iconWidth}
                        height={iconHeight}
                        fill={element.iconFill}
                      />
                    </View>
                  ) : (
                    <Image source={element.iconName} style={style.imageIcon} />
                  )}

                  <View style={[style.textWrapper, {maxWidth: textMaxWidth}]}>
                    <Text
                      numberOfLines={2}
                      style={style.textContainer}
                      label={{key: element.TextContent}}
                      align='center'
                    />
                  </View>
                </View>

                {index !== contents.length - 1 && (
                  <View style={style.dividerContainer} />
                )}
              </View>
            </React.Fragment>
          ))
        ) : (
          <Text label="..." />
        )}
      </View>
    </Card>
  );
};

export default StepsFlow;
