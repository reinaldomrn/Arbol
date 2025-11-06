export const deleteChildren = (nodes, id) => {
  for (const node of nodes) {
    if (node['id'] === id) {
      node.children = []
      return true;
    }
    if (node.children) {
      const deleted = deleteChildren(node.children, id);
      if (deleted) return true;
    }
  }
  return false;
};
