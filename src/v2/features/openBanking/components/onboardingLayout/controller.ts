import {getScreenHight} from 'src/util/dimensionsUtil';

export const useController = ({
  bulletVariant,
}: {
  bulletVariant: 'tick' | 'dot';
}) => {
  return {
    illustrationSize: getScreenHight(35),
    isDotBullet: bulletVariant === 'dot',
  };
};
