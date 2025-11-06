<template>
    <div class="container">
 <div class="community-wrapper">
    <!-- Header Section -->
    <div class="community-header">
      <h1 class="community-title">Communities</h1>
      <div class="filters">
        <input
          v-model="search"
          type="text"
          placeholder="Community Name"
          class="input"
        />
        <select v-model="category" class="input">
          <option value="All">All</option>
          <option value="News">News</option>
          <option value="Updates">Updates</option>
        </select>
        <input
          v-model="date"
          type="date"
          class="input"
        />
      
      </div>
      <div class="create-container">
<a class="create"> Create + </a>
      </div>
        
    </div>

    <!-- Cards Grid -->
    <div class="card-grid">
      <div
        v-for="(post, index) in filteredPosts"
        :key="index"
        class="card"
      >
        <!-- Image -->
        <div class="card-image-wrapper">
          <img :src="post.image" class="card-image" alt="Post Image" @click="gotoIndividualCommunity" />
          <div class="card-stats">👥{{ post.views }} &nbsp; </div>
        </div>

        <!-- Content -->
        <div class="card-body">
          <h2 class="card-title">{{ post.title }}</h2>
          <div class="card-footer">
            <img :src="post.avatar" class="avatar" alt="Avatar" />
            <span class="author">{{ post.author }}</span>
            <span class="date">• {{ post.date }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="footer-text">10/40 items</div>
  </div>
    </div>
 
</template>

<script>
export default {
  data() {
    return {
      search: '',
      category: 'All',
      date: '',
      posts: [
        {
          title: "Havard University Anatomy Club",
          author: "Hung Thinh Nguyen",
          avatar: "https://randomuser.me/api/portraits/men/32.jpg",
          date: "2021-11-05",
          views: '103K',
          comments: 34,
          image: "https://images.seeklogo.com/logo-png/25/1/harvard-university-logo-png_seeklogo-258835.png",
        },
        {
          title: "MIT Cancer Research Group",
          author: "Long Truong",
          avatar: "https://randomuser.me/api/portraits/men/45.jpg",
          date: "2021-11-05",
          views: '115K',
          comments: 34,
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr5nkhcs0lu3r9RU-FyFk-6A766W9ncxCSV0kXCYCHMoT5Bog24lXIjktrWklrDceUkmc&usqp=CAU",
        },
        {
          title: "Waterloo Green Energy Team",
          author: "Linh Pham",
          avatar: "https://randomuser.me/api/portraits/women/52.jpg",
          date: "2021-11-05",
          views: '120K',
          comments: 34,
          image: "https://uwaterloo.ca/brand/sites/ca.brand/files/styles/body-500px-wide/public/uploads/images/university-of-waterloo-vertical-logo.png?itok=9KCQdLsy",
        },
        {
          title: "Columbia University Environmental Change Group",
          author: "Trong Phu",
          avatar: "https://randomuser.me/api/portraits/men/53.jpg",
          date: "2021-11-05",
          views: '111K',
          comments: 34,
          image: "https://gimgs2.nohat.cc/thumb/f/640/columbia-university-logo-png-transparent-columbia-university-logo--comdlpng6961338.jpg",
        },
        // More posts...
      ]
    };
  },
  computed: {
    filteredPosts() {
      return this.posts.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(this.search.toLowerCase());
        const matchesCategory = this.category === 'All' || post.category === this.category;
        const matchesDate = !this.date || post.date === this.date;
        return matchesSearch && matchesCategory && matchesDate;
      });
    }
  },
  methods:{
    gotoIndividualCommunity(){
       this.$router.push('/individualCommunity');
    }
  }
};
</script>

<style scoped>
.container{
    margin-left:20%;
    width:100%;
    justify-content:center;
}
.community-wrapper {
  padding: 32px;
  width:100%;
  background-color: #111;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  min-height: 100vh;
}

.community-header {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 32px;
}

@media (min-width: 768px) {
  .community-header {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.community-title {
  font-size: 24px;
  font-weight: 600;
  color: #fff;
}

.filters {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (min-width: 768px) {
  .filters {
    flex-direction: row;
    align-items: center;
  }
}

.input {
  padding: 10px 14px;
  border: 1px solid #ccc;
  border-radius: 12px;
  font-size: 14px;
  width: 100%;
  max-width: 200px;
  background-color: white;
}

.create-post {
  padding: 2.5px 40px;
  background-color: #736950;
  color: white;
  font-weight: 600;
  border: none;
  border-radius: 12px;
  cursor: pointer;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px;
}

.card {
  background-color: white;
  border-radius: 16px;
  overflow: hidden;
  cursor:pointer;
  border: 1px solid #eee;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.04);
  transition: box-shadow 0.3s ease;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.card-image-wrapper {
  position: relative;
}

.card-image {
  width: 100%;
  height: 150px;
  object-fit: cover;
  display: block;
}

.card-stats {
  position: absolute;
  top: 8px;
  left: 8px;
  background: rgba(255, 255, 255, 0.85);
  padding: 4px 8px;
  font-size: 12px;
  border-radius: 999px;
  color: #444;
}

.card-body {
  padding: 16px;
}

.card-title {
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 10px;
  color: #333;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.card-footer {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #777;
}

.avatar {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  object-fit: cover;
}

.footer-text {
  margin-top: 32px;
  font-size: 14px;
  color: #888;
}
.create{
    background:rgb(151, 24, 24);
    color:white;
    padding:10px 25px;
    cursor: pointer;
    border-radius:20px;
}
</style>
