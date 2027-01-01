import { useTheme } from "src/Theme/useTheme";

type MemberStatus =
  | 'ACTIVE'
  | 'INACTIVE'
  | 'BLOCKED'
  | 'FROZEN'
  | 'EXPIRED'
  | 'LINKED_ANOTHER_HEAD'
  | 'NOT_APPLICABLE_AGE_LIMIT'
  | 'NOT_APPLICABLE_ID_EXPIRED';



  type StatusConfig = {
    label: string;
    color: {
      background: string;
      textColor: string;
    };
    description: string;
  };
  
  export const useFamilyMemberStatusConfig = (
    status?: string,
    freezed?: boolean,
    isProspect?: boolean
  ): StatusConfig => {
    const { AppStylesV2 } = useTheme();
  
    const statusColor = {
      '1': {
        background: AppStylesV2.background_positive,
        textColor: AppStylesV2.content_positive,
      },
      '2': {
        background: AppStylesV2.background_warning,
        textColor: AppStylesV2.content_warning,
      },
      '3': {
        background: AppStylesV2.background_negative,
        textColor: AppStylesV2.content_negative,
      },
    };
  
    if (freezed) {
      return {
        label: 'family.frozen',
        color: statusColor['2'],
        description: '',
      };
    }
  
    switch (status) {
      case 'ACTIVE':
        // a prospect's ACTIVE status means verified but pending consumer creation, not truly active
        return isProspect
          ? {
              label: 'Pending.Status',
              color: statusColor['2'],
              description: 'FWProspect.Pending.Description',
            }
          : {
              label: 'Active.Status',
              color: statusColor['1'],
              description: '',
            };
  
      case 'INACTIVE':
      case 'BLOCKED':
        return {
          label: 'family.inactiveKYC',
          color: statusColor['3'],
          description: '',
        };
  
      case 'EXPIRED':
        return {
          label: 'ExpiredRequest.Status',
          color: statusColor['3'],
          description: 'FWProspect.ExpiredRequest.Description',
        };
  
      case 'LINKED_ANOTHER_HEAD':
        return {
          label: 'AlreadyLinked.Status',
          color: statusColor['3'],
          description: 'FWProspect.Linked.Description',
        };
  
      case 'NOT_APPLICABLE_AGE_LIMIT':
        return {
          label: 'NotEligible.Status',
          color: statusColor['3'],
          description: 'FWProspect.NotEligible.Description',
        };
  
      case 'NOT_APPLICABLE_ID_EXPIRED':
        return {
          label: 'IdExpired.Status',
          color: statusColor['3'],
          description: 'FWProspect.IdExpired.Description',
        };
  
      default:
        return {
          label: 'family.unknown',
          color: statusColor['3'],
          description: '',
        };
    }
  };
  