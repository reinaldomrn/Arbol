
export const insertChildByField = (nodes, field, value, newChild) => {
  for (const node of nodes) {
    if (node[field] === value) {
      if (!node.children) node.children = [];
      node.children.push(newChild);
      return true;
    }
    if (node.children) {
      const inserted = insertChildByField(
        node.children,
        field,
        value,
        newChild
      );
      if (inserted) return true;
    }
  }
  return false;
};