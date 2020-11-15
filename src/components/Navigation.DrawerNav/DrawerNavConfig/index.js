import {LOGIN_STATUS, SetLoginStatus} from "../../../redux/redux.actions/setLoginStatus";

export const drawerFunction = (navigation) => {
    return ([
        {
            iconName: 'Home',
            label: "Home",
            setFunction: () => navigation.navigate('Dashboard'),
            name:'Dashboard'

        },
        {
            iconName: 'SendMoney2',
            label: "Send Money",
            setFunction: () => navigation.navigate(''),
            name:'SendMoney'

        },
        {
            iconName: 'RequestMoney2',
            label: "Request Money",
            setFunction: () => navigation.navigate(''),
            name:'RequestMoney'

        },
        {
            iconName: 'BillPayment2',
            label: "Bill Payment",
            setFunction: () => navigation.navigate(''),
            name:'BillPayment'

        },
        {
            iconName: 'GovPayment2',
            label: "Goverment Payment",
            setFunction: () => navigation.navigate(''),
            name:'GovPayment'

        },
        {
            iconName: 'Cards2',
            label: "Cards",
            setFunction: () => navigation.navigate(''),
            name:'Cards'

        },
        {
            iconName: 'Accounts',
            label: "Accounts",
            setFunction: () => navigation.navigate(''),
            name:'Accounts'

        },
        {
            iconName: 'CardsWithdraw',
            label: "Cash Withdrawal",
            setFunction: () => navigation.navigate(''),
            name:'CardsWithdraw'

        },
    ])
}

export const botttomDrawerFunction = (navigation) => {
    return ([
        {
            iconName: 'Profile2',
            label: "Profile",
            setFunction: () => navigation.navigate('Profile'),

        },
        {
            iconName: 'Locator',
            label: "Locator",
            setFunction: () => navigation.navigate(''),

        },
        {
            iconName: 'Language',
            label: "Language",
            setFunction: () => navigation.navigate(''),
            leftText:'Language'
        },
        {
            iconName: 'Help',
            label: "Help and Support",
            setFunction: () => navigation.navigate(''),

        },
        {
            iconName: 'Logout',
            label: "Logout",
            setFunction: (dispatch)=>{
                dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
            },

        }
    ])
}
