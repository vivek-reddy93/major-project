import { DynamoDBClient, ScanCommand, PutItemCommand } from "@aws-sdk/client-dynamodb";
import { APIGatewayProxyHandler } from "aws-lambda";
import { marshall, unmarshall } from "@aws-sdk/util-dynamodb";
import { v4 as uuidv4 } from "uuid";

const ddb = new DynamoDBClient({});
const RESOURCES_TABLE = process.env.RESOURCES_TABLE_NAME || "";

export const handler: APIGatewayProxyHandler = async (event) => {
    try {
        const method = event.httpMethod;

        if (method === "GET") {
            const result = await ddb.send(new ScanCommand({
                TableName: RESOURCES_TABLE,
            }));
            const resources = result.Items ? result.Items.map(item => unmarshall(item)) : [];
            return {
                statusCode: 200,
                headers: { "Access-Control-Allow-Origin": "*" },
                body: JSON.stringify(resources),
            };
        }

        if (method === "POST" || method === "PUT") {
            if (!event.body) return { statusCode: 400, body: "Missing body" };
            const body = JSON.parse(event.body);

            // If updating, expect resourceId. If creating, generate one.
            const resourceId = body.resourceId || uuidv4();
            const item = {
                ...body,
                resourceId,
                updatedAt: new Date().toISOString(),
            };

            await ddb.send(new PutItemCommand({
                TableName: RESOURCES_TABLE,
                Item: marshall(item),
            }));

            return {
                statusCode: 200,
                headers: { "Access-Control-Allow-Origin": "*" },
                body: JSON.stringify({ message: "Resource saved", resourceId }),
            };
        }

        return {
            statusCode: 405,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: "Method Not Allowed",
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
