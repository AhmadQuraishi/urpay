import moment from 'moment';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import {
  getUserAddress,
  getUserDateOfBirth,
  getUserFirstNameAndLastNameBasedOnLang,
  getUserIsPoliticallyRelated,
  getUserJobCategory,
  getUserMobile,
} from 'src/redux/redux.selectors';
import { Util } from 'src/util';
import type { LabelTranslationType } from 'src/v2/components/atoms/text';
import type { ICellViewProps } from 'src/v2/components/molecules/cellView';

import usePersonalDataDownload from '../../../../hooks/usePersonalDataDownload';

interface ProfileAddress {
  buildingNumber?: string;
  streetName?: string;
  district?: string;
  city?: string;
  region?: string;
  country?: string;
  postalCode?: string;
}

const useController = () => {
  const fullName: string | undefined = useSelector(
    getUserFirstNameAndLastNameBasedOnLang
  );
  const dateOfBirth: string | undefined = useSelector(getUserDateOfBirth);
  const mobile: string | undefined = useSelector(getUserMobile);
  const address: ProfileAddress | null | undefined =
    useSelector(getUserAddress);
  const jobCategory: string | number | undefined =
    useSelector(getUserJobCategory);
  const isPoliticallyRelated: boolean | undefined = useSelector(
    getUserIsPoliticallyRelated
  );
  const { i18n } = useTranslation();

  const profession = useMemo(() => {
    const options: unknown = Util.RemoteConfig.getJobCategory();
    if (!Array.isArray(options) || jobCategory == null) {
      return undefined;
    }
    return options.find(
      (option): option is { value: string | number; label: string } =>
        typeof option === 'object' &&
        option !== null &&
        'value' in option &&
        'label' in option &&
        String(option.value) === String(jobCategory) &&
        typeof option.label === 'string'
    )?.label;
  }, [jobCategory, i18n.language]);

  const personalInformation = useMemo<ICellViewProps[]>(() => {
    const unavailable = { key: 'General.NotAvailable' };
    const birthDate = dateOfBirth
      ? moment(dateOfBirth, moment.ISO_8601, true)
      : undefined;
    const nationalAddress = [
      address?.buildingNumber,
      address?.streetName,
      address?.district,
      address?.city,
      address?.region,
      address?.country,
      address?.postalCode,
    ]
      .filter((part) => typeof part === 'string' && part.trim().length > 0)
      .join(', ');

    return [
      {
        id: 'fullName',
        title: { key: 'neopProfile.DataInfo.Label1' },
        subtitle: fullName?.trim() || unavailable,
      },
      {
        id: 'dateOfBirth',
        title: { key: 'neopProfile.DataInfo.Label2' },
        subtitle: birthDate?.isValid()
          ? birthDate.locale('en').format('DD.MM.YYYY')
          : unavailable,
      },
      {
        id: 'mobile',
        title: { key: 'neopProfile.DataInfo.Label3' },
        subtitle: mobile?.trim() || unavailable,
      },
      {
        id: 'nationalAddress',
        title: { key: 'neopProfile.DataInfo.Label4' },
        subtitle: nationalAddress || unavailable,
      },
    ];
  }, [fullName, dateOfBirth, mobile, address]);

  const financialInformation = useMemo<ICellViewProps[]>(() => {
    const politicalStatus: LabelTranslationType =
      typeof isPoliticallyRelated === 'boolean'
        ? { key: isPoliticallyRelated ? 'general.yes' : 'general.no' }
        : { key: 'neopProfile.DataInfo.NotAvailable' };

    return [
      {
        id: 'profession',
        title: { key: 'neopProfile.DataInfo.Label5' },
        subtitle: profession?.trim() || {
          key: 'neopProfile.DataInfo.NotAvailable',
        },
      },
      {
        id: 'politicallyRelated',
        title: { key: 'neopProfile.DataInfo.Hint2' },
        subtitle: politicalStatus,
      },
    ];
  }, [profession, isPoliticallyRelated]);

  const download = usePersonalDataDownload(
    personalInformation,
    financialInformation
  );

  return { personalInformation, financialInformation, ...download };
};

export default useController;
