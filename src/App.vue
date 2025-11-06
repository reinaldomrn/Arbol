<script setup>
  import { provide } from 'vue';
  import Tree from './components/tree/views/Tree.vue';
  import Loading from './shared/components/Loading.vue';
  import { useTreeStore } from './shared/stores/TreeStore';

  const treeStore = useTreeStore()
  provide('treeStore', treeStore)
</script>

<template>
  <loading />
  <Tree />
</template>
