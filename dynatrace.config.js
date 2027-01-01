module.exports = {
  react: {
    upstreamTransformer: require.resolve('./transformer.js'),
    autoStart: false,
    debug: true,

    lifecycle: {
      /**
       * Decide if you want to see Update Cycles as well
       */
      includeUpdate: false,

      /**
       * Filter for Instrumenting Lifecycle of Components / True = Will be instrumented
       */
      instrument: (filename) => {
        return false;
      },
    },

    input: {
      /**
       * Allows you to filter the instrumentation for touch events, refresh events and picker events in certain files
       * True = Will be instrumented
       */
      instrument: (filename) => {
        return true;
      },
    },
  },
  android: {
    // Those configs are copied 1:1
    config: `
        dynatrace {
            configurations {
                defaultConfig {
                    autoStart {
                        applicationId '22b7c1d9-ac55-41f5-a837-4de946afc6d3'
                        beaconUrl 'https://ffn236.dynatrace-managed.com:9999/mbeacon/d992db30-3ea1-44bc-9577-3a3a0be6f997'
                    }
                    userOptIn false
                    agentBehavior.startupLoadBalancing true
                }
            }
        }
        `,
  },
  ios: {
    // Those configs are copied 1:1
    config: `
        <key>DTXApplicationID</key>
        <string>22b7c1d9-ac55-41f5-a837-4de946afc6d3</string>
        <key>DTXBeaconURL</key>
        <string>https://ffn236.dynatrace-managed.com:9999/mbeacon/d992db30-3ea1-44bc-9577-3a3a0be6f997</string>
        <key>DTXLogLevel</key>
        <string>ALL</string>
        <key>DTXUserOptIn</key>
        <false/>
        <key>DTXStartupLoadBalancing</key>
        <true/>
        `,
  },
};
