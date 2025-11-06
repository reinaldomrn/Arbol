<script setup>
import ContentNode from './ContentNode.vue';
import NodeComponent from './Node.vue';

const props = defineProps({
  node: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['addNewNode'])

const showChild = (parent) => {
  if(parent) {
    emit('addNewNode', parent)
  }
}

</script>

<template>
  <li class="p-1">
    <content-node
      :info-node="node"
      @showChild="showChild($event)"
    />
    <ul class="ml-6 space-y-2" v-if="node?.children?.length > 0">
      <NodeComponent
        v-for="item in node.children"
        :key="item.id"
        :node="item"
        @addNewNode="emit('addNewNode', $event)"
      />
    </ul>
  </li>
</template>