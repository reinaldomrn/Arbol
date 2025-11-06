<script setup>
  import { inject, toRefs } from 'vue';

  const treeStore = inject('treeStore')
  const { loading } = toRefs(treeStore)

</script>

<template>
  <div v-if="loading" class="fixed inset-0 z-50 flex items-center justify-center bg-white">
    <div class="text-2xl font-semibold text-gray-700 animate-pulse">
      Traduciendo...
    </div>
  </div>
</template>
