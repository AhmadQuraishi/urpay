import type { AppStylesV2Type } from 'src/AppV2.style';

export interface StatementSection {
  title: string;
  rows: { label: string; value: string }[];
}

export interface PersonalDataStatement {
  language: string;
  rtl: boolean;
  title: string;
  issued: string;
  disclaimer: string;
  rightsReserved: string;
  sections: StatementSection[];
}

export interface StatementAssets {
  logo: string;
  stamp?: string;
  instagram: string;
  x: string;
}

const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      default:
        return '&#39;';
    }
  });

const renderSections = (sections: StatementSection[]): string =>
  sections
    .map(
      ({ title, rows }) => `
        <section>
          <h2>${escapeHtml(title)}</h2>
          <table>
            ${rows
              .map(
                ({ label, value }) => `
                  <tr>
                    <th scope="row">${escapeHtml(label)}</th>
                    <td><bdi dir="auto">${escapeHtml(value)}</bdi></td>
                  </tr>`
              )
              .join('')}
          </table>
        </section>`
    )
    .join('');

const renderStyles = (theme: AppStylesV2Type, scale: number): string => `<style>
  @page { size: A4; margin: 0; }
  body {
    margin: 0;
    font-family: Arial, sans-serif;
    font-size: ${12 * scale}px;
    line-height: 1.6;
    color: ${theme.content_heading};
    background: ${theme.background_light};
  }
  header {
    display: grid;
    grid-template-columns: 112px minmax(0, 1fr) 112px;
    direction: ltr;
    align-items: center;
    gap: 24px;
    margin-bottom: ${24 * scale}px;
  }
  .document {
    display: flex;
    flex-direction: column;
    width: 100%;
    min-height: 840px;
    padding: 28pt;
    box-sizing: border-box;
  }
  .logo { width: 112px; height: 28px; }
  .header-title { min-width: 0; text-align: center; overflow-wrap: anywhere; }
  h1 { font-size: ${22 * scale}px; margin: 0; }
  p { margin: ${8 * scale}px 0; }
  section {
    border: 1px solid ${theme.border_default};
    border-radius: 6px;
    overflow: hidden;
    margin-bottom: ${12 * scale}px;
  }
  h2 {
    font-size: ${14 * scale}px;
    color: ${theme.content_inverted};
    background: ${theme.background_action};
    padding: ${8 * scale}px 12px;
    margin: 0;
  }
  table { width: 100%; border-collapse: collapse; table-layout: fixed; }
  th, td {
    padding: ${9 * scale}px 12px;
    border-bottom: 1px solid ${theme.border_default};
    vertical-align: top;
    text-align: start;
    overflow-wrap: anywhere;
  }
  th { width: 45%; font-weight: normal; }
  td { text-align: end; }
  tr { break-inside: avoid; }
  tr:last-child th, tr:last-child td { border-bottom: none; }
  .disclaimer { font-size: ${10 * scale}px; }
  .disclaimer-asterisk { color: ${theme.content_negative}; }
  footer {
    margin-top: auto;
    padding-top: 64px;
    break-inside: avoid;
    color: ${theme.content_paragraph};
    font-size: 9px;
  }
  .footer-details {
    position: relative;
    border-top: 1px solid ${theme.border_default};
    padding-top: 14px;
    min-height: 72px;
  }
  .copyright { position: absolute; left: 0; top: 18px; max-width: 40%; }
  .contact { text-align: right; margin-left: auto; width: 25%; }
  .contact p, .copyright p { margin: 0; }
  .stamp {
    position: absolute;
    width: 108px;
    height: 110px;
    object-fit: contain;
    left: 66%;
    top: -44px;
    transform: translateX(-50%);
  }
  .social-icon { width: 9px; height: 9px; vertical-align: middle; margin-right: 3px; }
  .page-number { text-align: center; margin: 6px 0 0; }
</style>`;

const renderHeader = (
  statement: PersonalDataStatement,
  assets: StatementAssets
): string => `
  <header>
    <img class="logo" src="data:image/svg+xml;base64,${escapeHtml(
      assets.logo
    )}" alt="urpay">
    <div class="header-title" dir="${statement.rtl ? 'rtl' : 'ltr'}">
      <h1>${escapeHtml(statement.title)}</h1>
      <p>${escapeHtml(statement.issued)}</p>
    </div>
  </header>`;

const renderDisclaimer = (disclaimer: string): string => `
  <div class="disclaimer">
    <p><span class="disclaimer-asterisk">*</span> ${escapeHtml(disclaimer)}</p>
  </div>`;

const renderFooter = (
  statement: PersonalDataStatement,
  assets: StatementAssets
): string => `
  <footer>
    <div class="footer-details" dir="ltr">
      <div class="copyright" dir="${statement.rtl ? 'rtl' : 'ltr'}">
        <p>${escapeHtml(statement.rightsReserved)}</p>
      </div>
      ${
        assets.stamp
          ? `<img class="stamp" src="data:image/png;base64,${escapeHtml(
              assets.stamp
            )}" alt="neoleap">`
          : ''
      }
      <div class="contact">
        <p>www.urpay.com.sa</p>
        <p>800 1000 081</p>
        <p><img class="social-icon" src="${escapeHtml(
          assets.instagram
        )}" alt="Instagram">/urpay_sa</p>
        <p><img class="social-icon" src="${escapeHtml(
          assets.x
        )}" alt="X">/urpay_sa</p>
      </div>
      <p class="page-number">1</p>
    </div>
  </footer>`;

export const buildPersonalDataStatement = (
  statement: PersonalDataStatement,
  assets: StatementAssets,
  theme: AppStylesV2Type,
  scale = 1
): string => `<!DOCTYPE html>
<html lang="${escapeHtml(statement.language)}" dir="${
  statement.rtl ? 'rtl' : 'ltr'
}">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'">
    ${renderStyles(theme, scale)}
  </head>
  <body>
    <div class="document">
      ${renderHeader(statement, assets)}
      ${renderSections(statement.sections)}
      ${renderDisclaimer(statement.disclaimer)}
      ${renderFooter(statement, assets)}
    </div>
  </body>
</html>`;
