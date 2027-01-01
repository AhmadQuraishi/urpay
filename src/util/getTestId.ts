import {Platform} from 'react-native';

class TestIDManager {
  testIDsCaches: Record<string, any> = {};
  constructor() {
    this.testIDsCaches = {};
  }

  getTestID(id = 'element') {
    const idElement = `testID-${id}`;

    if (this.testIDsCaches[idElement]) {
      return this.testIDsCaches[idElement];
    } else {
      this.testIDsCaches[idElement] =
        Platform.OS === 'android'
          ? {accessible: true, accessibilityLabel: idElement}
          : {testID: idElement};

      return this.testIDsCaches[idElement];
    }
  }
}

// Create a single instance of the TestIDManager
const testIDManagerInstance = new TestIDManager();

// Export the getTestID method from the instance
export default testIDManagerInstance.getTestID.bind(testIDManagerInstance);
