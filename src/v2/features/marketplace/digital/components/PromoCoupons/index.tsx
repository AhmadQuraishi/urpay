
import * as React from 'react';
import PromoCard from 'src/v2/features/marketplace/digital/components/PromoCard';
import ScreenListView, {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import { getCouponsData } from 'src/v2/features/marketplace/digital/util/promoCodesUtil';
import { GetDMPInquiryResItemType } from 'src/v2/features/marketplace/api/marketplace.types';
import Text, { LabelTranslationType } from 'src/v2/components/atoms/text';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';
import SegmentControl from 'src/v2/components/molecules/segmentControl';
import { getScreenHight } from 'urpay/utils/dimensionsUtil';
import { useTheme } from 'src/Theme/useTheme';
import ChoiceBar from 'src/v2/components/organisms/choiceBar';
import View from 'src/v2/components/atoms/view';
import CellView from 'src/v2/components/molecules/cellView';
import { formateDate } from '../../util';
import { useTranslation } from 'react-i18next';
import SubTitle from 'src/v2/components/atoms/subTitle';
import SheetWithListView from 'src/v2/components/templates/sheets/sheetWithListView';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import { useCallback, useImperativeHandle } from 'react';

type PromoCouponsProps = {
  title?: LabelTranslationType;
  subTitle?: LabelTranslationType;
  actionTitle?: LabelTranslationType;
  onPromoSelection?: (promo: GetDMPInquiryResItemType) => void;
};


const PromoCoupons = React.forwardRef<BottomSheetRef, PromoCouponsProps>(
  ({ actionTitle = { key: 'ApplyCode.Button' },
    onPromoSelection }, ref) => {
    const sheetRef = React.useRef<BottomSheetRef>(null);
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = React.useState(0);
    const { AppStylesV2 } = useTheme();
    const handlePromoSelection = (promo: GetDMPInquiryResItemType) =>
      onPromoSelection && onPromoSelection(promo);

    const open = useCallback((initialId?: string) => {
      sheetRef.current?.open();
    }, []);

    const close = useCallback(() => {
      sheetRef.current?.close();
    }, []);

    useImperativeHandle(ref, () => ({
      open,
      close,
      scrollTop: () => sheetRef.current?.scrollTop(),
      scrollTo: (y: number) => sheetRef.current?.scrollTo(y),
    }));

    const renderItem = ({
      item,
      index,
    }: {
      item: GetDMPInquiryResItemType;
      index: number;
    }) => {
      const promoDate = item?.expiration_date
        ? formateDate(item?.expiration_date)
        : t('Digitals.Promos.Unlimited', 'unlimited');

      return (
        <CellView
          id={item?.code || '' + index}
          title={item?.label || ''}
          subtitleCustomComponent={
            <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' }}>
              <SubTitle
                numberOfLines={1}
                label={`${item?.code}`}
              />
              <SubTitle
                numberOfLines={1}
                color={AppStylesV2.secondary_yellow}
                label={` ${item?.current_number_of_use}/${item?.total_number_of_use} ${t('//TODO:', 'Used')}`}
              />
            </View>
          }

          subtitle2CustomComponent={
            <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' }}> 
              <SubTitle
              textSize='XS'
                numberOfLines={1}
                 label={{key: 'offers.validTo'}}
              />
              <SubTitle
               textSize='XS'
                numberOfLines={1}
                label={` ${promoDate}`}
              />
            </View>
          }
          button={{
            id: item.code,
            item: item,
            label: actionTitle,
            onPress: (id: string, item: any) => handlePromoSelection(item),
          }}

        />
      // );
      // return (
      //   <PromoCard
      //     key={item?.code || index}
      //     onPressItem={handlePromoSelection}
      //     promoData={item}
      //     actionTitle={actionTitle}
      //   />
      );
    };

    const fetchCouponsData = React.useCallback(
      async (
        request?: ListViewRequest
      ): Promise<
        ListViewResponse<{ item: GetDMPInquiryResItemType; index: number }>
      > => {
        const limit = request?.pagination?.limit ?? 20;
        const offset = request?.pagination?.offset ?? 0;
        console.log(
          'calculation',
          request?.pagination?.isCompleted,
          request?.pagination
        );

        if (request?.pagination?.isCompleted) {
          return {
            data: [],
            pagination: undefined,
          };
        }
        const coupons = await getCouponsData({
          status: request?.filter?.type === 'ACTIVE' ? 'active' : 'expired',
          pageSize: limit,
          currentPage: offset,
        });

        if ((coupons?.records?.length ?? 0) > 0) {
          const sortedCouponsAscending =
            coupons?.records?.sort(
              (a, b) =>
                new Date(a.expiration_date).getTime() -
                new Date(b.expiration_date).getTime()
            ) ?? [];

          return {
            data: sortedCouponsAscending?.map((item, index) => ({ item, index })),
            pagination: {
              ...request?.pagination,
              total: coupons?.total_records ?? 0,
              offset: offset + 1,
              isCompleted:
                offset * limit >=
                (request?.pagination?.count ?? coupons?.total_records),
            },
          };
        } else {
          return { data: [], pagination: request?.pagination };
        }
      },
      []
    );

    return (

      <SheetWithListView<GetDMPInquiryResItemType>
        ref={sheetRef}
        filterProps={{
          variant: 'segment',
          chipsList: [
            { label: { key: 'Active.Tab' }, payload: { type: 'ACTIVE' } },
            { label: { key: 'Expired.Tab' }, payload: { type: 'EXPIRED' } },
          ],
        }}
        headerProps={
          {
            headerLabel: { key: 'neopStore.Codes.Header' },
            subTitleLabel: { key: 'neopStore.Codes.Description' },
          }
        }
        renderItem={renderItem}
        fetchData={fetchCouponsData}
        refreshable
        skeletonNumber={5}

      />
    );
  });

export default PromoCoupons;
