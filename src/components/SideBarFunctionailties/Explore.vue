<template>
  <div class="container">
    <div class="category">
      <div class="category-header">
        <h1>Browse by Category</h1>
      </div>
      <div class="category-body">
        <div
          v-for="(cat, i) in categories"
          :key="i"
          class="category1"
          @click="onCategoryClick(cat.name)"
        >
          <img :src="cat.img" :alt="cat.name" />
          <h3>{{ cat.name }}</h3>
        </div>
      </div>
    </div>

    <div class="mansonry">
      <div class="mansonry-header">
        <h1> Explore <span class="logo">Ideas</span>  </h1>
      </div>

     <div class="mansonry-body">
  <div
    class="item"
    v-for="(item, i) in masonryItems"
    :key="'item-'+i"
  >
    <div class="thumbnail"></div>
    <div class="info">
      <h4 class="title" v-html="item.content"></h4>

<div class="personal">
<img src="/assets/images/user.png" alt="User's profile">
    <p class="meta" v-html="item.username"> </p><br/>
</div>
        <p class="meta-text meta">1.2K views  - 4 hours ago </p>
      
    </div>
  </div>
</div>



    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";

const categories = [
  {
    name: "Genetics",
    img: "/assets/images/biochemistry.jpg",
  },
  {
    name: "Industrial Chemistry",
    img: "/assets/images/industrialchem.jpg",
  },
  {
    name: "Green Energy",
    img: "/assets/images/green-chemistry.jpeg",
  },
  {
    name: "Nuclear Chemistry",
    img: "/assets/images/nuclear-chemistry.jpeg",
  },
  {
    name: "Electrochemistry",
    img: "/assets/images/electro-chemistry.jpg",
  },
  {
    name: "Inorganic Chemistry",
    img: "/assets/images/inorganic-chemistry.jpg",
  },
  {
    name: "Polymerism",
    img: "/assets/images/polymer.jpg",
  },
  {
    name: "Allotropy",
    img: "/assets/images/allotropy.jpeg",
  },
  {
    name: "Pharmachemistry",
    img: "/assets/images/pharmachemistry.jpg",
  },
  {
    name: "Spectroscopy",
    img: "/assets/images/spectroscopy.jpeg",
  },
];

// Masonry items (example content with variable height)
const masonryItems = [
  { content: "Fountain Experiment", username:"Dr Mcaffe",image:'/assets/images/pharmachemistry.jpg' },
  { content: "Electrolysis of Brine",username:"Benjamin Franklin" ,image:'/assets/images/pharmachemistry.jpg'},
  {content:"Hoffman's Voltameter",username:"Dominic Bello",image:'/assets/images/pharmachemistry.jpg'},
  { content: "Test for Hydrogen",username:"Hussein Yu",image:'/assets/images/pharmachemistry.jpg' },
  {content:"Electrolysis of Copper" ,username:"Xiaoming Yu",image:'/assets/images/pharmachemistry.jpg'},
  { content: "Test for Oxygen",username:"Zhang Wang",image:'/assets/images/pharmachemistry.jpg' },
  { content: "Fractional Distillation of Crude Oil",username:" Zhao Li",image:'/assets/images/pharmachemistry.jpg' },
  {content:"Contact Process",username:"Huang Chen",image:'/assets/images/pharmachemistry.jpg'},
  {content:"Bosch Process",username:"Xiu Zihan",image:'/assets/images/pharmachemistry.jpg'},
  {content:"Haber Process",username:"Ada Baraki",image:'/assets/images/pharmachemistry.jpg'},
];

// Reactive number of columns, responsive to window size

function updateColumnCount() {
  const w = window.innerWidth;
}

onMounted(() => {
  updateColumnCount();
  window.addEventListener("resize", updateColumnCount);
});
onBeforeUnmount(() => {
  window.removeEventListener("resize", updateColumnCount);
});

function onCategoryClick(name) {
  alert(`Clicked category: ${name}`);
}
</script>

<style scoped>
.container {
  margin-left: 20%;
  color: white;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #111;
}
.container h1 {
  font-weight: 500;
}
.category {
  margin: 7.5% 0 0 2.5%;
}
.category-header {
  margin-bottom: 30px;
}
.category-body {
  display: flex;
  flex-wrap: wrap;
}
.category1 {
  position: relative;
  width: 200px;
  display: flex;
  cursor: pointer;
  align-items: center;
  justify-content: center;
  margin: 7.5px;
  text-align: center;
  height: 150px;
}
.category1 img {
  width: 100%;
  height: 100%;
  opacity: 90%;
  object-fit: cover;
  border-radius: 10px;
}
.category1 img:hover {
  opacity: 75%;
}
.category1 h3 {
  position: absolute;
  font-weight: 700;
  color: white;
}

.mansonry-header {
  margin: 40px 20px 30px 20px;
}
.mansonry-body {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding: 0 20px 20px;
  justify-content: flex-start;
}

.item {
  width: 300px;
  background: #171717;
  color: white;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 2px 8px rgb(0 0 0 / 0.2);
  cursor: pointer;
}

.thumbnail {
  height: 170px;
  background-image: url('/assets/images/polymer.jpg');
  background-size: cover;
  background-position: center;
}

.info {
  padding: 20px 12px;
}

.title {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 5px;
}

.meta {
  font-size: 0.85rem;
  padding:2.5px 0;
  color: #aaa;
}
.personal{
    display:flex;
    align-items: center;
}
.personal img{
    margin:0 2.5px 0 0;
    height:14px;
    width:14px;
    border-radius: 50%;
}
.logo{
     font-weight: bold;
  background-image: linear-gradient(90deg, #ff54bb, #817dff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>
