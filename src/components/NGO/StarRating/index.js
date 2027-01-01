// @flow

import React, {useState, useEffect} from 'react';
import {View, TouchableOpacity, Image} from 'react-native';
import IconV2 from '../../../components/IconsV2';
import getTestId from 'urpay/utils/getTestId';

type Props = {
  onRatingSelect?: (rating: number) => void,
  initialRating?: number,
  width?: number,
  height?: number,
  containerStyle?: any,
};

const StarRating = ({
  initialRating,
  onRatingSelect,
  width,
  height,
  containerStyle,
}: Props) => {
  const [rating, setRating] = useState(
    initialRating !== undefined ? initialRating : 0
  );

  useEffect(() => {
    setRating(initialRating);
  }, [initialRating]);

  const handleStarPress = (index) => {
    setRating(index);
    if (onRatingSelect) {
      onRatingSelect(index);
    }
  };

  const renderStars = () => {
    let stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.19b2832e-2499-446b-b9a5-e6be784c9f21.' + i
          )}
          key={i}
          onPress={() => handleStarPress(i)}
          disabled={!onRatingSelect} // Disable if onRatingSelect is not provided
          style={containerStyle}>
          <IconV2
            name={i <= rating ? 'filledStar' : 'unfilledStar'}
            width={width || 46}
            height={height || 46}
            style={{marginRight: i === 5 ? 0 : 2}}
          />
        </TouchableOpacity>
      );
    }
    return stars;
  };

  return <View style={{flexDirection: 'row'}}>{renderStars()}</View>;
};

export default StarRating;
