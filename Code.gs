
const CONFIG = {
  SHEET_NAME: "Form Responses 1",
  EMAIL_SUBJECT: "Your Registration is Confirmed!",
  SENDER_NAME: "Form2Inbox Team",
  ADMIN_EMAIL: "hindhuja0712@gmail.com"
};


// Create customer confirmation email
function createEmailTemplate(name, registrationId, purpose) {
  return `
    <div style="font-family: Arial, sans-serif; padding: 25px; color: #333;">
      <h2 style="color: #2563eb;">Registration Successful!</h2>

      <p>Hello <b>${name}</b>,</p>
      <p>Thank you for registering with Form2Inbox.</p>

      <p>Your registration details:</p>
      <p><b>Registration ID:</b> ${registrationId}</p>
      <p><b>Purpose:</b> ${purpose}</p>

      <p>We have successfully received your registration.</p>

      <p>Best regards,<br>
      <b>Form2Inbox Team</b></p>
    </div>
  `;
}


// Generate unique Registration ID
function generateRegistrationId() {
  const uniquePart = Utilities.getUuid()
    .substring(0, 8)
    .toUpperCase();

  return `F2I-${uniquePart}`;
}


// Main form submission function
function processFormSubmission(e) {

  if (!e || !e.range || !e.values) {
    throw new Error("Invalid form submission event.");
  }

  const sheet = SpreadsheetApp
    .getActiveSpreadsheet()
    .getSheetByName(CONFIG.SHEET_NAME);

  if (!sheet) {
    throw new Error("Response sheet not found. Check SHEET_NAME.");
  }

  const row = e.range.getRow();

  // Prevent duplicate processing
  const existingStatus = sheet.getRange(row, 7).getValue();

  if (existingStatus === "Sent") {
    return;
  }

  try {

    const values = e.values;

    // Read form responses
    const name = String(values[1] || "").trim();
    const email = String(values[2] || "").trim();
    const phone = String(values[3] || "").trim();
    const purpose = String(values[4] || "").trim();


    // Name validation
    if (name.length < 2) {
      throw new Error("Please enter a valid name.");
    }


    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Please enter a valid email address.");
    }


    // Phone validation
    if (!/^\d{10}$/.test(phone)) {
      throw new Error("Invalid phone number. Enter a 10-digit number.");
    }


    // Purpose validation
    if (purpose.length < 3) {
      throw new Error("Please enter a valid registration purpose.");
    }


    // Generate Registration ID
    const registrationId = generateRegistrationId();


    // Create HTML email
    const htmlBody = createEmailTemplate(
      name,
      registrationId,
      purpose
    );


    // Save Registration ID
    sheet.getRange(row, 6).setValue(registrationId);


    // Send customer confirmation email
    GmailApp.sendEmail(
      email,
      CONFIG.EMAIL_SUBJECT,
      "Your registration is confirmed. ID: " + registrationId,
      {
        htmlBody: htmlBody,
        name: CONFIG.SENDER_NAME
      }
    );


    // Update customer email status
    sheet.getRange(row, 7).setValue("Sent");
    sheet.getRange(row, 8).setValue(new Date());
    sheet.getRange(row, 9).setValue("");


    // Send admin notification
    try {

      GmailApp.sendEmail(
        CONFIG.ADMIN_EMAIL,
        "New Registration Received",
        `A new registration has been received.

Name: ${name}
Email: ${email}
Phone: ${phone}
Purpose: ${purpose}
Registration ID: ${registrationId}`
      );

    } catch (adminError) {

      sheet.getRange(row, 9).setValue(
        "Customer email sent, but admin notification failed: " +
        adminError.message
      );

    }

  } catch (error) {

    // Update failed email status
    sheet.getRange(row, 7).setValue("Failed");
    sheet.getRange(row, 9).setValue(error.message);


    // Send failure alert to admin
    try {

      GmailApp.sendEmail(
        CONFIG.ADMIN_EMAIL,
        "Form2Inbox - Email Delivery Failed",
        `A registration email could not be processed.

Error: ${error.message}

Please check the Google Sheet.

Row: $done{row}`
      );

    } catch (alertError) {

      Logger.log(
        "Admin alert failed: " + alertError.message
      );

    }

  }

}
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Form2Inbox")
    .addItem("Export Registration Report", "exportRegistrationsCSV")
    .addItem("Clear Dashboard Search", "clearDashboardSearch")
    .addToUi();
}
function exportRegistrationsCSV() {

  const sheet = SpreadsheetApp
    .getActiveSpreadsheet()
    .getSheetByName(CONFIG.SHEET_NAME);

  const data = sheet.getDataRange().getDisplayValues();

  const csv = data.map(row =>
    row.map(value =>
      '"' + String(value).replace(/"/g, '""') + '"'
    ).join(",")
  ).join("\n");

  const file = DriveApp.createFile(
    "Form2Inbox_Registration_Report.csv",
    csv,
    MimeType.CSV
  );

  SpreadsheetApp.getUi().alert(
    "CSV report created successfully!\n\nFile: " + file.getName()
  );

}

function backupRegistrationDatabase() {

  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

  const backupName =
    "Form2Inbox_Backup_" +
    Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone(),
      "yyyy-MM-dd_HH-mm-ss"
    );

  const backupFile = DriveApp
    .getFileById(spreadsheet.getId())
    .makeCopy(backupName);

  Logger.log("Backup created: " + backupFile.getName());

}

function clearDashboardSearch() {
  const sheet = SpreadsheetApp
    .getActiveSpreadsheet()
    .getSheetByName("Dashboard");

  sheet.getRange("G2").clearContent();
}
