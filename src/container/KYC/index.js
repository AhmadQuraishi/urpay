// @flow
import * as React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {AppHeader} from '../../components/AppHeader';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';
import InputField from '../../components/inputFields/TextInputField';
import StandardButton from '../../components/Button';

const KYC = (props) => {
    const Form = React.useRef({
        email: '',
        employmentStatus: '',
        employerName: '',
        sourceOfIncome: '',
        incomeRange: '',
        profession: '',
    });
    const [submitting, setSubmitting] = React.useState(false);
    const [isFormValid, setIsFormValid] = React.useState({
        email: false,
        employmentStatus: false,
        employerName: false,
        sourceOfIncome: false,
        incomeRange: false,
        profession: false,
    });

    React.useEffect(() => {
        const {params} = props.route;
        console.log(params);
    }, []);

    const handleChange = React.useCallback(
        (type: string, value) => {
            switch (type) {
                case 'email':
                    Form.current.email = value;
                    break;
                case 'employmentStatus':
                    Form.current.employmentStatus = value;
                case 'employerName':
                    Form.current.employerName = value;
                case 'sourceOfIncome':
                    Form.current.sourceOfIncome = value;
                case 'incomeRange':
                    Form.current.incomeRange = value;
                case 'profession':
                    Form.current.profession = value;
            }
        },
        [Form],
    );

    //  const handleChange = (name,value) => {
    //         setForm({...Form,[name]:value})
    //  }

    const onSubmit = React.useCallback((val) => {
        setSubmitting(true);
        props.navigation.navigate('dashboard',{isUpdateTier:true});
        setTimeout(() => {
            console.log(val);
        }, 3000);
        setSubmitting(false);
    }, []);

    const validateFormField = React.useCallback(
        (name: string) => {
            if (Form.current[name] === '') {
                setIsFormValid({...isFormValid, [name]: false});
                return 'Mandatory field';
            } else {
                setIsFormValid({...isFormValid, [name]: true});
                return null;
            }
        },
        [Form, isFormValid],
    );

    return (
        <>
            <AppHeader
                headerText={'KYC'}
                rightIcon={[
                    {
                        icon: 'Cancel', type: 'text', action: () => {
                            props.navigation.navigate('dashboard')
                        }
                    },
                ]}
            />
            <ScrollView
                style={style.mainContainer}
                keyboardShouldPersistTaps="handled">
                <InputField
                    type={'text'}
                    keyboardType={'email-address'}
                    label={'Email (Optional)'}
                    placeholder={'abcd@domain.com'}
                    name={'email'}
                    disabled={submitting}
                    OnChange={handleChange}
                />
                {/*<DropDown*/}
                {/*    options={[*/}
                {/*        {id: 1, value: 'Goverment Sector'},*/}
                {/*        {id: 2, value: 'Home Maker'},*/}
                {/*        {id: 3, value: 'Military'},*/}
                {/*        {id: 4, value: 'Private Sector'},*/}
                {/*        {id: 5, value: 'Retired'},*/}
                {/*        {id: 6, value: 'Self Employed'},*/}
                {/*        {id: 7, value: 'Student'},*/}
                {/*        {id: 8, value: 'Unemployment'},*/}
                {/*        {id: 9, value: 'Employed'},*/}
                {/*    ]}*/}
                {/*    validationMetheod={validateFormField}*/}
                {/*    name={'employmentStatus'}*/}
                {/*    label={'Employment Status'}*/}
                {/*    OnChange={handleChange}*/}
                {/*    disabled={submitting}*/}
                {/*/>*/}
                <InputField
                    type={'text'}
                    keyboardType={'default'}
                    label={'Employer Name'}
                    name={'employerName'}
                    disabled={submitting}
                    onFocusOut={validateFormField}
                    OnChange={handleChange}
                />
                {/*<DropDown*/}
                {/*    options={[*/}
                {/*        {id: 1, value: 'Salary'},*/}
                {/*        {id: 2, value: 'Savings'},*/}
                {/*        {id: 3, value: 'Government payments'},*/}
                {/*        {id: 4, value: 'Inheritance'},*/}
                {/*        {id: 5, value: 'Other'},*/}
                {/*    ]}*/}
                {/*    name={'sourceOfIncome'}*/}
                {/*    label={'Source of Income'}*/}
                {/*    validationMetheod={validateFormField}*/}
                {/*    OnChange={handleChange}*/}
                {/*    disabled={submitting}*/}
                {/*/>*/}
                {/*<DropDown*/}
                {/*    options={[*/}
                {/*        {id: 1, value: 'SAR 2,000 and below'},*/}
                {/*        {id: 2, value: 'SAR 2,000 to 5,000'},*/}
                {/*        {id: 3, value: 'SAR 5,000 to 10,000'},*/}
                {/*        {id: 4, value: 'SAR 10,000 to 20,000'},*/}
                {/*        {id: 5, value: 'SAR 20,000 and above'},*/}
                {/*    ]}*/}
                {/*    name={'incomeRange'}*/}
                {/*    label={'Income Range'}*/}
                {/*    validationMetheod={validateFormField}*/}
                {/*    OnChange={handleChange}*/}
                {/*    disabled={submitting}*/}
                {/*/>*/}
                {/*<DropDown*/}
                {/*    options={[*/}
                {/*        {id: 1, value: 'Advisor'},*/}
                {/*        {id: 2, value: 'Announcer of the prayer'},*/}
                {/*        {id: 3, value: 'Announcer'},*/}
                {/*        {id: 4, value: 'Artist'},*/}
                {/*        {id: 5, value: 'Attorney at law'},*/}
                {/*        {id: 6, value: 'Accountant'},*/}
                {/*        {id: 7, value: 'Administration'},*/}
                {/*    ]}*/}
                {/*    name={'profession'}*/}
                {/*    label={'Profession'}*/}
                {/*    validationMetheod={validateFormField}*/}
                {/*    OnChange={handleChange}*/}
                {/*    disabled={submitting}*/}
                {/*/>*/}
                <StandardButton
                    label={'Submit'}
                    action={onSubmit}
                    loading={submitting}
                    shape={'round'}
                    color={'primary'}
                    style={{width: '100%', marginTop: 50}}
                    disabled={submitting}
                />
            </ScrollView>
        </>
    );
};
const style = StyleSheet.create({
    mainContainer: {
        padding: 30,
        flex: 1,
        backgroundColor: AppStyles.bg_color_1,
        flexDirection: 'column',
    },
    submitButt: {
        width: '100%',
        marginTop: 50,
    },
    haveAccountText: {
        marginTop: 20,
        textAlign: 'center',
        color: AppStyles.font_light,
        fontSize: Util.Functions.FontSize(10),
    },
    loginText: {
        color: AppStyles.font_colored,
        fontSize: Util.Functions.FontSize(11),
        fontWeight: '600',
    },
});

export default KYC;
