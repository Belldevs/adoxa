<template>
  <div 
    :class="['content', { active }]"
    @click="$emit('activate')"
  >
    <img :src="icon" :alt="label + ' icon'" />
    {{ label }}
  </div>
</template>

<script setup>
defineProps({
  icon: String,
  label: String,
  active: Boolean
})
</script>

<style scoped>
.content {
  display: flex;
  flex-direction: row;
  align-items: center;
  border-radius: 10px;
  opacity:50%;
  padding: 20px;
  cursor: pointer;
  user-select: none;
}

.content img {
  height: 18px;
  width: 18px;
  margin-right: 30px;
}

.content:hover {
  background-color: #262626;
  transition:.2s linear;
}

.active {
  background-color: #212121; 
  
  opacity:100%;/* or your preferred active color */
}
</style>
