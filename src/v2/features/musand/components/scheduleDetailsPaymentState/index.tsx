import React from 'react';
import View from 'src/v2/components/atoms/view';
import Svg, {Circle} from 'react-native-svg';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Text, {LabelTranslationType} from 'src/v2/components/atoms/text';

interface DaysUntilNextPaymentProps {
  title?: LabelTranslationType;
  subtitle?: LabelTranslationType;
  color?: string;
  daysLeft: number;
  totalCycleDays?: number;
}

const RADIUS = 70;
const STROKE_WIDTH = 9;
const CIRCUMFERENCE = Math.PI * RADIUS;

const DaysUntilNextPayment: React.FC<DaysUntilNextPaymentProps> = ({
  title,
  subtitle,
  color,
  daysLeft,
  totalCycleDays = 30,
}) => {
  const viewStyle = useStyle(styles);

  const progress = Math.min(daysLeft / totalCycleDays, 1);
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);

  return (
    <View style={{position: 'relative', height: 125}}>
      <View style={viewStyle.container}>
        <Svg width={2 * RADIUS + 10} height={RADIUS + 10}>
          <Circle
            cx={RADIUS + 5}
            cy={RADIUS + 5}
            r={RADIUS}
            stroke={viewStyle.visualColor}
            strokeWidth={STROKE_WIDTH}
            fill="none"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={0}
            strokeLinecap="round"
            transform={`rotate(180 ${RADIUS + 5} ${RADIUS + 6})`}
          />
          {daysLeft > 0 && (
            <Circle
              cx={RADIUS + 5}
              cy={RADIUS + 5}
              r={RADIUS}
              stroke={color ?? viewStyle.actionColor}
              strokeWidth={STROKE_WIDTH}
              fill="none"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              transform={`rotate(${daysLeft <= 30 ? 180 : -90} ${RADIUS + 5} ${RADIUS + 6})`}
            />
          )}
        </Svg>
        <View style={viewStyle.textContainer}>
                    <Text label={{ key: 'neopPrem.SubDet.Label1', interpolationMap: {value: daysLeft}}} color={viewStyle.actionColor} textSize='XXL' />
                    <Text style={viewStyle.labelText} label={{ key: 'neopMusaned.SchedDets.Hint' }} color={viewStyle.labelColor} />
        </View>
      </View>
    </View>
  );
};

export default React.memo(DaysUntilNextPayment);
