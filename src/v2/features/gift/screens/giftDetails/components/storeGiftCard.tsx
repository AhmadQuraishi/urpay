import React, {useCallback, useMemo} from 'react';
import {useTheme} from 'src/Theme/useTheme';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import CellView, {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {
  GiftDetailsResBodyItemsType,
  MediaGalleryEntryRole,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {
  getProductImageFullPath,
  getProductMediaGalleryEntry,
} from 'src/v2/features/marketplace/digital/util';
import style from './style';
import {useStyle} from 'src/Theme/useStyle';
import Button from 'src/v2/components/atoms/button';
import Clipboard from '@react-native-clipboard/clipboard';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTranslation} from 'react-i18next';
import Divider from 'src/v2/components/atoms/divider';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import moment from 'moment';
import {dateFormatter} from 'urpay/utils/dateUtil';
type Props = GiftDetailsResBodyItemsType & {
  index: number;
  createdAt: string;
  isReceiver: boolean;
};
const StoreGiftCard = ({
  media_gallery_entries,
  index,
  name,
  vouchers_items,
  seller_name,
  createdAt,
  isReceiver,
}: Props) => {
  const {expiry, serial_number, voucher_code} = vouchers_items[0] ?? {
    expiry: '',
    serial_number: '',
    voucher_code: '',
  };

  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const copyCode = useCallback(
    (isSerialNumber = false) => {
      if (!isSerialNumber) {
        Clipboard.setString(voucher_code);
        dispatch(SetToast(t('Digitals.CodeCopied'), 'success'));
      } else {
        Clipboard.setString(serial_number);
        dispatch(SetToast(t('Digitals.CodeCopied'), 'success'));
      }
    },
    [dispatch, serial_number, t, voucher_code]
  );
  const imageName = getProductImageFullPath(
    getProductMediaGalleryEntry(
      media_gallery_entries,
      MediaGalleryEntryRole.Thumbnail
    )?.file ?? ''
  );
  const storeGiftCardsDetails = useMemo(() => {
    const formattedDateExpiry = dateFormatter(expiry);
    const formattedDateSentOn = `${dateFormatter(createdAt)} at ${moment(createdAt).format('hh:mm A')}`;
    const data: ICellViewProps[] = [
      {
        id: 'merchantName',
        title: {key: 'Digitals.GiftDets.Label1'},
        subtitle: seller_name,
      },
      {
        id: 'space1',
        title: '',
        subtitle: '',
      },
      {
        id: 'expirationDate',
        title: {key: 'digitalMarketplace.expirationDate'},
        subtitle: formattedDateExpiry,
      },
      {
        id: 'space2',
        title: '',
        subtitle: '',
      },
      {
        id: 'sentOn',
        title: {key: 'Digitals.GiftDets.Label3'},
        subtitle: formattedDateSentOn,
      },
      {
        id: 'space3',
        title: '',
        subtitle: '',
      },
      {
        id: 'serialNumber',
        title: {key: 'Digitals.GiftDets.Label4'},
        // subtitle: serial_number,
        contentStyle: {gap: 2},
        button: {
          id: 'copy_serial_number',
          iconName: 'mpCopyV2',
          type: 'text_action',
          label: serial_number,
          onPress() {
            copyCode(true);
          },
        },
      },
    ];
    return data;
  }, [copyCode, createdAt, expiry, seller_name, serial_number]);
  console.log(imageName);

  return (
    <View>
      <CellView
        key={index}
        avatar={{imageName, sourceType: 'image'}}
        id={String(index)}
        title={name}
        subtitle={{key: 'GiftTyps.Send.Option2'}}
        contentStyle={styles.cardDetailsCell}
      />
      {isReceiver && (
        <View style={styles.voucherContainer}>
          <View>
            <Text
              textSize="XXS"
              color={AppStylesV2.content_paragraph}
              label={{key: 'Digitals.Details.Label1'}}
            />
            <PageSpace size={4} />
            <Text
              textSize="XS"
              color={AppStylesV2.content_heading}
              numberOfLines={1}
              label={voucher_code}
            />
          </View>
          <Button
            type="secondary_default"
            appearance="input_field_button"
            iconName="mpCopyV2"
            iconFill={AppStylesV2.header_icon_fill}
            iconSize={15}
            onPress={() => copyCode(false)}
          />
        </View>
      )}
      <PageSpace />
      <Divider type="cell_divider" />
      <CardDetails
        data={storeGiftCardsDetails}
        style={styles.cardDetailsCell}
        cellType={CellType.KEY_VAL_CELL_VIEW}
      />
    </View>
  );
};

export default StoreGiftCard;
