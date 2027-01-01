import {AnalyticsAdapter} from './adapters/AnalyticsAdapter';
import {FirebaseAnalyticsProvider} from './providers/FirebaseAnalyticsProvider';
import {BranchAnalyticsProvider} from './providers/BranchAnalyticsProvider';
import {DynatraceAnalyticsProvider} from './providers/DynatraceAnalyticsProvider';

const firebaseProvider = new FirebaseAnalyticsProvider();
const branchProvider = new BranchAnalyticsProvider();
const dynatraceProvider = new DynatraceAnalyticsProvider();

export const analytics = new AnalyticsAdapter([
  firebaseProvider,
  branchProvider,
  dynatraceProvider,
  // add other providers
]);
