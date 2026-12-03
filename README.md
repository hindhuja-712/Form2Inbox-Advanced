# 📩 Form2Inbox-Advanced

### *From registration to confirmation — automatically.*

An automated registration and email management system built using **Google Forms, Google Sheets, and Google Apps Script**.

Form2Inbox-Advanced streamlines the registration process by collecting user information, validating submissions, generating unique registration IDs, sending personalized confirmation emails, notifying administrators, and tracking email delivery through a centralized dashboard.

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Workflow](#-workflow)
- [Registration Form](#-registration-form)
- [Google Sheets Database](#-google-sheets-database)
- [Automated Email System](#-automated-email-system)
- [Registration Dashboard](#-registration-dashboard)
- [CSV Export](#-csv-export)
- [Automatic Backup](#-automatic-backup)
- [Validation Rules](#-validation-rules)
- [Project Setup](#-project-setup)
- [Testing](#-testing)
- [Project Structure](#-project-structure)
- [Future Enhancements](#-future-enhancements)
- [Author](#-author)

---

## 🚀 Overview

Managing registrations manually can be time-consuming and error-prone, especially when confirmation emails, registration tracking, and administrative notifications are involved.

**Form2Inbox-Advanced** solves this problem by automating the complete registration-to-email workflow.

Whenever a user submits the Google Form:

1. The submitted information is stored in Google Sheets.
2. The system validates the registration details.
3. A unique Registration ID is generated.
4. A personalized HTML confirmation email is sent to the user.
5. The email delivery status is recorded.
6. An administrator receives a registration notification.
7. If processing fails, an error is recorded and an administrator failure alert is attempted.

The system also provides a dashboard to monitor registrations, search records, filter delivery statuses, export reports, and create database backups.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| Google Form Integration | Collects registration details through an online form. |
| Automated Email Confirmation | Sends personalized confirmation emails automatically. |
| Unique Registration ID | Generates a unique ID for every successfully processed registration. |
| Input Validation | Validates name, email, phone number, and registration purpose. |
| Admin Notification | Notifies the administrator when a new registration is received. |
| Failure Alerts | Sends an administrator alert when registration processing fails. |
| Duplicate Processing Protection | Prevents reprocessing a row already marked as Sent. |
| Registration Dashboard | Displays registration statistics and email delivery status. |
| Registration Search | Searches records using name, email, or Registration ID. |
| Status Filtering | Filters registrations by Sent or Failed status. |
| CSV Export | Exports registration data as a CSV report. |
| Automatic Backup | Creates scheduled Google Drive backups of the registration spreadsheet. |

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Google Forms | Registration data collection |
| Google Sheets | Registration database and dashboard |
| Google Apps Script | Automation and backend logic |
| JavaScript | Application logic and validation |
| Gmail Service | Automated email delivery |
| Google Drive | CSV report storage and database backups |

---

## 🏗️ System Architecture

The application follows an event-driven automation architecture.

```text
             USER
               |
               v
        +---------------+
        |  Google Form  |
        +---------------+
               |
               v
        +---------------+
        | Google Sheets |
        |   Database    |
        +---------------+
               |
               v
        +-------------------+
        | Google Apps Script|
        |   Form Trigger    |
        +-------------------+
               |
               v
        +-------------------+
        | Input Validation  |
        +-------------------+
               |
               v
        +-------------------+
        | Generate Unique ID|
        +-------------------+
               |
               v
        +-------------------+
        | Send Confirmation |
        |       Email       |
        +-------------------+
               |
          +----+----+
          |         |
          v         v
      SUCCESS     FAILURE
          |         |
          v         v
     Update Sheet  Record Error
          |         |
          v         v
     Admin Email  Admin Alert
          |
          v
     Dashboard
          |
     +----+---------+
     |              |
     v              v
 CSV Export    Daily Backup
```

---

## 🔄 Workflow

### 1. Registration Submission

A user submits the registration form with:

- Full Name
- Email Address
- Phone Number
- Purpose of Registration

### 2. Automatic Processing

An installable Google Sheets form-submit trigger invokes the `processFormSubmission(e)` function.

### 3. Validation

The submitted information is checked against predefined validation rules.

### 4. Registration ID Generation

A unique registration ID is generated using Google's UUID utility.

Example:

`F2I-4A60AF5B`

### 5. Confirmation Email

The system generates a personalized HTML email and sends it to the registered email address.

### 6. Status Tracking

The spreadsheet is updated with the registration ID, email delivery status, timestamp, and error details when applicable.

### 7. Administrator Notification

The administrator receives a notification about the new registration. If processing fails, a failure alert is attempted.

---

## 📝 Registration Form

The project uses a Google Form named:

**Form2Inbox Advanced Registration**

Form fields:

| Field | Requirement |
|---|---|
| Full Name | Required |
| Email Address | Required |
| Phone Number | Required |
| Purpose of Registration | Required |

The form is connected to the Google Sheets database.

---

## 📊 Google Sheets Database

The response spreadsheet is named:

**Form2Inbox Advanced Database**

The `Form Responses 1` worksheet stores the registration records.

| Column | Field Name | Description |
|---|---|---|
| A | Timestamp | Submission date and time |
| B | Full Name | Registered user's name |
| C | Email Address | User's email address |
| D | Phone Number | User's contact number |
| E | Purpose of Registration | Registration purpose |
| F | Registration ID | Generated unique identifier |
| G | Email Status | Sent / Failed |
| H | Email Sent At | Email processing timestamp |
| I | Error Details | Error information, if applicable |

---

## 📧 Automated Email System

The project sends personalized HTML confirmation emails.

**Email subject:**

`Your Registration is Confirmed!`

The confirmation email contains:

- Personalized greeting
- Registration confirmation message
- Unique Registration ID
- Registration purpose
- Form2Inbox team signature

The email template is generated using:

`createEmailTemplate(name, registrationId, purpose)`

The project also sends administrator notifications containing registration details.

If customer email processing fails, the system records the error and attempts to send an administrator failure alert.

---

## 📈 Registration Dashboard

The project includes a dedicated `Dashboard` worksheet for monitoring registration activity.

### Dashboard statistics

- Total Registrations
- Successful Emails
- Failed Emails
- Email Success Rate

### Recent Registrations

Displays registration details and their corresponding email delivery statuses.

### Registration Search

Users can search registration records using:

- Full Name
- Email Address
- Registration ID

The dashboard includes a Clear Search option through the custom Form2Inbox menu.

### Registration Status Filter

The dashboard supports filtering records using:

- Sent
- Failed

This makes it easier to identify successful and unsuccessful email deliveries.

---

## 📁 CSV Export

The project includes a custom Google Sheets menu named:

**Form2Inbox**

Available action:

`Export Registration Report`

When selected, the script:

1. Reads the registration spreadsheet.
2. Converts the data into CSV format.
3. Creates a CSV file in Google Drive.
4. Displays a confirmation message.

Generated report filename:

`Form2Inbox_Registration_Report.csv`

---

## 💾 Automatic Backup

The project includes an automatic Google Drive backup mechanism.

Function:

`backupRegistrationDatabase()`

The function creates a timestamped copy of the registration spreadsheet.

Example backup filename:

`Form2Inbox_Backup_2026-12-03_12-28-57`

A time-driven trigger is configured to run the backup daily between **12:00 AM and 1:00 AM**.

This helps maintain additional copies of the registration database.

---

## ✅ Validation Rules

The application performs the following checks before processing a registration:

| Field | Validation Rule |
|---|---|
| Full Name | Minimum 2 characters |
| Email Address | Must follow a valid email format |
| Phone Number | Must contain exactly 10 digits |
| Registration Purpose | Minimum 3 characters |

Invalid registrations are marked as `Failed`, and the corresponding error is recorded in the spreadsheet.

---

## ⚙️ Project Setup

### Prerequisites

Before setting up the project, make sure you have:

- A Google account
- Access to Google Forms
- Access to Google Sheets
- Access to Google Apps Script
- Gmail enabled for the account

### Step 1: Create a Google Form

1. Create a new Google Form.
2. Add the required registration fields.
3. Configure the required validation settings.
4. Link the form to a Google Sheets spreadsheet.

### Step 2: Open Google Apps Script

1. Open the linked Google Sheets spreadsheet.
2. Navigate to **Extensions → Apps Script**.
3. Create or open the Apps Script project.

### Step 3: Configure the Application

Update the configuration values in `Code.gs`:

```javascript
const CONFIG = {
  SHEET_NAME: "Form Responses 1",
  EMAIL_SUBJECT: "Your Registration is Confirmed!",
  SENDER_NAME: "Form2Inbox Team",
  ADMIN_EMAIL: "your-admin-email@gmail.com"
};
```

Replace the administrator email with your own email address.

### Step 4: Add the Application Code

Add the required functions to `Code.gs`, including:

- `createEmailTemplate()`
- `generateRegistrationId()`
- `processFormSubmission()`
- `onOpen()`
- `exportRegistrationsCSV()`
- `backupRegistrationDatabase()`
- `clearDashboardSearch()`

### Step 5: Configure the Trigger

Create an installable trigger for:

| Setting | Value |
|---|---|
| Function | `processFormSubmission` |
| Deployment | Head |
| Event Source | From spreadsheet |
| Event Type | On form submit |

Authorize the requested Google permissions.

### Step 6: Configure the Dashboard

Create a worksheet named `Dashboard`.

Add the registration statistics, recent registration section, search section, and status filter.

Configure the corresponding Google Sheets formulas and dropdown validation.

### Step 7: Configure Automatic Backup

Create a time-driven trigger for:

`backupRegistrationDatabase`

Choose a daily schedule between 12:00 AM and 1:00 AM.

### Step 8: Test the Application

Submit test registrations through the Google Form and verify the generated IDs, email delivery, status updates, administrator notifications, and dashboard.

---

## 🧪 Testing

The application was tested using Google Form submissions.

| Test Case | Expected Result |
|---|---|
| Valid registration | Confirmation email sent |
| Invalid phone number | Registration marked Failed |
| Invalid email format | Validation error recorded |
| Valid registration ID generation | Unique ID generated |
| Successful email delivery | Status updated to Sent |
| Failed email processing | Error recorded and admin alert attempted |
| Duplicate processing of Sent row | Processing skipped |
| Search by name | Matching records displayed |
| Search by email | Matching records displayed |
| Search by Registration ID | Matching record displayed |
| Clear Search | Search input cleared |
| Status filter - Sent | Successful records displayed |
| Status filter - Failed | Failed records displayed |
| CSV export | CSV report created in Drive |
| Database backup | Timestamped backup created |

---

## 📂 Project Structure

```text
Form2Inbox-Advanced/
│
├── Code.gs
│
└── README.md
```

**Note:** The Google Form, Google Sheets database, dashboard, and Apps Script triggers are configured within your Google account. They are not automatically included in this GitHub repository.

---

## 🔮 Future Enhancements

Potential improvements for future versions:

- Retry failed confirmation emails.
- Detect duplicate registrations.
- Add registration status tracking.
- Generate downloadable registration certificates.
- Add advanced analytics and reporting.
- Implement role-based administrator access.
- Add email templates for multiple registration types.
- Integrate additional notification services.

---

## 🎯 Project Outcome

Form2Inbox-Advanced demonstrates how Google Workspace services can be integrated to build a practical automation system.

It reduces manual registration work, improves communication with users, provides administrative visibility, and supports structured registration record management.

The project demonstrates practical experience with:

- Event-driven automation
- JavaScript programming
- Google Apps Script
- Spreadsheet data management
- Email automation
- Input validation
- Dashboard design
- Data export and backup

---

## 👩‍💻 Author

**HINDHUJA G**

Electronics and Communication Engineering  
Bannari Amman Institute of Technology

- GitHub: [hindhuja-712](https://github.com/hindhuja-712)
- LinkedIn: [Hindhuja G](https://www.linkedin.com/in/hindhuja-g-876a04325/)

---

### ⭐ If you find this project interesting, consider giving the repository a star!

*Built with Google Workspace, JavaScript, and automation.*
