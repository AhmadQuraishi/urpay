import {StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/core';

import {PageSpace} from 'urpay/components';

import {CardWithIcon} from 'src/components/CardWithIcon';
import Icon from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'src/util';
import { DashedCardWithIcon } from './dashedCardWithIcon';


const SingleCarImage = (props) => {
  const {icon, label, name, index, setUploadedImage, uploadedImage, route} =
    props || {};
  const navigation = useNavigation();
  const {AppStylesV2} = useTheme();

  const itemHeight = 90;
  const itemWidth =
    (Util.Functions.GetDeviceDimensions().width -
      AppStylesV2.page_padding * 2 -
      3 * 8) /
    4;

  const imageFormatter = `data:image/png;base64,${uploadedImage?.[name]}`;

  const borderColor = props.doseSubmitted
    ? AppStylesV2.background_positive
    : AppStylesV2.border_action;

  const imageOverlay = () => {
    return (
      <View
        style={{
          ...StyleSheet.absoluteFillObject,
          backgroundColor: '#D6F5EAD9', // Green with transparency
          zIndex: 1,
          borderRadius: 8,
          justifyContent: 'center',
          alignItems: 'center',
          // bottom:10
        }}>
        <View
          style={{
            backgroundColor: AppStylesV2.background_light_positive,
            width: 42,
            height: 42,
            borderRadius: 50,
            justifyContent: 'center',
            alignItems: 'center',
            // marginBottom:5
            // bottom: 5,
          }}>
          <Icon name="dmpSplit-check-green" width={21} height={21} />
        </View>
        <PageSpace size={5} />
        <Text size={12} color={AppStylesV2.background_positive}>
          {label}
        </Text>
      </View>
    );
  };
  return (
    <DashedCardWithIcon
      labelSize={11}
      type={'dashed'}
      icon={icon}
      iconProps={{name: icon, width: 24, height: 24}}
      {...(uploadedImage?.[name] == null ? {label} : {})}
      onPress={() =>
        uploadedImage?.[name] != null
          ? navigation.navigate(PrivateRoutes.TAKAFUL.PREVIEW_IMAGE, {
              ...route.params,
              imageParams: {
                name,
                setUploadedImage,
                uploadedImage,
                index,
                label,
              },
              afterAdding: true,
            })
          : navigation.navigate(PrivateRoutes.TAKAFUL.ADD_IMAGE, {
              ...route.params,
              imageParams: {
                name,
                setUploadedImage,
                uploadedImage,
                index,
                label,
              },
              afterAdding: false,
            })
      }
      style={{
        height: itemHeight,
        width: itemWidth,
        zIndex: 2,
        borderRadius: 8,
        borderTopLeftRadius: 8,
        overflow: 'hidden', // this is crucial for rounded corners to apply
        ...(uploadedImage?.[name] != null ? {paddingHorizontal: 1} : {}),
      }}
      borderColor={borderColor}
      contentColor={AppStylesV2.content_action}
      iconBgColor={AppStylesV2.header_icon_background}
      sourceType={uploadedImage?.[name] != null ? 'image' : 'icon'}
      sourceUrl={imageFormatter}
      asIconWithNoBG={!!uploadedImage?.[name]}
      sourceWidth={itemWidth - 2}
      sourceHeight={itemHeight - 2}
      imageStyle={{borderRadius: 8}}
      withImageOverlay={props.doseSubmitted ? imageOverlay : null}
      disabled={props.doseSubmitted}
      resizeMode={'stretch'}

      // iconFill={AppStylesV2.content_action}
    />
  );
};

export default SingleCarImage;
