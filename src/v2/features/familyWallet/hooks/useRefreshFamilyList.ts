import {useCallback} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {SetFamilyDetails} from 'urpay/redux/redux.actions';
import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import {fetchFamilyProfile} from '../api';
import {useFamilyMember} from '../routes/context/familyMemberContext';
import {SELECTED_ACCOUNT} from '../routes/context/familyConstants';
import {FamilyMember} from '../types/familyMember';

const useRefreshFamilyList = () => {
  const reduxDispatch = useDispatch();
  const userConsumerId = useSelector(getUserConsumerId);
  const {
    data: {selectedAccount},
    dispatch: contextDispatch,
  } = useFamilyMember();

  const refreshFamilyList = useCallback(
    async (updateSelectedAccount = true): Promise<FamilyMember[] | null> => {
      try {
        const response = await fetchFamilyProfile();

        if ((response as any).withError || !response.familyMembers) {
          return null;
        }

        const members = response.familyMembers.filter(
          (m: any) => m.consumerId !== userConsumerId,
        ) as FamilyMember[];

        // Update Redux so the dashboard selector picks up the fresh data
        reduxDispatch(
          SetFamilyDetails({
            familyMembers: members,
            haveFamily: true,
          } as any),
        );

        // Update the context selectedAccount so the current detail screen is in sync
        if (updateSelectedAccount && selectedAccount) {
          const updatedMember = members.find(
            (m) => m.consumerId === selectedAccount.consumerId,
          );
          if (updatedMember) {
            contextDispatch({
              type: SELECTED_ACCOUNT,
              payload: {account: updatedMember},
            });
          }
        }

        return members;
      } catch (e) {
        console.error('refreshFamilyList error:', e);
        return null;
      }
    },
    [reduxDispatch, userConsumerId, selectedAccount, contextDispatch],
  );

  return {refreshFamilyList};
};

export default useRefreshFamilyList;
