import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import Tags from 'src/components/TagsV2';
import Text from 'src/components/TextV2/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {dateFormatter, displayCategory} from '../../utils';
import {style} from './styles';
import {PageSpace} from 'urpay/components';
import {Avatar} from 'src/components/Avatar';
import {TICKET_STATUS} from '../../constants';
import Card from 'src/components/CardV2';
import {TicketStatus} from '../TicketStatus';

export const Ticket = ({item, onClick}) => {
  const {
    Ticket: ticketId,
    Status: status,
    CreationDate: date,
    ServiceCategory: serviceCategory,
  } = item;

  const {AppStylesV2} = useTheme();
  const _styles = useStyle(style);
  const {t} = useTranslation();

  const dateText =
    status === TICKET_STATUS.Created || status === TICKET_STATUS.Processing
      ? t('Help.MyTickets.Label')
      : t('Help.MyTickets.Label2');

  return (
    <Card style={_styles.cardContainer} onPress={onClick}>
      <View style={_styles.ticketContainer}>
        <Avatar
          size={42}
          bgColor={AppStylesV2.background_action}
          name="supportTicket"
          type="icon"
        />
        <View style={_styles.ticketDetails}>
          <View style={{flexDirection: 'row'}}>
            <Text
              size="14"
              weight="regular"
              color={AppStylesV2.content_heading}>
              {t('Help.TicketDetails.Label3') + ' - '}
            </Text>
            <Text
              size="14"
              weight="regular"
              color={AppStylesV2.content_heading}>
              {ticketId}
            </Text>
          </View>

          <PageSpace size={5} />

          <View style={{width: '70%'}}>
            <Text
              size="12"
              numberOfLines={2}
              weight="regular"
              color={AppStylesV2.content_paragraph}>
              {displayCategory(serviceCategory)}
            </Text>
          </View>

          <PageSpace size={5} />

          <Text
            size="12"
            weight="regular"
            color={AppStylesV2.content_paragraph}>
            {dateText + ' ' + dateFormatter(date)}
          </Text>
        </View>
        <View style={_styles.status}>
          <TicketStatus status={status} />
        </View>
      </View>
    </Card>
  );
};
