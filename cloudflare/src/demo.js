/* Test site only (DEMO = "1"): play as an invented student or teacher, with the secret word in the link (Props DEMO_KEY). */
export const DEMO = env => env.DEMO === '1';
const WHO = { s3: 'demo.s3@test.invalid', s4: 'demo.s4@test.invalid', s5: 'demo.s5@test.invalid', teacher: 'demo.teacher@test.invalid' };
export function demoLogin(book, body, L) {
  const key = book.props.DEMO_KEY, email = WHO[body.who];
  if (!key || String(body.key || '') !== key || !email) throw new Error('This link does not work.');
  return { pass: L.makePass_(email, 24 * 7), email, name: '' };
}
