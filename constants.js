// Whitelist of binary operators humans use in algebra
export const ALLOWED_BINARY_OPS = ['+', '-', '*', '/'];

// Whitelist of unary operators (unary '+' is intentionally excluded:
// `+X` is meaningless to humans, always equals X)
export const ALLOWED_UNARY_OPS = ['-'];

// Whitelist of AST node types produced by jsep
export const ALLOWED_NODE_TYPES = [
  'Literal',
  'Identifier',
  'BinaryExpression',
  'UnaryExpression',
];

// Variable name rule: start with uppercase letter, then uppercase/digit/underscore
export const IDENTIFIER_REGEX = /^[A-Z][A-Z0-9_]*$/;

// Forbidden raw tokens detected before jsep parsing
export const FORBIDDEN_TOKENS = [
  { pattern: /\*\*/, name: '**' },
  { pattern: /\^/, name: '^' },
];
