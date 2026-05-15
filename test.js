import { validate } from './index.js';

const shouldPass = [
  '-A+B+100',
  'A+B/(C+100/D)',
  '(A+B)*C',
  '0',
  'A_1+B',
  'ABC123',
  '-5+A',
  'A * -5',
];

const shouldFail = [
  ['a+B',       'lowercase identifier'],
  ['A**B',      'forbidden token **'],
  ['A^B',       'forbidden token ^'],
  ['-0',        'negative zero'],
  ['-0+A-B',    'negative zero at expression start'],
  ['+0',        'unary +'],
  ['+100',      'unary +'],
  ['+0+1',      'unary + at expression start'],
  ['+A',        'unary +'],
  ['A * +5',    'nested unary +'],
  ['A * -0',    'nested negative zero'],
  ['A==B',      'parse fail (==)'],
  ['A&&B',      'parse fail (&&)'],
  ['1.5',       'non-integer literal'],
  ['1e10',      'scientific notation'],
  ['A.B',       'MemberExpression not in whitelist'],
  ['f(A)',      'CallExpression not in whitelist'],
  ['',          'empty string'],
  ['   ',       'whitespace only'],
];

let passCount = 0;
let failCount = 0;

console.log('===== Should PASS =====');
for (const expr of shouldPass) {
  const r = validate(expr);
  const ok = r.valid === true;
  if (ok) passCount++; else failCount++;
  console.log(`${ok ? '[v]' : '[x]'} "${expr}"${ok ? '' : ' → ' + JSON.stringify(r.errors)}`);
}

console.log('\n===== Should FAIL =====');
for (const [expr, reason] of shouldFail) {
  const r = validate(expr);
  const ok = r.valid === false;
  if (ok) passCount++; else failCount++;
  console.log(`${ok ? '[v]' : '[x]'} "${expr}" (${reason})${ok ? ' → ' + r.errors[0] : ' → UNEXPECTEDLY VALID'}`);
}

console.log(`\n===== Summary =====`);
console.log(`Total : ${passCount + failCount}`);
console.log(`Pass  : ${passCount}`);
console.log(`Fail  : ${failCount}`);

if (failCount > 0) process.exit(1);
