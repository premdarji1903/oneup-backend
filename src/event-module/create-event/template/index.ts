export const eventEmailTemplate = (
  eventName: string,
  startDate: string,
  endDate: string,
) => {
  // Convert dates to DD-MM-YYYY format
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const formattedStartDate = formatDate(startDate);
  const formattedEndDate = formatDate(endDate);

  return `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background-color: #f4f6f8;
      margin: 0;
      padding: 0;
    }
    .email-container {
      max-width: 650px;
      margin: 30px auto;
      background-color: #ffffff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
    }
    .header {
      background: linear-gradient(135deg, #1a73e8, #4285f4);
      color: #ffffff;
      padding: 25px 20px;
      text-align: center;
    }
    .header h1 {
      margin: 0;
      font-size: 26px;
    }
    .content {
      padding: 25px 30px;
      color: #444444;
      line-height: 1.8;
    }
    .event-box {
      background-color: #f0f7ff;
      border: 1px solid #d6e4ff;
      color: #1a73e8;
      padding: 15px;
      font-size: 20px;
      font-weight: bold;
      text-align: center;
      margin: 25px 0;
      border-radius: 8px;
    }
    .dates {
      font-size: 16px;
      margin: 10px 0;
    }
    .footer {
      background-color: #f9fafc;
      padding: 15px;
      text-align: center;
      font-size: 12px;
      color: #999999;
      border-top: 1px solid #eeeeee;
    }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="header">
      <h1>📢 New Event Announcement</h1>
    </div>
    <div class="content">
      <p>Hello,</p>
      <p>We’re thrilled to invite you to our upcoming event:</p>

      <div class="event-box">
        ${eventName}
      </div>

      <p class="dates"><strong>Start Date:</strong> ${formattedStartDate}</p>
      <p class="dates"><strong>End Date:</strong> ${formattedEndDate}</p>

      <p>Don't miss out! Save the date and join us for an amazing experience 🎉.</p>
    </div>
    <div class="footer">
      <p>You're receiving this email because you subscribed to our events. If you have questions, contact our support team.</p>
    </div>
  </div>
</body>
</html>`;
};
