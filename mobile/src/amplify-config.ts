import { Amplify } from 'aws-amplify';

// Use same config as frontend, or specific mobile client ID if needed
Amplify.configure({
    Auth: {
        Cognito: {
            userPoolId: 'dummy-pool-id', // Replace with real ID or env var
            userPoolClientId: 'dummy-client-id',
            signUpVerificationMethod: 'code',
        }
    },
    API: {
        REST: {
            DisasterAPI: {
                endpoint: 'https://dummy-api.execute-api.us-east-1.amazonaws.com/prod',
                region: 'us-east-1',
            }
        }
    }
});

export default Amplify;
