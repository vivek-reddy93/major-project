import { DynamoDBClient, ScanCommand } from "@aws-sdk/client-dynamodb";
import { APIGatewayProxyHandler } from "aws-lambda";
import { unmarshall } from "@aws-sdk/util-dynamodb";

const ddb = new DynamoDBClient({});
const ALERTS_TABLE = process.env.ALERTS_TABLE_NAME || "";

export const handler: APIGatewayProxyHandler = async (event) => {
    try {
        // Scan all alerts (For production, use Query with index or limit scan)
        const result = await ddb.send(new ScanCommand({
            TableName: ALERTS_TABLE,
        }));

        const alerts = result.Items ? result.Items.map(item => unmarshall(item)) : [];

        // Sort by timestamp desc (simple in-memory sort for now)
        alerts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

        return {
            statusCode: 200,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify(alerts),
        };
    } catch (error) {
        console.error(error);
        return {
            statusCode: 500,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ error: "Internal Server Error" }),
        };
    }
};
