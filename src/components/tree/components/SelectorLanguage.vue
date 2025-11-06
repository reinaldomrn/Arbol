<script setup>
import { ref, onMounted, inject } from 'vue';
import { promiseHandler } from '../../../shared/promiseHandler';
import { treeService } from '../service/treeService';

  const language = ref([])
  const modelLanguage = defineModel()
  const treeStore = inject('treeStore')

  const getLanguage = async () => {
    try {
      const [response, error] = await promiseHandler({promise: treeService.getLanguage()});

      if (error) throw error;

      language.value = response.data;
    } catch (error) {
      window.$toast.error(error.message);
    }
  }

  const handlerChange = () => {
    treeStore.setLanguage(modelLanguage.value)
    treeStore.translateTree()
  }

  onMounted(async () => {
    await getLanguage();
  })

</script>

<template>
  <div class="flex items-center justify-between mb-4">
    <select v-model="modelLanguage" class="text-sm px-2 py-1 border border-gray-300 rounded bg-white" @change="handlerChange">
        <option v-for="item in language" :key="item.locale" :value="item.locale" >{{ item.label }}</option>
    </select>
  </div>
</template>