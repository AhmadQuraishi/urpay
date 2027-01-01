//@flow

import {useEffect, useState} from 'react';
import Env from '../../env';
import type {FamilyMission} from '../api/family.types';
import {getDocumentData} from '../database/firestore/util';
import {
  FIREBASE_FAMILY_MISSION_COLLECTION,
  FIREBASE_FAMILY_MISSION_DOC_ID,
} from '../database/firestore/constants';
import {getFamilyMission} from 'src/database/firestore/managers/Configuration';

export type FamilyMissionTheme = {
  url: string;
  id: string;
};

export type FamilyMissionType = {
  key: FamilyMission['missionType'];
  label: string;
  color: string;
  altIcon: string;
  icon: string;
  enabled: boolean;
  themes: FamilyMissionTheme[];
};

type ReturnType = {
  familyMissionTypes: FamilyMissionType[];
  missionTypesLoading: boolean;
};

export const useFamilyMissionTypes = (): ReturnType => {
  const [data, setData] = useState<FamilyMissionType[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const result = await getFamilyMission();
        if (result) {
          setData(result?.missions);
        } else {
          setData([]);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return {familyMissionTypes: data, missionTypesLoading: loading};
};
