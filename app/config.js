/* Mathlantis settings for the new site (GitHub Pages).
 * Everything here is public. Never put passwords, secrets or student data in this repository. */
window.MX_CONFIG = {
  // Apps Script web app URL of the NEW deployment (Execute as: Me · Who has access: Anyone). Ends with /exec.
  API_URL: 'https://script.google.com/macros/s/AKfycby00uxGxZDvDgfnlT7oqI_uVXd0IexjNEsp2j5W9jzdq5PjmT5fVoq1F07-PIGG1EKQ/exec',
  // Google Cloud project "Mathlantis" → Clients → Web application (public, not a secret)
  CLIENT_ID: '189239047693-k270len9a03k410aqseao19g48k5j0md.apps.googleusercontent.com',
  SCHOOL_DOMAIN: 'frcss.edu.hk',
  // Seas already moved to this site: sea id → file in seas/. Other seas show "Coming soon".
  SEAS: {
    'S3-CH4': 'seas/s3ch4.html',
    'S3-CH6': 'seas/s3ch6.html',
    'S4-CH2': 'seas/s4ch2.html',
    'S4-CH3': 'seas/s4ch3.html',
    'S4-CH4': 'seas/s4ch4.html',
    'S4-CH5': 'seas/s4ch5.html',
    'S4-CH6': 'seas/s4ch6.html',
    'S5-CH2': 'seas/s5ch2.html',
    'S5-CH6': 'seas/s5ch6.html',
    'JF-14': 'seas/jf14.html'
  },
  // Teacher dashboard: the old Apps Script link + ?page=teacher (leave '' to hide the button)
  TEACHER_URL: ''
};
