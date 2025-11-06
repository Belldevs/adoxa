<template>
    <div class="container">
       <nav-left   :active-index="activeIndex" @update-active="setActive" ></nav-left>
 <Home v-if=" activeIndex === 0" />
 <Explore v-else-if="activeIndex === 1"/>
 <Feed v-else-if="activeIndex === 2"/>
 <Community v-else-if="activeIndex === 3"/>
 <Profile v-else-if="activeIndex===4" />
    </div>

</template>

<script setup>
import {ref} from 'vue'

const activeIndex = ref(0)

function setActive(index) {
  activeIndex.value = index;
}
</script>

<style scoped>
.container{
    display:flex;
}
</style>