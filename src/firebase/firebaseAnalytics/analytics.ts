import { getAnalytics, logEvent } from '@react-native-firebase/analytics';

const analyticsInstance = getAnalytics();

class AnalyticsService {
  constructor() {}

  // Get log fields for a specific URL from Remote Config
  getLogFieldsForUrl(urlField: String): Object {
    const configValue = '{}';
    // Util.RemoteConfig.getLogFields(urlField);
    return JSON.parse(configValue); // Parse JSON to get field mappings
  }

  async logApiAnalytics(
    url: String,
    requestData: Object,
    responseData: Object
  ) {
    try {
      const logFields = this.getLogFieldsForUrl(url);
      const eventParams = {};

      for (const key in logFields) {
        if (logFields[key]) {
          if (requestData[key] !== undefined) {
            eventParams[key] = requestData[key];
          }
          if (responseData[key] !== undefined) {
            eventParams[key] = responseData[key];
          }
        }
      }
      // TODO: edit the name of event should discuss to get from remote or mapping it
      await this.logEvent(`${url}`, eventParams);
    } catch (error) {}
  }

  async logEvent(event: string, params: Object) {
    try {
      await logEvent(analyticsInstance, event, params);
    } catch (error) {}
  }
}

const analyticsService = new AnalyticsService();
export default analyticsService;
