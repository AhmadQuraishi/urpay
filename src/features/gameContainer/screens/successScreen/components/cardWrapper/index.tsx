import ContentWrapper from '../contentWrapper';
import {Util} from 'urpay/utils/index';

type Props = {
  height?: number;
  children: any;
};
const CardWapper = ({height, children}: Props) => {
  const h = Util.Functions.GetDeviceDimensions().height;
  return (
    <ContentWrapper height={h / (height ?? 2.3)}>
      <>{children}</>
    </ContentWrapper>
  );
};

export default CardWapper;
