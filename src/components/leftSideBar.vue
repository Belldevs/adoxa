<template>
  <div class="container">
    <div class="upper-container">
      <SidebarItem
        v-for="(item, index) in upperItems"
        :key="index"
        :icon="item.icon"
        :label="item.label"
        :active="activeIndex === index"
        @activate="$emit('update-active', index)"
      />
    </div>

    <div class="lower-container">
      <SidebarItem
        :icon="lowerItem.icon"
        :label="lowerItem.label"
        :active="activeIndex === upperItems.length"  
        @activate="$emit('update-active', upperItems.length)"
      />
    </div>

  </div>
  
</template>

<script setup>
import { ref } from 'vue'
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  activeIndex: Number
})

const emit = defineEmits(['update-active']);
const upperItems = [
  { icon: '/assets/images/home-48.png', label: 'Home' },
  { icon: '/assets/images/binoculars.png', label: 'Explore' },
   { icon: '/assets/images/binoculars.png', label: 'Feed' },
  { icon: '/assets/images/community.png', label: 'Community' },
  { icon: '/assets/images/library.png', label: 'Library' },
  { icon: '/assets/images/notification-128.png', label: 'Notifications' },
]

const lowerItem = { icon: '/assets/images/user.png', label: 'Profile' }

</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

div {
  color: white;
}

.container {
  width: 20%;
  display: flex;
position:fixed;
  flex-direction: column;
  height: 100vh;
  background-color: #161515;
  justify-content: space-between;
  border-right: 0.5px inset #3b3b3b;
}

.upper-container {
  padding: 30px 0 0 0;
}

.lower-container {
  padding: 30px 0 20px 0;
}
</style>
