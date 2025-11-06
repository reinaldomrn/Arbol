<script setup>
  import { onMounted, inject, ref } from 'vue';
  import SelectorLanguage from '../components/SelectorLanguage.vue'
  import Node from '../components/Node.vue';


  const treeStore = inject('treeStore')
  const lenguage = ref('en_US')

  onMounted(async () => {
    await treeStore.getNodes();
  })

</script>

<template>
  <div class="min-w-[300px] w-fit p-4 bg-white ">
    <selector-language v-model="lenguage"/>
    <ul class="ml-6 space-y-2">
      <node v-for="item in treeStore.tree.value" :key="item.id" :node="item" @addNewNode="treeStore.handleAddNewNode($event)" />
    </ul>
  </div>


</template>