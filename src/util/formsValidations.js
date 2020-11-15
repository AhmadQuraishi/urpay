// @flow
import * as Yup from 'yup';


class FormsValidations {

    login = Yup.object().shape({
        mobile: Yup.string().required('Please enter'),
        id: Yup.string().required('Please enter')
    });

    registration = Yup.object().shape({
        id: Yup.string().required('Please enter'),
        mobile: Yup.string().required('Please enter')
    });

    KYC = Yup.object().shape({
        email: Yup.string().email('Please enter a valid email').required('Please enter'),
        additionalIncomeSource: Yup.string().required('Please enter'),
        basicIncomeSource: Yup.string().required('Please enter'),
        employer: Yup.string().required('Please enter'),
        incomeRange: Yup.string().required('Please enter'),
        jobCategory: Yup.string().required('Please enter'),
        jobTitle: Yup.string().required('Please enter'),
    });

}

module.exports = new FormsValidations();
