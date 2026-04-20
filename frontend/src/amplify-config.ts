import { Amplify } from 'aws-amplify';

Amplify.configure({
    Auth: {
        Cognito: {
            userPoolId: import.meta.env.VITE_USER_POOL_ID || 'dummy-pool-id',
            userPoolClientId: import.meta.env.VITE_USER_POOL_CLIENT_ID || 'dummy-client-id',
            signUpVerificationMethod: 'code',
        }
    },
    API: {
        REST: {
            DisasterAPI: {
                endpoint: import.meta.env.VITE_API_URL || 'https://dummy-api.execute-api.us-east-1.amazonaws.com/prod',
                region: 'us-east-1', // Should be env var too
            }
        }
    }
});

export default Amplify;
