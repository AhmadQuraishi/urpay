import {StyleSheet} from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    // flexGrow (not flex) so OnboardingLayout's flex sections still fill tall
    // screens, while content taller than the viewport scrolls.
    content: {
      flexGrow: 1,
    },
  });

export default styles;
