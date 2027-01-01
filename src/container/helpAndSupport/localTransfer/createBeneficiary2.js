//@flow

import getTestId from 'urpay/utils/getTestId';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {useDispatch} from 'react-redux';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';

import {ActivityIndicator} from '../../../components/ActivityIndicator';
import ButtonV2 from '../../../components/ButtonV2';
import {ListView} from '../../../components/ListView';
import {MultiStepFlowContext} from '../../../components/MultiStepFlow/multiStepFlow';
import {PageSpace} from '../../../components/PageSpace/pageSpace';
import Text from '../../../components/TextV2';
import EmptyComponent from '../components/emptyComponent';
import ListComponentItem from '../components/listComponent';
import {useTheme} from 'src/Theme/useTheme';

function CreateBeneficiary2(props) {
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const [data, setData] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const currentPage = React.useRef(0);
  const paginationDetails = React.useRef<{
    limit: number,
    totalRecords: number,
  }>({limit: 40, totalRecords: null});
  React.useEffect(() => {
    getBeneficiariesList().then();
  }, []);

  const getBeneficiariesList = async (pageNumber: number = 0) => {
    setIsLoading(true);
    try {
      const response = await API.API_Calls.Beneficiaries.getBeneficiaries({
        limit: paginationDetails.current.limit,
        offset: pageNumber * paginationDetails.current.limit,
        type: 'LOCAL',
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      paginationDetails.current = {
        ...paginationDetails.current,
        totalRecords: response.body.count,
      };
      var activeBeneficiaries;
      if (multiStepContext.state.beneficiaryStatus === 'INACTIVE') {
        activeBeneficiaries = response.body.beneficiariesList.filter(
          (beneficiary) =>
            beneficiary.status === 'INACTIVE' ||
            beneficiary.status === 'PENDING'
        );
      } else {
        activeBeneficiaries = response.body.beneficiariesList.filter(
          (beneficiary) => beneficiary.status === 'ACTIVE'
        );
      }

      if (pageNumber === 0) {
        setData(activeBeneficiaries);
      } else {
        setData([...response.body.beneficiariesList, ...activeBeneficiaries]);
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsLoading(false);
    }
  };

  // const getBeneficiariesList = async (pageNumber: number = 0) => {
  //     setIsLoading(true)
  //     try {
  //         const response = await API.API_Calls.Beneficiaries.getBeneficiaries({
  //             limit: paginationDetails.current.limit,
  //             offset: pageNumber * paginationDetails.current.limit,
  //             type: 'LOCAL',
  //         });
  //         if (response.withError === true) {
  //             dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
  //             return;
  //         }
  //         paginationDetails.current = {
  //             ...paginationDetails.current,
  //             totalRecords: response.body.count,
  //         };
  //         if (pageNumber === 0) {
  //             setData(response.body.beneficiariesList);
  //         } else {
  //             setData([
  //                 ...beneficiariesList,
  //                 ...response.body.beneficiariesList,
  //             ]);
  //         }
  //     } catch (e) {
  //         dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
  //     } finally {
  //         setIsLoading(false);
  //     }
  // }

  // TODO: render Item list.
  const renderItem = (data) => {
    return (
      <ListComponentItem
        index={data.index}
        {...getTestId(
          'ListComponentItem.046aa90b-d48a-4990-987a-1a3f08589f1f' + data.index
        )}
        data={data}
        selectedId={selectedId}
        setSelectedId={setSelectedId}
        title={data?.item?.accountHolderName}
        desc={data?.item?.bankName}
        active={selectedId?.item?.beneficiaryId === data?.item?.beneficiaryId}
      />
    );
  };

  const onNextHandler = () => {
    multiStepContext.setContextState({
      step: multiStepContext.state.step + 1,
      beneficiaryDetails: selectedId,
      flow: 'beneficiary',
    });
  };
  return (
    <View
      {...getTestId('View.ccc5a381-2d03-459e-8d70-254ac428fe1f')}
      style={{
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
        paddingBottom: 29,
      }}>
      <View
        {...getTestId('View.3da80a1d-c5a2-4a02-ad54-fe0cfd13cd49')}
        style={{padding: 10, paddingHorizontal: AppStylesV2.page_padding}}>
        <Text
          {...getTestId('Text.c65d9b54-4b02-41a4-9c9d-799238ce9ade')}
          weight={'regular'}
          color={AppStylesV2.content_heading}
          size={24}>
          {t('Help.LocalBen.Section')}
        </Text>
        <PageSpace
          {...getTestId('PageSpace.c2012275-5afd-47d6-bf61-c25daf252a0d')}
        />
      </View>
      <View
        {...getTestId('View.4d301584-88f7-4411-93af-c9ebdf9dbed4')}
        style={{
          flex: 1,
          paddingHorizontal: 5,
        }}>
        {data === null ? (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.eb85237f-7fd9-4df4-a3d0-9f3b9316ad60'
            )}
          />
        ) : (
          <ListView
            {...getTestId('ListView.26cd55e1-4720-4976-9335-e5a55e3ede01')}
            data={data}
            renderComponent={renderItem}
            disableInlineRender={true}
            keyExtractor={(item) => item?.id}
            isSectionList={false}
            listStyle={{
              backgroundColor: AppStylesV2.background_default,
              borderWidth: 0,
            }}
            onLoadMore={() => {}}
            withFooter={false}
            isNoLineSeperater={true}
            EmptyComponent={
              <EmptyComponent
                {...getTestId(
                  'EmptyComponent.6d7541a9-fa28-4a62-9985-39e44af7a5cf'
                )}
                title={t('Help.NoBeneficiary.Title')}
                description={t('Help.NoBeneficiary.Description')}
                iconName={'EmptyListIcon'}
                style={{marginTop: 200}}
              />
            }
          />
        )}
      </View>

      <View
        {...getTestId('View.86345c19-6912-4bcc-a77d-8109baba0b42')}
        style={{
          width: '100%',
          backgroundColor: AppStylesV2.background_default,
          padding: AppStylesV2.page_padding,
          paddingBottom: 0,
        }}>
        <ButtonV2
          {...getTestId('ButtonV2.de76ac69-f1b9-49c3-b1f0-77f24ac8ebc0')}
          label={t('Next.Button')}
          type={'primary'}
          action={onNextHandler}
          disabled={!selectedId}
        />
      </View>
    </View>
  );
}

export default CreateBeneficiary2;
