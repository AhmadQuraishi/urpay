export const drawerFunction = (navigation) => {
    return ([
        {
            iconName: 'Home',
            label: "Home",
            setFunction: () => navigation.navigate('Dashboard'),
            name:'Dashboard'
            
        },
        {
            iconName: 'SendMoney',
            label: "Send Money",
            setFunction: () => navigation.navigate(''),
            name:'SendMoney'
            
        },
        {
            iconName: 'RequestMoney',
            label: "Request Money",
            setFunction: () => navigation.navigate(''),
            name:'RequestMoney'
            
        },
        {
            iconName: 'BillPayment',
            label: "Bill Payment",
            setFunction: () => navigation.navigate(''),
            name:'BillPayment'
            
        },
        {
            iconName: 'GovPayment',
            label: "Goverment Payment",
            setFunction: () => navigation.navigate(''),
            name:'GovPayment'
            
        },
        {
            iconName: 'Cards',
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
            iconName: 'Profile',
            label: "Profile",
            setFunction: () => navigation.navigate('Dashboard'),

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
            setFunction: () => navigation.navigate(''),
            
        }
    ])
}
