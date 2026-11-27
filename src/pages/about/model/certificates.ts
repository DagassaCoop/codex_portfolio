/**
 * A certificate (About page design, Fol. 03.3 Education): language-independent data, shown as
 * written. `url` is where it can be verified (opens in a new tab); empty: no "Verify online" button.
 */
export type Certificate = {
  name: string;
  issuer: string;
  year: string;
  url: string;
};

/**
 * TODO(content): the real certificates (name, issuer, year, verification URL, and the scan for
 * the dialog). The design has three placeholders; they are kept so the section can be reviewed.
 */
export const certificates: readonly Certificate[] = [
  { name: '[CERTIFICATE NAME]', issuer: '[ISSUER]', year: '[YEAR]', url: '' },
  { name: '[CERTIFICATE NAME]', issuer: '[ISSUER]', year: '[YEAR]', url: '' },
  { name: '[CERTIFICATE NAME]', issuer: '[ISSUER]', year: '[YEAR]', url: '' },
];
