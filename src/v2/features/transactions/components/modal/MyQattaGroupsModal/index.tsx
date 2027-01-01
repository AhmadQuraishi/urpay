import React, {useRef, useImperativeHandle, useCallback, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {useStyle} from 'src/Theme/useStyle';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import Icon from 'src/v2/components/atoms/media/icon';
import {useGetGroupQatta} from './useGetGroupQatta';
import {useQattaIcons} from './useQattaIcons';
import {ClearSelectedTransaction} from 'urpay/redux/redux.actions/Transaction.action';
import {Util} from 'src/util';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import style from './style';
import {ModalHeader} from './header';
import QattaMemberItem from 'src/v2/features/transactions/components/molecules/qattaMemberItem';

type Props = {
  onAddNewGroup: () => void | Promise<void>;
  onClickItem: (groupId: string) => void | Promise<void>;
  onClose?: () => void;
};

const LIMIT = 20;

export const MyQattaGroupsModal = React.forwardRef<BottomSheetRef, Props>(
  (props, ref) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const modalRef = useRef<BottomSheetRef>(null);
    const viewStyle = useStyle(style);

    const {getGroupQatta} = useGetGroupQatta();
    const {qattaIcons, qattaIconsLoading} = useQattaIcons();

    const open = useCallback(async () => {
      modalRef.current?.open();
    }, []);

    const close = useCallback(
      (keepTransaction?: boolean) => {
        modalRef.current?.close();
        if (!keepTransaction) {
          dispatch(ClearSelectedTransaction());
        }
        props.onClose?.();
      },
      [dispatch, props.onClose]
    );

    useImperativeHandle(ref, () => ({
      open,
      close,
      scrollTop: () => modalRef.current?.scrollTop(),
      scrollTo: (y: number) => modalRef.current?.scrollTo(y),
    }));

    const hint1 = useMemo(() => t('QattaN.GroupDash.Hint1'), [t]);
    const hint2 = useMemo(() => t('QattaN.GroupDash.Hint2'), [t]);

    // Fetch function for ScreenListView
    const fetchGroups = useCallback(
      async (request?: any) => {
        const offset = request?.pagination?.offset || 0;
        const response = await getGroupQatta(
          offset,
          LIMIT,
          'ACTIVE',
          true,
          'ACTIVE'
        );

        return {
          data: response?.groups || [],
          pagination: {
            count: response?.groupsCount || 0,
            offset: offset,
          },
        };
      },
      [getGroupQatta]
    );

    const renderItem = useCallback(
      (item: any, index: number) => (
        <QattaMemberItem
          index={index}
          onClickAction={() => props.onClickItem(item?.groupId)}
          withUrPayLogo={true}
          title={item?.groupName}
          subTitle={item?.isGroupOwner ? hint1 : hint2}
          showSvgIcon={true}
          expenseIconId={item?.groupIconId}
          hideAmount={true}
          qattaType="groups"
          qattaIcons={qattaIcons}
          qattaIconsLoading={qattaIconsLoading}
        />
      ),
      [props.onClickItem, hint1, hint2, qattaIcons, qattaIconsLoading]
    );

    const snapPoint = useMemo(() => {
      return Util.Functions.GetDeviceDimensions().height * 0.9;
    }, []);

    const footer = useMemo(() => {
      return (
        <Button
          type="primary_default"
          appearance="button_medium"
          onPress={props.onAddNewGroup}
          label={{key: 'AddNewGroup.Button'}}
        />
      );
    }, []);

    const header = useMemo(() => {
      return <ModalHeader onClose={close} />;
    }, [close]);

    return (
      <BottomSheet
        ref={modalRef}
        snapPoint={snapPoint}
        footerComponent={footer}
        scrollEnabled={true}>
        <ScreenWithListView
          fetchData={fetchGroups}
          renderItem={renderItem}
          emptyViewProps={{
            iconName: 'people1',
            titleKey: {key: 'QattaN.ActiveGroup.Title'},
            subTitleKey: {key: 'QattaN.ActiveGroup.Description'},
          }}
          headerView={header}
          refreshable={true}
          pageCount={LIMIT}
          skipScreenPaddingTop={true}
          idleView={undefined}
          errorView={undefined}
        />
      </BottomSheet>
    );
  }
);

export default React.memo(MyQattaGroupsModal);
