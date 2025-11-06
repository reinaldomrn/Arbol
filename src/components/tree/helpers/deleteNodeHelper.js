export const deleteNodeHelper = (tree, nodeId) => {
  const removeRecursive = (nodes) => {
    for (let i = nodes.length - 1; i >= 0; i--) {
      if (nodes[i].id === nodeId) {
        nodes.splice(i, 1);
        return true;
      }
      if (nodes[i].children && removeRecursive(nodes[i].children)) {
        return true;
      }
    }
    return false;
  };

  return removeRecursive(tree);
};
