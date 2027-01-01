import React from 'react';
import useController from './controller';
import {FLOW_STEPS} from './constants';
import LoadingView from './components/loadingView';
import SuccessView from './components/successView';
import ErrorView from './components/errorView';

/**
 * Renews an expired ID for either the signed-in user or, when `kidDetails` is
 * passed as a route param, one of their family members. The renewal request is
 * fired from the loading view and resolves into the success or error state.
 */
const UpdateBirthDate: React.FC = () => {
  const {activeStep, error, successMessage, handleSubmit, handleSuccess} =
    useController();

  switch (activeStep) {
    case FLOW_STEPS.SUCCESS:
      return <SuccessView message={successMessage} onMount={handleSuccess} />;
    case FLOW_STEPS.ERROR:
      return <ErrorView error={error} />;
    default:
      return <LoadingView onMount={handleSubmit} />;
  }
};

export default React.memo(UpdateBirthDate);
