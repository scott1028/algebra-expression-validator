import { jsep } from './configure.js';
import { walk } from './walk.js';
import {
  ALLOWED_BINARY_OPS,
  ALLOWED_NODE_TYPES,
  ALLOWED_UNARY_OPS,
  FORBIDDEN_TOKENS,
  IDENTIFIER_REGEX,
} from './constants.js';

/**
 * Validate an algebraic expression string.
 * @param {string} expr
 * @returns {{ valid: boolean, errors: string[], ast?: object }}
 */
export function validate(expr) {
  const errors = [];

  if (typeof expr !== 'string') {
    return { valid: false, errors: ['Input must be a string'] };
  }

  if (expr.trim() === '') {
    return { valid: false, errors: ['Empty expression'] };
  }

  // Pre-scan: reject forbidden raw tokens before parsing
  for (const { pattern, name } of FORBIDDEN_TOKENS) {
    if (pattern.test(expr)) {
      errors.push(`Forbidden token "${name}" is not allowed`);
    }
  }
  if (errors.length > 0) return { valid: false, errors };

  let ast;
  try {
    ast = jsep(expr);
  } catch (e) {
    return { valid: false, errors: [`Parse error: ${e.message}`] };
  }

  walk(ast, {
    enter(node) {
      // Whitelist node type first
      if (!ALLOWED_NODE_TYPES.includes(node.type)) {
        errors.push(`Unsupported syntax: ${node.type}`);
        return;
      }

      switch (node.type) {
        case 'BinaryExpression':
          if (!ALLOWED_BINARY_OPS.includes(node.operator)) {
            errors.push(`Unsupported binary operator "${node.operator}"`);
          }
          break;

        case 'UnaryExpression':
          if (node.operator === '+') {
            errors.push(`Unary "+" is not allowed (write the value without the sign)`);
          } else if (!ALLOWED_UNARY_OPS.includes(node.operator)) {
            errors.push(`Unsupported unary operator "${node.operator}"`);
          } else if (
            node.operator === '-' &&
            node.argument &&
            node.argument.type === 'Literal' &&
            node.argument.value === 0
          ) {
            errors.push(`Negative zero "-0" is not allowed (write "0" instead)`);
          }
          break;

        case 'Identifier':
          if (!IDENTIFIER_REGEX.test(node.name)) {
            errors.push(`Invalid variable name "${node.name}" (must match ${IDENTIFIER_REGEX})`);
          }
          break;

        case 'Literal':
          if (typeof node.value !== 'number') {
            errors.push(`Literal must be a number, got ${typeof node.value}`);
          } else if (!/^\d+$/.test(node.raw)) {
            // Only plain non-negative integer literals are allowed
            // (rejects 1.5, 1e10, 0xff, etc. by checking raw text)
            errors.push(`Number must be a non-negative integer, got "${node.raw}"`);
          }
          break;
      }
    },
  });

  return errors.length === 0
    ? { valid: true, errors: [], ast }
    : { valid: false, errors };
}
