import React from 'react';
import {useTranslation} from 'react-i18next';
import Tags from 'src/components/TagsV2';
import {TICKET_STATUS} from '../../constants';
import {useTheme} from 'src/Theme/useTheme';

export const TicketStatus = ({status}) => {
  let textColor, bgColor, statusText;
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  switch (status) {
    case TICKET_STATUS.Created:
      textColor = AppStylesV2.secondary_yellow_300;
      bgColor = AppStylesV2.secondary_yellow_50;
      statusText = t('Created.Status');
      break;
    case TICKET_STATUS.Processing:
      textColor = AppStylesV2.secondary_green_300;
      bgColor = AppStylesV2.secondary_green_50;
      statusText = t('Processing.Status');
      break;
    case TICKET_STATUS.Cancelled:
      textColor = AppStylesV2.content_negative;
      bgColor = AppStylesV2.background_light_negative;
      statusText = t('Canceled.Status');
      break;
    case TICKET_STATUS.Resolved:
      textColor = AppStylesV2.neutrals_500;
      bgColor = AppStylesV2.neutrals_50;
      statusText = t('Resolved.Status');
  }

  return (
    <Tags
      text={statusText}
      textColor={textColor}
      bgColor={bgColor}
      textSize={12}
    />
  );
};
