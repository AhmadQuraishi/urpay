//@flow

import type {
  EmkanApplicationStep,
  EmkanContext,
  EmployerInformationDatasetType,
  EmployerInformationType,
  IncomeInformationType,
  MonthlyExpensesDatasetType,
  MonthlyExpensesType,
  PersonalInformationDatasetType,
  PersonalInformationType,
  RequiredFilesType,
} from '../types';

import moment from 'moment';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import type {GetDeclaration} from '../api/query/getDeclaration/quryType';
import Const from '../constant';
import {useDeclaration} from './useDeclaration';
import {useLookups} from './useLookups';
import type {EmkanEligibilityStatus} from '../api/query/getEmkanEligibility/quryType';
import type {GetDocumentsResType} from '../../../api/emkan.types';
import some from 'lodash/every';
import omit from 'lodash/omit';
import isEmpty from 'lodash/isEmpty';
import {adjustStepsForSGV} from '../utils';

type Props = {
  declaration: GetDeclaration,
  applicationId?: string,
};

const defaultDeclarationState = {
  employment: {},
  expenses: {},
  familySize: null,
  housingType: null,
  isRealBeneficiary: false,
  martialStatus: null,
  nid: null,
  occupationId: null,
  politicalExposed: false,
  purposeOfFinance: null,
  workingStatus: null,
};

export const useEmkanState = ({
  declaration,
  applicationId,
}: Props): EmkanContext => {
  const [activeStep, setActiveStep] = useState(0);
  const {lookupLoading, getLookups} = useLookups();
  const {t} = useTranslation();
  const {setDeclaration, declarationLoading} = useDeclaration();

  const emkanDeclaration = declaration || {};

  const [termsChecked, setTermsChecked] = useState(false);
  const [simahChecked, setSimahChecked] = useState(false);

  const [otpToken, setOtpToken] = useState('');
  const [requestId, setRequestId] = useState('');
  const [files, setFiles] = useState<null | GetDocumentsResType>(null);

  const [userDeclaration, setUserDeclaration] = useState<Record<string, any>>({
    ...defaultDeclarationState,
    familySize: emkanDeclaration?.familySize || null,
    housingType: emkanDeclaration?.housingType || null,
    isRealBeneficiary: emkanDeclaration?.isRealBeneficiary || 0,
    martialStatus: emkanDeclaration?.martialStatus || null,
    nid: declaration?.nid || null,
    occupationId: emkanDeclaration?.occupationId || null,
    politicalExposed: emkanDeclaration?.politicalExposed || 0,
    purposeOfFinance: emkanDeclaration?.purposeOfFinance || null,
    workingStatus: emkanDeclaration?.workingStatus || null,
    employment: {
      ...emkanDeclaration?.employment,
      customerWage:
        emkanDeclaration?.employment?.customerWage ||
        emkanDeclaration?.employment?.wage,
    },
    expenses: {
      foodBeverage:
        emkanDeclaration?.expenses?.foodBeverage > 0
          ? emkanDeclaration.expenses?.foodBeverage
          : 400,
      housing:
        emkanDeclaration?.expenses?.housing > 0
          ? emkanDeclaration.expenses?.housing
          : 0,
      utilities:
        emkanDeclaration?.expenses?.utilities > 0
          ? emkanDeclaration.expenses?.utilities
          : 200,
      healthInsurance:
        emkanDeclaration?.expenses?.healthInsurance > 0
          ? emkanDeclaration.expenses?.healthInsurance
          : 100,
      transportation:
        emkanDeclaration?.expenses?.transportation > 0
          ? emkanDeclaration.expenses?.transportation
          : 200,
      communication:
        emkanDeclaration?.expenses?.communication > 0
          ? emkanDeclaration.expenses?.communication
          : 100,
      education:
        emkanDeclaration?.expenses?.education > 0
          ? emkanDeclaration.expenses?.education
          : 0,
      homeServant:
        emkanDeclaration?.expenses?.homeServant > 0
          ? emkanDeclaration.expenses?.homeServant
          : 0,
      expatFees:
        emkanDeclaration?.expenses?.expatFees > 0
          ? emkanDeclaration.expenses?.expatFees
          : 0,
      otherFutureExpense:
        emkanDeclaration?.expenses?.otherFutureExpense > 0
          ? emkanDeclaration.expenses?.otherFutureExpense
          : 0,
      numberDependentsWithEducationalFees:
        emkanDeclaration?.expenses?.numberDependentsWithEducationalFees > 0
          ? emkanDeclaration.expenses?.numberDependentsWithEducationalFees
          : 0,
      hasOtherLoans: emkanDeclaration?.expenses?.hasOtherLoans ?? false,
      totalObligations:
        emkanDeclaration?.expenses?.totalObligations > 0
          ? emkanDeclaration.expenses?.totalObligations
          : 0,
    },
  });

  const isSGV = useMemo(
    () => emkanDeclaration?.employment?.sectorId === 'SGV',
    [emkanDeclaration?.employment?.sectorId],
  );

  const [personalInfoDataset, setPersonalInfoDataset] =
    useState<PersonalInformationDatasetType>({
      purposeOfLoan: [],
      martialStatus: [],
      numberOfFamilyMembers: [],
      typeCurrentHousing: [],
      occupation: [],
      workingStatus: [],
    });

  const [employerInfoDataset, setEmployerInfoDataset] =
    useState<EmployerInformationDatasetType>({
      department: [],
      militaryDepartment: [],
    });

  const [monthlyExpensesDataset, setMonthlyExpensesDataset] =
    useState<MonthlyExpensesDatasetType>({
      familyMembersWithEducationalFees: [],
    });

  const [employerInfo, setEmployerInfo] = useState<EmployerInformationType>({
    department: emkanDeclaration?.employment?.departmentID || '',
    dateOfHire: emkanDeclaration?.employment?.dateOfJoining
      ? moment(emkanDeclaration?.employment.dateOfJoining, 'YYYY-MM-DD')
          .locale('en')
          .format('DD.MM.YYYY')
      : '',
    isMilitary: !!emkanDeclaration?.employment?.militaryRank, //optional
    militaryDepartment: emkanDeclaration?.employment?.militaryRank || '', //optional
  });

  const [personalInfo, setPersonalInfo] = useState<PersonalInformationType>({
    purposeOfLoan: emkanDeclaration?.purposeOfFinance || '',
    martialStatus: emkanDeclaration?.martialStatus || '',
    numberOfFamilyMembers: emkanDeclaration?.familySize || '',
    typeCurrentHousing: emkanDeclaration?.housingType || '',
    occupation:
      emkanDeclaration?.occupationId === '0'
        ? ''
        : emkanDeclaration?.occupationId || '',
    workingStatus: emkanDeclaration?.workingStatus || '',
    isPolitician: emkanDeclaration?.politicalExposed === 1 ? true : false, //optional
    isTrueBeneficiary: emkanDeclaration?.isRealBeneficiary === 1 ? true : false, //optional
  });

  const [incomeInfo, setIncomeInfo] = useState<IncomeInformationType>({
    basicSalary:
      emkanDeclaration?.employment?.customerWage?.basic?.toString() || '',
    housingAllowance:
      emkanDeclaration?.employment?.customerWage?.housing?.toString() || '',
    monthlyExpenses:
      emkanDeclaration?.employment?.customerWage?.otherAllowance?.toString() ||
      '', //optional
    extraIncome:
      emkanDeclaration?.employment?.customerWage?.extraIncome?.toString() || '', //optional
  });

  const [monthlyExpenses, setMonthlyExpenses] = useState<MonthlyExpensesType>({
    foodAndBeverage:
      emkanDeclaration?.expenses?.foodBeverage?.toString() || '400',
    housingExpenses: emkanDeclaration?.expenses?.housing?.toString() || '',
    otherUtilitiesFees:
      emkanDeclaration?.expenses?.utilities?.toString() || '200',
    healthCareAndInsurance:
      emkanDeclaration?.expenses?.healthInsurance?.toString() || '100',
    transportationExpenses:
      emkanDeclaration?.expenses?.transportation?.toString() || '200',
    communicationExpenses:
      emkanDeclaration?.expenses?.communication?.toString() || '100',
    educationExpenses: emkanDeclaration?.expenses?.education?.toString() || '',
    workerWages: emkanDeclaration?.expenses?.homeServant?.toString() || '',
    feesOnExpats: emkanDeclaration?.expenses?.expatFees?.toString() || '',
    monthlyAdditionalFees:
      emkanDeclaration?.expenses?.otherFutureExpense?.toString() || '',
    familyMembersWithEducationalFees:
      emkanDeclaration?.expenses?.numberDependentsWithEducationalFees?.toString() ||
      '',
    loanWithOtherBank: emkanDeclaration?.expenses?.hasOtherLoans || false,
    bankLoan: emkanDeclaration?.expenses?.totalObligations?.toString() || '',
  });

  const [requiredFiles, setRequiredFiles] = useState<RequiredFilesType>({
    idCopy: null,
    salaryCertificate: null,
  });

  useEffect(() => {
    (async () => {
      const response = await getLookups();
      if (response) {
        setPersonalInfoDataset({
          purposeOfLoan: response.purposeOfFinance,
          martialStatus: response.martialStatus,
          numberOfFamilyMembers: response.familySize,
          typeCurrentHousing: response.housingType,
          occupation: response.occupationId,
          workingStatus: response.workingStatus,
        });
        setEmployerInfoDataset({
          department: response.departmentID,
          militaryDepartment: response.militaryRank,
        });
        setMonthlyExpensesDataset({
          familyMembersWithEducationalFees:
            response.numberDependentsWithEducationalFees,
        });
      }
    })();
  }, []);

  const saveDeclaration = useCallback(async () => {
    let data = {...userDeclaration};

    /* PERSONAL INFORMATION FILL OUT */
    data.purposeOfFinance = personalInfo.purposeOfLoan;
    data.familySize = personalInfo.numberOfFamilyMembers;
    data.housingType = personalInfo.typeCurrentHousing;
    data.workingStatus = personalInfo.workingStatus;
    data.martialStatus = personalInfo.martialStatus;
    data.occupationId = Number(personalInfo.occupation);
    data.politicalExposed = personalInfo.isPolitician ? 1 : 0;
    data.isRealBeneficiary = personalInfo.isTrueBeneficiary ? 1 : 0;

    /* EMPLOYER INFORMATION FILL OUT */
    data.employment.departmentID = employerInfo.department;
    data.employment.dateOfJoining = employerInfo.dateOfHire
      ? moment(employerInfo.dateOfHire, 'DD.MM.YYYY')
          .locale('en')
          .format('YYYY-MM-DD')
      : '';
    data.employment.militaryRank = employerInfo.militaryDepartment;

    /* MONTHLY INCOME INFORMATION FILL OUT */
    data.employment.customerWage.basic = Number(incomeInfo.basicSalary);
    data.employment.customerWage.housing = Number(incomeInfo.housingAllowance);
    data.employment.customerWage.otherAllowance = Number(
      incomeInfo.monthlyExpenses,
    );
    data.employment.customerWage.extraIncome = Number(incomeInfo.extraIncome);

    /* MONTHLY EXPENSES INFORMATION FILL OUT */
    data.expenses.foodBeverage = Number(monthlyExpenses.foodAndBeverage);
    data.expenses.housing = Number(monthlyExpenses.housingExpenses);
    data.expenses.utilities = Number(monthlyExpenses.otherUtilitiesFees);
    data.expenses.healthInsurance = Number(
      monthlyExpenses.healthCareAndInsurance,
    );
    data.expenses.transportation = Number(
      monthlyExpenses.transportationExpenses,
    );
    data.expenses.communication = Number(monthlyExpenses.communicationExpenses);
    data.expenses.education = Number(monthlyExpenses.educationExpenses);
    data.expenses.homeServant = Number(monthlyExpenses.workerWages);
    data.expenses.expatFees = Number(monthlyExpenses.feesOnExpats);
    data.expenses.numberDependentsWithEducationalFees = Number(
      monthlyExpenses.familyMembersWithEducationalFees,
    );
    data.expenses.hasOtherLoans = monthlyExpenses.loanWithOtherBank;
    data.expenses.totalObligations = Number(monthlyExpenses.bankLoan);
    data.expenses.otherFutureExpense = Number(
      monthlyExpenses.monthlyAdditionalFees,
    );

    const result = await setDeclaration(data);
    if (result) {
      setUserDeclaration(data);
    }
    return result;
  }, [
    userDeclaration,
    personalInfo,
    employerInfo,
    incomeInfo,
    monthlyExpenses,
  ]);

  const reviewData: EmkanContext['reviewData'] = useMemo(
    () =>
      [
        Object.keys(personalInfoDataset).map((type, index) => {
          const label = t(`Emkan.PersInfo.Label${index + 1}`);
          const findValueLabel = personalInfoDataset[type].find(
            (val) => val.value === personalInfo[type],
          )?.label;

          const value = findValueLabel;
          return {label, value, rowLength: 50};
        }),
        isSGV
          ? null
          : [
              {
                label: t('Emkan.EmoInfo.Label2'),
                value: employerInfoDataset.department.find(
                  (val) => val.value === employerInfo.department,
                )?.label,
              },
              {
                label: t('Emkan.EmoInfo.Label3'),
                value: employerInfo.dateOfHire,
              },
              employerInfo.isMilitary
                ? {
                    label: t('Emkan.EmoInfo.Label4'),
                    value: employerInfoDataset.militaryDepartment.find(
                      (val) => val.value === employerInfo.militaryDepartment,
                    )?.label,
                  }
                : null,
            ].filter(Boolean),
        Object.keys(incomeInfo)
          .map((type, index) => {
            const label = t(`Emkan.IncomeInfo.Label${index + 1}`);
            const value = incomeInfo[type];
            if (['monthlyExpenses', 'extraIncome'].includes(type) && !value) {
              return null;
            }
            return {label, value, rowLength: 50, type: 'amount'};
          })
          .filter(Boolean),

        [
          ...Object.keys(monthlyExpenses)
            .filter(
              (item) => !Const.MONTHLY_EXPENSES_EXCLUDED_KEYS.includes(item),
            )
            .map((type, index) => {
              const label = t(`Emkan.MonExp.Label${index + 1}`);
              const value = monthlyExpenses[type]?.toString();
              return {label, value, rowLength: 50, type: 'amount'};
            }),
          monthlyExpenses.loanWithOtherBank
            ? {
                label: t('Emkan.MonExp.Label12'),
                value: monthlyExpenses.bankLoan,
                type: 'amount',
                rowLength: 50,
              }
            : null,
        ].filter(Boolean),
      ].filter(Boolean),
    [
      isSGV,
      personalInfo,
      personalInfoDataset,
      monthlyExpenses,
      incomeInfo,
      employerInfo,
      t,
    ],
  );

  const stepValidationStatus: Record<EmkanApplicationStep, boolean> =
    useMemo(() => {
      return {
        PERSONAL_INFORMATION: Object.values(
          omit(personalInfo, ['isPolitician', 'isTrueBeneficiary']),
        ).some((v) => !v),
        EMPLOYER_INFORMATION: Object.values(
          omit(
            employerInfo,
            [
              'isMilitary',
              employerInfo.isMilitary ? 'militaryDepartment' : undefined,
            ].filter(Boolean),
          ),
        ).some((v) => !v),
        INCOME_INFORMATION: Object.values(
          omit(incomeInfo, ['monthlyExpenses', 'extraIncome']),
        ).some((v) => Number.isNaN(Number(v)) || Number(v) < 1),
        MONTHLY_EXPENSES: Object.values(
          omit(
            monthlyExpenses,
            [
              'loanWithOtherBank',
              monthlyExpenses.loanWithOtherBank ? 'bankLoan' : undefined,
            ].filter(Boolean),
          ),
        ).some((v) => Number.isNaN(Number(v)) || Number(v) < 1),
        REVIEW_APPLICATION: !simahChecked || !termsChecked,
        OTP_VERIFICATION: false,
        REQUIRED_FILES:
          !files || !files.documents.every(({uploaded}) => uploaded),
        APPLICATION_SUCCESS: false,
      };
    }, [
      personalInfo,
      employerInfo,
      incomeInfo,
      monthlyExpenses,
      termsChecked,
      simahChecked,
      files,
    ]);

  const steps = useMemo(
    () => adjustStepsForSGV(isSGV, !!applicationId),
    [isSGV, !!applicationId],
  );

  const isButtonDisabled = useMemo(() => {
    if (activeStep === steps.PERSONAL_INFORMATION) {
      return stepValidationStatus.PERSONAL_INFORMATION;
    }
    if (activeStep === steps.EMPLOYER_INFORMATION) {
      return stepValidationStatus.EMPLOYER_INFORMATION;
    }
    if (activeStep === steps.INCOME_INFORMATION) {
      return stepValidationStatus.INCOME_INFORMATION;
    }
    if (activeStep === steps.MONTHLY_EXPENSES) {
      return stepValidationStatus.MONTHLY_EXPENSES;
    }
    if (activeStep === steps.REVIEW_APPLICATION) {
      return stepValidationStatus.REVIEW_APPLICATION;
    }
    if (activeStep === steps.OTP_VERIFICATION) {
      return stepValidationStatus.OTP_VERIFICATION;
    }
    if (activeStep === steps.REQUIRED_FILES) {
      return stepValidationStatus.REQUIRED_FILES;
    }
    if (activeStep === steps.APPLICATION_SUCCESS) {
      return stepValidationStatus.APPLICATION_SUCCESS;
    }
    return false;
  }, [activeStep, steps, stepValidationStatus]);

  return {
    steps,
    isButtonDisabled,
    termsChecked,
    simahChecked,
    declarationLoading,
    setSimahChecked,
    setTermsChecked,
    files,
    setFiles,
    userDeclaration,
    setUserDeclaration,
    requestId,
    setRequestId,
    otpToken,
    setOtpToken,
    saveDeclaration,
    isSGV,
    requiredFiles,
    setRequiredFiles,
    reviewData,
    monthlyExpensesDataset,
    setMonthlyExpensesDataset,
    monthlyExpenses,
    setMonthlyExpenses,
    incomeInfo,
    setIncomeInfo,
    employerInfoDataset,
    setEmployerInfoDataset,
    employerInfo,
    setEmployerInfo,
    personalInfoDataset,
    setPersonalInfoDataset,
    personalInfo,
    activeStep,
    setActiveStep,
    setPersonalInfo,
  };
};
