export function generateRegistrationEmailHTML(
  playerId: string,
  firstName?: string,
): string {
  return `
    <div style="font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f6f8; padding: 30px;">
      <div style="max-width: 600px; margin: auto; background-color: #ffffff; padding: 25px; border-radius: 10px; box-shadow: 0 2px 6px rgba(0,0,0,0.1);">
        <h2 style="color: #1a73e8; text-align: center; margin-bottom: 10px;">🎉 Registration Successful!</h2>

        <p style="font-size: 16px; color: #333;">Hello ${firstName || 'Player'},</p>

        <p style="font-size: 15px; color: #444;">
          Thank you for registering with <strong>1 UP</strong>. We’re excited to have you on board!
        </p>

        <p style="font-size: 15px; color: #444; margin: 20px 0 10px;">
          Here is your unique Player ID:
        </p>

        <div style="text-align: center; margin-bottom: 20px;">
          <span style="
            display: inline-block;
            padding: 14px 24px;
            background-color: #f0f2f5;
            color: #1a202c;
            font-size: 18px;
            font-weight: bold;
            border: 2px dashed #1a73e8;
            border-radius: 8px;
          ">
            ${playerId}
          </span>
        </div>

        <p style="font-size: 14px; color: #555;">
          Please save this Player ID carefully. You will need it to log in and participate in any tournaments or activities.
        </p>

        <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;" />

        <p style="font-size: 13px; color: #999; text-align: center;">
          If you didn’t register for this account, you can safely ignore this message.
        </p>

        <p style="font-size: 13px; color: #999; text-align: center;">
          — The 1 UP Team
        </p>
      </div>
    </div>
  `;
}
