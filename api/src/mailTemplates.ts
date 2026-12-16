type ReceiptKind = 'inquiry' | 'meeting' | 'application';

const siteUrl = 'https://art-media-main.artmediaadvertisement.workers.dev';
const assetsUrl = 'https://api-staging-a0654c4b.up.railway.app/api/email-assets';
const companyEmail = 'info@artmediaadvt.com';

const receipts = {
  inquiry: {
    subject: 'Thanks for contacting Art Media',
    label: 'Campaign inquiry',
    heading: 'Thanks for reaching out.',
    body: 'We’ve received your inquiry. Our team will review your brief and get back to you shortly.',
    link: '/portfolio',
    action: 'Explore our work',
  },
  application: {
    subject: 'Art Media has received your application',
    label: 'Careers',
    heading: 'Thanks for applying.',
    body: 'We’ve received your application and appreciate your interest in Art Media. Our hiring team will review it and contact you if there’s a next step.',
    link: '/careers',
    action: 'Visit Art Media Careers',
  },
  meeting: {
    subject: 'Art Media has received your meeting request',
    label: 'Meeting request',
    heading: 'Thanks for requesting a meeting.',
    body: 'Our team will review your request and contact you to confirm your meeting.',
    link: '/portfolio',
    action: 'Explore our work',
  },
} satisfies Record<ReceiptKind, { subject: string; label: string; heading: string; body: string; link: string; action: string }>;

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (character) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]!
));

export function websiteReceipt(kind: ReceiptKind, referenceId: string) {
  const receipt = receipts[kind];
  const reference = 'Reference number: ' + referenceId;
  const footerCopy = 'Art Media Ads (P) Limited · Mumbai, India';
  const replyHint = 'Have a question? Reply to this email and include your reference.';
  const html = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${receipt.subject}</title></head>
<body style="margin:0;padding:0;background:#eef3f9;color:#12233e;font-family:Arial,sans-serif">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${receipt.body}</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#eef3f9">
  <tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background:#ffffff;border:1px solid #dae4ef;border-radius:12px">
      <tr><td style="padding:14px 18px;border-top:4px solid #1668b2;background:#ffffff">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>
          <td valign="middle">
            <a href="${siteUrl}" style="color:#10518c;font-weight:bold;text-decoration:none">
              <img src="${assetsUrl}/logo.png" width="102" alt="Art Media Ads" style="display:block;width:102px;height:auto;border:0">
            </a>
          </td>
          <td align="right" valign="middle" style="padding-left:10px;font-size:12px;line-height:1.5">
            <a href="mailto:${companyEmail}" style="color:#10518c;font-weight:bold;text-decoration:none">${companyEmail}</a>
          </td>
        </tr></table>
      </td></tr>
      <tr><td style="padding:0;background:#0e284a">
        <img src="${assetsUrl}/skyline-banner.jpg" width="600" alt="Illustrated city skyline with an outdoor billboard" style="display:block;width:100%;max-width:600px;height:auto;border:0">
      </td></tr>
      <tr><td style="padding:26px 28px;background:#0e284a;color:#ffffff">
        <p style="margin:0 0 9px;color:#c7def6;font-size:12px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase">${receipt.label}</p>
        <h1 style="margin:0;color:#ffffff;font-size:29px;line-height:1.2">${receipt.heading}</h1>
      </td></tr>
      <tr><td style="padding:26px 28px 30px">
        <p style="margin:0 0 16px;color:#243853;font-size:16px;line-height:1.6">${receipt.body}</p>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 20px"><tr>
          <td style="padding:12px 14px;background:#eef5fc;border:1px solid #c4d9ee;border-radius:6px">
            <p style="margin:0 0 4px;color:#10518c;font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase">Reference number</p>
            <p style="margin:0;color:#12233e;font-size:15px;font-weight:bold;line-height:1.5;word-break:break-all">${escapeHtml(referenceId)}</p>
          </td>
        </tr></table>
        <table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td style="background:#10518c;border-radius:5px">
          <a href="${siteUrl + receipt.link}" style="display:inline-block;padding:12px 18px;color:#ffffff;font-size:14px;line-height:1.35;font-weight:bold;text-decoration:none">${receipt.action}</a>
        </td></tr></table>
        <p style="margin:22px 0 0;color:#455a75;font-size:14px;line-height:1.6">${replyHint}</p>
      </td></tr>
      <tr><td style="padding:18px 28px;background:#e8f1fb;border-radius:0 0 12px 12px;color:#243853;font-size:13px;line-height:1.6">
        <strong>${footerCopy}</strong><br>
        <a href="tel:+912228065555" style="color:#06467f">+91 22 2806 5555</a><br>
        <a href="mailto:${companyEmail}" style="color:#06467f">${companyEmail}</a>
        &nbsp;·&nbsp; <a href="${siteUrl}" style="color:#06467f">Art Media website</a>
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;

  return {
    subject: receipt.subject,
    text: [receipt.heading, reference, receipt.body, receipt.action + ': ' + siteUrl + receipt.link, replyHint, footerCopy, companyEmail].join('\n\n'),
    html,
  };
}
