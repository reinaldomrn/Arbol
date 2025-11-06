import { ref } from "vue";
import { treeService } from "../../components/tree/service/treeService";
import { promiseHandler } from "../promiseHandler";
import { insertChildByField } from "../../components/tree/helpers/insertChildHelper";
import { deleteChildren } from "../../components/tree/helpers/deleteChildrenHelper";
import { deleteNodeHelper } from "../../components/tree/helpers/deleteNodeHelper";

export function useTreeStore() {
  const tree = ref([]);
  const languageTree = ref("en_US");
  const parentsIdExpanded = ref([]);
  const loading = ref(false);


  const setLanguage = (language) => {
    languageTree.value = language
  }

  const translateNode = (node) => {
    const { translation, ...newNode } = node;
    newNode.title =
      translation && translation.length > 0 ? translation[0].title : newNode.title;
      return newNode;
  }

  const countChildren = async (parent) => {
    try {
      const [response, error] = await promiseHandler({
        promise: treeService.getNodes(parent),
      });
      if (error) throw error;

      return response.data.length;
    } catch (error) {
      return -1;
    }
  };

  const getNodes = async (parent = null) => {
    try {
      const [response, error] = await promiseHandler({
        promise: treeService.getNodes(parent),
      });
      if (error) throw error;

      const data = response.data;

      if (!parent) {
        tree.value = data;
        return;
      }
      for (const child of data) {
        let newChild = child

        if(languageTree.value !== "en_US") {
          loading.value = true;
          newChild = await getNodeByIdAndLanguage(child.id)
          loading.value = false;
        }

        insertChildByField(tree.value, "id", parent, newChild);
      }
    } catch (error) {
      window.$toast.error(error.message);
    }
  }

  const handleAddNewNode = async (parentId) => {
    if (!parentsIdExpanded.value.includes(parentId)) {
      parentsIdExpanded.value.push(parentId);
      await getNodes(parentId);
      return;
    }
    deleteChildren(tree.value, parentId);
    const index = parentsIdExpanded.value.indexOf(parentId);
    if (index !== -1) {
      parentsIdExpanded.value.splice(index, 1);
    }
  }

  const addNode = async (parent) => {
    try {
      const [response, error] = await promiseHandler({
        promise: treeService.addNode({ parent, locales: [languageTree.value] }),
      });
      if (error) throw error;

      if (parentsIdExpanded.value.indexOf(parent) >= 0){
        insertChildByField(tree.value, "id", parent, translateNode(response.data));
        return;
      }
      handleAddNewNode(parent);
      window.$toast.success("Nodo agregado");
    } catch (error) {
      window.$toast.error(error.message);
    }
  }

  const deleteNode = async (idNode) => {
    try {
      const countChild = await countChildren(idNode);
      if(countChild > 0) {
        window.$toast.error('El nodo no se puede eliminar ya que es un nodo padre');
        return;
      }

      const [, error] = await promiseHandler({
        promise: treeService.deleteNode(idNode),
      });
      if (error) throw error;
      deleteNodeHelper(tree.value, idNode);
      window.$toast.success('Nodo eliminado');
    } catch (error) {
      window.$toast.error(error.message);
    }
  }

  const getNodeByIdAndLanguage = async (idNode) => {
    try {
      const [response, error] = await promiseHandler({
        promise: treeService.getNodeById(idNode, languageTree.value),
      });
      if (error) throw error;
      return translateNode(response.data);
    } catch (error) {
      window.$toast.error(error.message);
    }
  };

  const translateTree = async () => {
    const updateRecursive = async (nodes) => {
      const updatedNodes = [];
      for (const node of nodes) {
        const newNode = await getNodeByIdAndLanguage(node.id);
        if (node.children && node.children.length > 0) {
          newNode.children = await updateRecursive(node.children);
        }
        updatedNodes.push(newNode);
      }
      return updatedNodes;
    };
    loading.value = true
    tree.value = await updateRecursive(tree.value);
    loading.value = false;
  };

  return {
    setLanguage,
    tree,
    parentsIdExpanded,
    getNodes,
    handleAddNewNode,
    addNode,
    deleteNode,
    translateTree,
    loading,
  };
}
