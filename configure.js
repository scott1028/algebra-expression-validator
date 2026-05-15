import jsep from 'jsep';

// Strip every default operator first so unknown ones (^, **, &&, ==, ...) fail at parse time
jsep.removeAllBinaryOps();
jsep.removeAllUnaryOps();
jsep.removeAllLiterals();

// Re-add only the operators humans use in algebra.
// '*' and '/' bind tighter than '+' and '-', matching standard math precedence
jsep.addBinaryOp('+', 1);
jsep.addBinaryOp('-', 1);
jsep.addBinaryOp('*', 2);
jsep.addBinaryOp('/', 2);

// Unary '-' is allowed (e.g. -5, -A); unary '+' is intentionally NOT added
jsep.addUnaryOp('-');

export { jsep };
