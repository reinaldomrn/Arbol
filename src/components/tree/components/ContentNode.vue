<script setup>
  import { ref, inject } from 'vue';
  const treeStore = inject('treeStore')

  const props = defineProps({
    infoNode: Object,
    locale: String
  })

  const show = ref(false)

  const emit = defineEmits(['showChild'])

  const handlerClickDelete = () => {
    treeStore.deleteNode(props.infoNode.id)
  }

  const handlerClickAdd = () => {
    treeStore.addNode(props.infoNode.id)
  }

  const showChild = () => {
    show.value = !show.value
    emit('showChild', props.infoNode.id)
  }

</script>

<template>
  <div class="flex items-center gap-2 cursor-pointer bg-gray-50 " @click="showChild" title="Ver Nodos hijos">
    <span class="text-gray-700 "> <i class="fa fa-bars"></i> {{ infoNode?.title }}</span>
    <button class="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded" @click.stop="handlerClickAdd" title="Agregar Nodo"> <i class="fa fa-plus"></i></button>
    <button class="text-xs px-2 py-0.5 bg-red-100 text-red-700 rounded" @click.stop="handlerClickDelete" title="Eliminar Nodo"><i class="fa fa-trash"></i></button>
  </div>
</template>