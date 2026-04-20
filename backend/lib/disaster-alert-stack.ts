import * as cdk from 'aws-cdk-lib/core';
import * as cognito from 'aws-cdk-lib/aws-cognito';
import * as sns from 'aws-cdk-lib/aws-sns';
import * as subs from 'aws-cdk-lib/aws-sns-subscriptions';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as lambdaNodejs from 'aws-cdk-lib/aws-lambda-nodejs';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as path from 'path';
import { Construct } from 'constructs';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';

export class DisasterAlertStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB Table for Alerts
    const alertsTable = new dynamodb.Table(this, 'AlertsTable', {
      partitionKey: { name: 'alertId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY, // NOT for production
    });

    // DynamoDB Table for Resources
    const resourcesTable = new dynamodb.Table(this, 'ResourcesTable', {
      partitionKey: { name: 'resourceId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY, // NOT for production
    });

    // DynamoDB Table for Users (if not using Cognito exclusively for attributes)
    const usersTable = new dynamodb.Table(this, 'UsersTable', {
      partitionKey: { name: 'userId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY, // NOT for production
    });

    // Cognito User Pool
    const userPool = new cognito.UserPool(this, 'DisasterUserPool', {
      selfSignUpEnabled: true,
      autoVerify: { email: true },
      signInAliases: { email: true },
      passwordPolicy: {
        minLength: 8,
        requireLowercase: true,
        requireUppercase: true,
        requireDigits: true,
      },
      removalPolicy: cdk.RemovalPolicy.DESTROY, // NOT for production
    });

    // User Pool Client
    const userPoolClient = userPool.addClient('DisasterUserPoolClient', {
      userPoolClientName: 'DisasterClient',
      authFlows: {
        userSrp: true,
      },
    });

    // Output User Pool ID and Client ID
    new cdk.CfnOutput(this, 'UserPoolId', { value: userPool.userPoolId });
    new cdk.CfnOutput(this, 'UserPoolClientId', { value: userPoolClient.userPoolClientId });

    // SNS Topic for Disaster Alerts
    const alertsTopic = new sns.Topic(this, 'DisasterAlertsTopic', {
      displayName: 'Disaster Alerts Notification Service',
    });

    // Output SNS Topic ARN
    new cdk.CfnOutput(this, 'AlertsTopicArn', { value: alertsTopic.topicArn });

    // --- Lambda Functions ---

    // Common Props
    const commonLambdaProps = {
      runtime: lambda.Runtime.NODEJS_18_X,
      timeout: cdk.Duration.seconds(30),
      bundling: {
        externalModules: ['aws-sdk'], // Use Lambda runtime AWS SDK
      },
    };

    // 1. Create Alert Lambda
    const createAlertLambda = new lambdaNodejs.NodejsFunction(this, 'CreateAlertFunction', {
      ...commonLambdaProps,
      entry: path.join(__dirname, '../lambda/createAlert.ts'),
      handler: 'handler',
      environment: {
        ALERTS_TABLE_NAME: alertsTable.tableName,
        SNS_TOPIC_ARN: alertsTopic.topicArn,
      },
    });
    alertsTable.grantWriteData(createAlertLambda);
    alertsTopic.grantPublish(createAlertLambda);

    // 2. Get Alerts Lambda
    const getAlertsLambda = new lambdaNodejs.NodejsFunction(this, 'GetAlertsFunction', {
      ...commonLambdaProps,
      entry: path.join(__dirname, '../lambda/getAlerts.ts'),
      handler: 'handler',
      environment: {
        ALERTS_TABLE_NAME: alertsTable.tableName,
      },
    });
    alertsTable.grantReadData(getAlertsLambda);

    // 3. Resources Lambda (CRUD)
    const resourcesLambda = new lambdaNodejs.NodejsFunction(this, 'ResourcesFunction', {
      ...commonLambdaProps,
      entry: path.join(__dirname, '../lambda/resources.ts'),
      handler: 'handler',
      environment: {
        RESOURCES_TABLE_NAME: resourcesTable.tableName,
      },
    });
    resourcesTable.grantReadWriteData(resourcesLambda);

    // --- API Gateway ---

    const api = new apigateway.RestApi(this, 'DisasterAlertApi', {
      restApiName: 'Disaster Alert Service',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
      },
    });

    // Cognito Authorizer
    const authorizer = new apigateway.CognitoUserPoolsAuthorizer(this, 'DisasterAuthorizer', {
      cognitoUserPools: [userPool],
    });

    // /alerts
    const alertsResource = api.root.addResource('alerts');
    alertsResource.addMethod('GET', new apigateway.LambdaIntegration(getAlertsLambda)); // Public read
    alertsResource.addMethod('POST', new apigateway.LambdaIntegration(createAlertLambda), {
      authorizer,
      authorizationType: apigateway.AuthorizationType.COGNITO,
    }); // Admin only (Role check to be implemented in Lambda or via Groups)

    // /resources
    const resourcesResource = api.root.addResource('resources');
    resourcesResource.addMethod('GET', new apigateway.LambdaIntegration(resourcesLambda));
    resourcesResource.addMethod('POST', new apigateway.LambdaIntegration(resourcesLambda), {
      authorizer,
      authorizationType: apigateway.AuthorizationType.COGNITO,
    });
    resourcesResource.addMethod('PUT', new apigateway.LambdaIntegration(resourcesLambda), {
      authorizer,
      authorizationType: apigateway.AuthorizationType.COGNITO,
    });

    // Output API URL
    new cdk.CfnOutput(this, 'ApiUrl', { value: api.url });

    // Output Table Names
    new cdk.CfnOutput(this, 'AlertsTableName', { value: alertsTable.tableName });
    new cdk.CfnOutput(this, 'ResourcesTableName', { value: resourcesTable.tableName });
    new cdk.CfnOutput(this, 'UsersTableName', { value: usersTable.tableName });
  }
}
