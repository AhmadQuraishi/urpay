
import { useRef, useState, useCallback, useMemo } from 'react';
import API from 'src/api';
import { TICKET_STATUS_CATEGORIES } from 'src/features/helpCenter&Support/constants';
import { useNavigation } from '@react-navigation/native';
import { HELP_CENTER_ROUTES } from '../../routes/constants';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { ListViewRequest, ListViewResponse } from 'src/v2/components/organisms/screenListView';

const LIMIT = 20;

export const useController = () => {
    const navigation = useNavigation<any>();

    // Need to keep track of totalCount to know when to stop pagination
    const totalCountRef = useRef(0);
    const [ticketType, setTicketType] = useState(TICKET_STATUS_CATEGORIES.OPENED);

    const fetchTickets = async (request: ListViewRequest): Promise<ListViewResponse<any>> => {
        // request.pagination passed from previous response. 
        const offsetValue = request.pagination?.offset || 0;
        const currentLoaded = request.pagination?.loaded || 0;

        // ScreenWithListView passes the selected chip's payload as 'filter'
        // If filter is undefined (initial load before state set?), default to OPENED.
        // But ScreenWithListView sets initial state to chipsList[0].payload.
        const statusFilter = request.filter || TICKET_STATUS_CATEGORIES.OPENED;
        try {
            const response = await API.API_Calls.HelpCenterAndSupport.getTicketList({
                statusCategory: statusFilter,
                offset: offsetValue,
                limit: LIMIT,
            });

            if (response.withError) {
                throw new Error(response.errorCode);
            }

            const records = response.body?.caseRecords || [];
            totalCountRef.current = response.body?.totalCount ?? 0;

            const newLoaded = currentLoaded + records.length;

            // Determine next pagination state
            let nextPagination: { offset: number; loaded: number } | null = null;
            if (newLoaded < totalCountRef.current) {
                nextPagination = {
                    offset: offsetValue + LIMIT,
                    loaded: newLoaded
                };
            }

            return {
                data: records,
                pagination: nextPagination
            };

        } catch (error) {
            throw error;
        }
    };

    const handleCreateTicket = () => {
        navigation.navigate(PrivateRoutes.HELP_CENTER, {
            screen: HELP_CENTER_ROUTES.CATEGORY_SELECTION,
        });
    };

    const chipList = useMemo(() => [
        {
            label: {key: 'Active.Tab'},
            // ScreenWithListView expects payload for the filter value
            payload: TICKET_STATUS_CATEGORIES.OPENED,
            value: TICKET_STATUS_CATEGORIES.OPENED
        },
        {
            label: {key: 'Past.Tab'},
            payload: TICKET_STATUS_CATEGORIES.COMPLETED,
            value: TICKET_STATUS_CATEGORIES.COMPLETED
        }
    ], []);

    const filterProps = useMemo(() => ({
        chipsList: chipList,
        variant: 'segment' as const,
        isFullWidth: true,
        onPress: setTicketType,
    }), [chipList]);

    const handleOnPress = useCallback((item) => {
        navigation.navigate(PrivateRoutes.HELP_CENTER, {
            screen: HELP_CENTER_ROUTES.ticketDetails,
            params: {
                ticketId: item.Ticket,
                status: item.status,
            }
        });
    }, [navigation])


    return {
        fetchTickets,
        handleCreateTicket,
        filterProps,
        handleOnPress,
        ticketType
    };
};

export default useController;
