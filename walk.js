/**
 * Generic AST walker. Recursively visits every node that has a `type` field.
 * @param {object} node - jsep AST node
 * @param {{ enter?: (node: object) => void, leave?: (node: object) => void }} visitor
 */
export function walk(node, visitor) {
  if (!node || typeof node !== 'object') return;

  if (visitor.enter) visitor.enter(node);

  for (const key of Object.keys(node)) {
    const val = node[key];
    if (Array.isArray(val)) {
      val.forEach(child => walk(child, visitor));
    } else if (val && typeof val === 'object' && typeof val.type === 'string') {
      walk(val, visitor);
    }
  }

  if (visitor.leave) visitor.leave(node);
}
