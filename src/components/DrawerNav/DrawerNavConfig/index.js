export const drawerFunction = (navigation) => {
    return ([
        {
            iconName: 'Home',
            label: "Home",
            setFunction: () => navigation.navigate('Dashboard'),
            
        },
        {
            iconName: 'SendMoney',
            label: "Send Money",
            setFunction: () => navigation.navigate(''),
            
        },
        {
            iconName: 'Request',
            label: "Request Money",
            setFunction: () => navigation.navigate(''),
            
        },
        {
            iconName: 'BillPayment',
            label: "Bill Payment",
            setFunction: () => navigation.navigate(''),
            
        },
        {
            iconName: 'GovPayment',
            label: "Goverment Payment",
            setFunction: () => navigation.navigate(''),
            
        },
        {
            iconName: 'Cards',
            label: "Cards",
            setFunction: () => navigation.navigate(''),
            
        },
        {
            iconName: 'Accounts',
            label: "Accounts",
            setFunction: () => navigation.navigate(''),
            
        },
        {
            iconName: 'signout',
            label: "Cash Withdrawal",
            setFunction: () => navigation.navigate(''),
            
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
            iconName: 'Location',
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
            iconName: 'signout',
            label: "Logout",
            setFunction: () => navigation.navigate(''),
            
        }
    ])
}
