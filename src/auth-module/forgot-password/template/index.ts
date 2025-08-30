export const forgotPasswordEmailTemplate = (otp: number, name: string) => {
  return `<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f9;
            margin: 0;
            padding: 0;
        }
        .email-container {
            max-width: 600px;
            margin: 20px auto;
            background-color: #ffffff;
            border: 1px solid #dddddd;
            border-radius: 8px;
            padding: 20px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
            text-align: center;
            padding: 10px 0;
        }
        .header h1 {
            color: #333333;
            font-size: 24px;
            margin: 0;
        }
        .content {
            text-align: left;
            line-height: 1.6;
            color: #555555;
        }
        .otp-box {
            background-color: #fff3e0;
            color: #e65100;
            padding: 10px 20px;
            font-size: 24px;
            font-weight: bold;
            text-align: center;
            margin: 20px 0;
            border-radius: 5px;
        }
        .footer {
            text-align: center;
            font-size: 12px;
            color: #aaaaaa;
            margin-top: 20px;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <h1>Password Reset Verification</h1>
        </div>
        <div class="content">
            <p>Hi <strong>${name}</strong>,</p>
            <p>We received a request to reset your password for your OneUp-App account. Please use the verification code below to continue. This code is valid for the next 10 minutes.</p>
            <div class="otp-box">
               ${otp}
            </div>
            <p>If you did not request a password reset, please ignore this email or contact support immediately to secure your account.</p>
        </div>
    </div>
</body>
</html>
`;
};
