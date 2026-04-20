# AWS-Powered Disaster Alert and Resource Management System

## 🚀 Project Overview
A scalable, real-time disaster alert and resource coordination platform built on AWS cloud-native architecture.
Enables fast multi-channel alert distribution, real-time resource tracking, and secure role-based access.

### 🏗️ Architecture
- **Backend**: AWS CDK (TypeScript), Lambda, API Gateway, DynamoDB, SNS, Cognito.
- **Frontend**: React (Vite), AWS Amplify, Leaflet Maps.
- **Mobile**: React Native (Expo), Expo Maps.

## 📂 Project Structure
- \`backend/\`: Infrastructure as Code (AWS CDK) and Lambda functions.
- \`frontend/\`: Web application for Admin and Relief Organizations.
- \`mobile/\`: Mobile application for Public Users.

## 🛠️ Prerequisites
- Node.js (v18+)
- AWS CLI configured with appropriate permissions.
- Expo Go app on mobile (for testing mobile app).

## 🚀 Getting Started

### 1. Backend Deployment
```bash
cd backend
npm install
npx aws-cdk deploy
```
*Note: After deployment, capture the `UserPoolId`, `UserPoolClientId`, `ApiUrl` from the outputs.*

### 2. Frontend Setup
```bash
cd frontend
npm install
```
Create a `.env` file in `frontend/` with the following:
```env
VITE_USER_POOL_ID=your_user_pool_id
VITE_USER_POOL_CLIENT_ID=your_client_id
VITE_API_URL=your_api_url
```
Run the web app:
```bash
npm run dev
```

### 3. Mobile App Setup
```bash
cd mobile
npm install
```
Update `src/amplify-config.ts` with your AWS credentials/IDs.
Run the mobile app:
```bash
npx expo start
```
Scan the QR code with Expo Go.

## 🧪 Testing
- **Admin**: Log in to the Web App to create alerts.
- **Mobile**: Open the app to see the alerts in real-time and view the map.
- **Relief**: Log in to manage resources.

## 📜 License
MIT
