# FinTrack 💰

A modern personal finance dashboard built with Angular and Firebase that helps users track income, expenses, balances, and spending patterns through a clean and responsive interface.

## 🌐 Live Demo

**Live Application:** https://fintrack-git-main-mysterious2.vercel.app/

## 📌 Overview

FinTrack is a full-stack personal finance management application designed to give users a simple way to manage and understand their financial activity.

Users can create their own account, securely log in, add financial transactions, and view personalized dashboards and reports. All transaction data is stored in Firebase Firestore and associated with the authenticated user's account.

The application also includes dark mode, notifications, charts, filtering, transaction management, user profiles, and password recovery.

## ✨ Features

### 🔐 Authentication

- User registration with name, email, and password
- Secure login using Firebase Authentication
- Google authentication
- Logout functionality
- Forgot password / password reset
- Protected application routes
- User-specific account information

### 💳 Transaction Management

- Add income and expense transactions
- Edit existing transactions
- Delete transactions
- Search transactions
- Filter transactions by category
- Filter transactions by transaction type
- Persistent transaction storage using Firebase Firestore

### 📊 Dashboard

- Total income
- Total expenses
- Current balance
- Income vs. expenses doughnut chart
- Expense breakdown by category
- Quick access to transaction management

### 📈 Reports

- Total income
- Total expenses
- Current balance
- Average expenses
- Expense category analysis

### 🔔 Notifications

- Income notifications
- Expense notifications
- Transaction deletion notifications
- Notification counter
- Clear notifications functionality

### 🎨 UI & User Experience

- Responsive dashboard layout
- Dark mode
- Dynamic user profile
- User initials/avatar
- Profile page
- Settings page
- Clean and modern interface
- Mobile-friendly design

## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| Angular 22 | Frontend framework |
| TypeScript | Application logic |
| HTML5 | Structure |
| CSS3 | Styling |
| Firebase Authentication | User authentication |
| Firebase Firestore | Database |
| Chart.js | Data visualization |
| ng2-charts | Angular chart integration |
| Vercel | Deployment |
| Git & GitHub | Version control |

## 🏗️ Application Architecture

FinTrack follows a component-based Angular architecture.

```text
src/
├── app/
│   ├── components/
│   │   ├── navbar/
│   │   ├── sidebar/
│   │   ├── summary-card/
│   │   └── transactions-list/
│   │
│   ├── guards/
│   │   └── auth.guard.ts
│   │
│   ├── models/
│   │   └── transaction.ts
│   │
│   ├── pages/
│   │   ├── dashboards/
│   │   ├── login/
│   │   ├── profile/
│   │   ├── report/
│   │   ├── setting/
│   │   ├── signup/
│   │   └── transactions/
│   │
│   └── services/
│       ├── auth.ts
│       ├── notifications.ts
│       ├── theme.ts
│       └── transaction.ts
│
└── firebase.config.ts
```

## 🔥 Firebase Integration

FinTrack uses Firebase for authentication and data persistence.

### Firebase Authentication

Firebase Authentication handles:

- Email/password registration
- Email/password login
- Google authentication
- Password reset
- User session management

Each authenticated user receives a unique Firebase UID.

### Firestore Database

Transactions are stored in the `transactions` collection.

Each transaction contains information such as:

```text
id
title
amount
type
category
date
userId
```

The `userId` field connects every transaction to the authenticated Firebase user.

This ensures users only access their own financial data.

## 🔒 Security

FinTrack uses Firebase Authentication and Firestore security rules to protect user data.

Users must be authenticated to access protected application routes and transaction data.

Transactions are associated with the authenticated user's UID, preventing users from accessing another user's financial records.

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Angular CLI

### Installation

Clone the repository:

```bash
git clone https://github.com/AtharvaPratap12/FinTrack.git
```

Navigate into the project:

```bash
cd FinTrack
```

Install dependencies:

```bash
npm install
```

### Firebase Configuration

Create or configure a Firebase project and add the Firebase configuration required by the application.

The application uses:

- Firebase Authentication
- Cloud Firestore

Do not commit private credentials or sensitive configuration to a public repository.

### Run the Development Server

```bash
ng serve
```

Open:

```text
http://localhost:4200/
```

The application automatically reloads whenever source files are modified.

## 🏗️ Production Build

Create a production build using:

```bash
ng build
```

The compiled application will be generated inside the `dist/` directory.

## 🧪 Testing

Run unit tests with:

```bash
ng test
```

## ☁️ Deployment

FinTrack is deployed using Vercel.

The production application is connected to the GitHub repository and can be automatically rebuilt and deployed when changes are pushed.

## 📸 Screenshots

### Dashboard

![FinTrack Dashboard](screenshots/dashboard.png)

### Transactions

![FinTrack Transactions](screenshots/transactions.png)

### Reports

![FinTrack Reports](screenshots/reports.png)

### Settings & Dark Mode

![FinTrack Settings](screenshots/settings.png)

### Authentication

![FinTrack Login](screenshots/login-dark.png)

## 🎯 Project Goals

The main goals of FinTrack were to:

- Build a practical Angular application
- Implement real user authentication
- Work with a cloud database
- Build reusable Angular components
- Manage application logic through services
- Implement route protection
- Visualize financial data
- Create a responsive and user-friendly interface
- Deploy a production-ready application

## 🔮 Future Improvements

Possible future improvements include:

- Monthly and yearly financial summaries
- Budget planning
- Recurring transactions
- Export transactions to CSV/PDF
- Advanced financial analytics
- Spending trends over time
- Custom dashboard widgets

## 👨‍💻 Author

**Atharva Pratap**

GitHub: https://github.com/AtharvaPratap12

## 📄 License

This project is created for educational and portfolio purposes.