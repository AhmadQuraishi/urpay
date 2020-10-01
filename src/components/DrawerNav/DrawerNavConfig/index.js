export const drawerFunction = (state, setState, navigation, user) => {
    return ([
        {
            iconName: 'dashboard2',
            label: "Dashboard",
            setFunction: () => navigation.navigate('Dashboard'),
            rightArrow: false,
        },
        {
            label: 'Beneficiary',
            iconName: 'reports',
            setFunction: () => setState('Beneficiary'),
            state: state.Beneficiary,
            rightArrow: true,
            sub: [
                {
                    sublabel: 'Beneficiary List',
                    subNav: 'Beneficiary',
                }
                , {
                    sublabel: 'Add Beneficiary',
                    subNav: 'addBeneficiary',
                }]

        },
        {
            iconName: 'notification',
            label: "Transactions",
            setFunction: () => navigation.navigate('Transactions'),
            rightArrow: false,
        },
    ])
}
