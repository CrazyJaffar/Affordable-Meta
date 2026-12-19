import nodemailer from "nodemailer";
import { escapeHtml } from "./helpers.js";

const getTransporter = () => {
  const user = process.env.EMAIL_USER || "affordableautomotivellcc@gmail.com";
  const pass = process.env.EMAIL_APP_PASSWORD;

  if (!pass) {
    throw new Error(
      "EMAIL_APP_PASSWORD is not configured on the server. Add it to your .env file or hosting environment variables."
    );
  }

  return {
    user,
    transporter: nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user,
        pass,
      },
    }),
  };
};

const sendMail = async ({
  refId,
  leadType,
  name,
  email,
  phone,
  year,
  make,
  model,
  part,
  service,
  notes,
  tracking = {},
  pageUrl = "",
}) => {
  const { user, transporter } = getTransporter();
  const toList = (process.env.EMAIL_TO || user)
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);
  const bccList = (process.env.EMAIL_BCC || "")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);

  const isQuote = Boolean(year && year !== "N/A");
  const titleSummary = isQuote
    ? `${year} ${make} ${model} - ${part}`
    : service || "Support Inquiry";

  const rows = [
    ["Reference ID", refId],
    ["Lead Type", leadType],
    ["Customer Name", name],
    ["Email", email],
    ["Phone", phone],
  ];

  if (isQuote) {
    rows.push(
      ["Year", year],
      ["Make", make],
      ["Model", model],
      ["Part Needed", part]
    );
  } else {
    rows.push(["Service / Topic", service || "-"]);
  }

  rows.push(["Notes / Message", notes || "-"]);

  if (tracking.utm_source) rows.push(["UTM Source", tracking.utm_source]);
  if (tracking.utm_medium) rows.push(["UTM Medium", tracking.utm_medium]);
  if (tracking.utm_campaign) rows.push(["UTM Campaign", tracking.utm_campaign]);
  if (tracking.utm_content) rows.push(["UTM Content", tracking.utm_content]);
  if (tracking.fbclid) rows.push(["Meta fbclid", tracking.fbclid]);
  if (pageUrl) rows.push(["Page URL", pageUrl]);

  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:700;color:#0f172a;width:165px;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border:1px solid #e2e8f0;color:#334155;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join("");

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;color:#0f172a;">
      <div style="background:#0b1f3a;color:#ffffff;padding:18px 22px;border-radius:10px 10px 0 0;border-bottom:3px solid #2563eb;">
        <h2 style="margin:0;font-size:20px;">New Website Lead &bull; ${escapeHtml(refId)}</h2>
        <p style="margin:4px 0 0;color:#93c5fd;font-size:14px;">${escapeHtml(titleSummary)}</p>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        ${rowsHtml}
      </table>
      <p style="margin:14px 0 0;font-size:12px;color:#64748b;">
        Sent from Affordable Used Engines &amp; Transmissions (Meta Ads Site). Hit Reply to respond directly to ${escapeHtml(name)}.
      </p>
    </div>
  `;

  const mailOptions = {
    from: `"Affordable Used Engines & Transmissions" <${user}>`,
    to: toList,
    replyTo: email,
    subject: `New Lead [${refId}]: ${titleSummary} - ${name}`,
    html,
  };

  if (bccList.length > 0) {
    mailOptions.bcc = bccList;
  }

  const info = await transporter.sendMail(mailOptions);
  return info;
};

export default sendMail;
