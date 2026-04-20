import { DynamoDBClient, PutItemCommand } from "@aws-sdk/client-dynamodb";
import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";
import { APIGatewayProxyHandler } from "aws-lambda";
import { marshall } from "@aws-sdk/util-dynamodb";
import { v4 as uuidv4 } from "uuid";

const ddb = new DynamoDBClient({});
const sns = new SNSClient({});

const ALERTS_TABLE = process.env.ALERTS_TABLE_NAME || "";
const SNS_TOPIC_ARN = process.env.SNS_TOPIC_ARN || "";

export const handler: APIGatewayProxyHandler = async (event) => {
    try {
        if (!event.body) {
            return { statusCode: 400, body: "Missing request body" };
        }

        const body = JSON.parse(event.body);
        const { type, location, severity, description } = body;
        const alertId = uuidv4();
        const timestamp = new Date().toISOString();

        // 1. Save to DynamoDB
        const alertItem = {
            alertId,
            type,
            location,
            severity,
            description,
            timestamp,
        };

        await ddb.send(new PutItemCommand({
            TableName: ALERTS_TABLE,
            Item: marshall(alertItem),
        }));

        // 2. Publish to SNS
        const message = `[Running Disaster Alert] ${type} in ${location}. Severity: ${severity}. ${description}`;
        await sns.send(new PublishCommand({
            TopicArn: SNS_TOPIC_ARN,
            Message: message,
            Subject: `Disaster Alert: ${type}`,
        }));

        return {
            statusCode: 200,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ message: "Alert created and delivered", alertId }),
        };
    } catch (error) {
        console.error(error);
        return {
            statusCode: 500,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ error: "Internal Server Error" }),
        };
    };
};
