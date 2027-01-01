import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import Button from '../../components/ButtonV2';
import {Util} from '../../util';
import {PageSpace} from '../PageSpace/pageSpace';
import {SliderModalV2} from '../SliderModalV2/sliderModalV2';
import {SuccessNewContainer} from '../SuccessNewContainer';
import {useTheme} from 'src/Theme/useTheme';

const InfoModel = ({onClose = () => {}, iconColor = 'transparent', ...props}) => {
  //TODO: Abuhejleh to add types here
  const {AppStylesV2} = useTheme();
  const modalRef = React.useRef();
  React.useEffect(() => {
    if (props.isOpen) {
      modalRef.current.open();
    } else {
      modalRef.current.close();
    }
  }, [props.isOpen]);

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.f9c93489-dead-40b4-aaf6-162b5b63e2bd')}
      ref={modalRef}
      onClose={onClose}
      withPaddingBottom
      snapPoint={Util.Functions.GetDeviceDimensions().height / 1.5}
      style={{justifyContent: 'space-between', flexGrow: 1}}
      bgColor={AppStylesV2.background_default}>
      <View
        {...getTestId('View.8e1e3498-de15-413b-a133-f1bb762c543f')}
        style={{
          padding: 30,
          height: Util.Functions.GetDeviceDimensions().height * 0.6,
          flex: 1,
          justifyContent: 'space-between',
        }}>
        {props?.children ? (
          props?.children
        ) : (
          <SuccessNewContainer
            {...getTestId(
              'SuccessNewContainer.d2dc63c9-78e0-475d-a6b2-27ff9c37c539'
            )}
            title={props.title}
            message={props.message}
            iconName={props.iconName}
            iconFill={iconColor}
            iconStyle={props.iconStyle}
          />
        )}
        <View
          {...getTestId('View.f480b9b2-5fc3-4c27-a95d-3e0f98ec1964')}
          style={{marginTop: 10}}>
          {props.secondButtonLabel && (
            <>
              <Button
                label={props.secondButtonLabel}
                style={{marginTop: 10}}
                action={() => {
                  props.secondaryAction && props.secondaryAction();
                  return modalRef.current.close();
                }}
                type="secondary"
              />
              <PageSpace
                {...getTestId('PageSpace.affdac83-4466-4104-9442-7b01cedc5559')}
              />
            </>
          )}

          <Button
            label={props.primaryButtonLabel}
            style={{marginTop: 10}}
            action={props.primaryAction}
            disabled={props.primaryDisable}
            type={'primary'}
          />
        </View>
      </View>
    </SliderModalV2>
  );
};
export default InfoModel;
