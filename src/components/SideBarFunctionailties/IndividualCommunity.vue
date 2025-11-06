<template>
    <div class="container">
<div class="community-page">
    <!-- Back button -->
    <button class="back-button" @click="goBack">← Back</button>
    
    <!-- Main content -->
    <div class="community-content">
      <h1>The Beautiful Art of Photomontage with Katrina Yu</h1>
      
      <div class="article-list">
        <div class="article-item">5 things I learned during my year-long photography adventure</div>
        <div class="article-item">How D. Victor project kicked me out of my comfort zone</div>
        <div class="article-item">Vacation photos - why you should take fewer of them</div>
        
        <div class="author-info">
          <span>1) by Powell Kadyza</span>
          <span>2) by Powell Kadyza</span>
          <span>3) by Powell Kadyza</span>
        </div>
      </div>
      
      <hr class="divider">
      
      <h2>Discussions & Articles</h2>
      
      <div class="view-all">
        <a href="#">View all SSA discussions</a>
      </div>
      
      <div class="discussion-list">
        <div class="discussion-item">
          <strong>Photo correlations</strong>
          <div class="authors">Klein Tomaszewska, Jakovaga Zekselist</div>
        </div>
        
        <div class="discussion-item">
          <div>The only thing worse than being a GWC is being a GWoC. Guy without a Camera</div>
          <div class="author-comment">pensa: Jakovaga Zekselist</div>
        </div>
        
        <div class="discussion-item">
          <div>Lightcoon - Server NAS</div>
          <div class="author-comment">Tomasz Fama: Jakovaga Zekselist</div>
        </div>
        
        <div class="discussion-item">
          <strong>KORSAN1000</strong>
          <div class="authors">Kolesij Korzan: Jakovaga Zekselist, Nekedokam</div>
        </div>
        
        <div class="discussion-item">
          <div>How to build and write a photographer resumé?</div>
        </div>
      </div>
      
      <h2>Top Streaks</h2>
      <div class="streak-description">Take zero position points on consecutive days to earn your streak.</div>
      
      <div class="streak-list">
        <div class="streak-item" v-for="(streak, index) in streaks" :key="index">
          <input type="checkbox" :checked="streak.completed" :id="'streak-' + index">
          <label :for="'streak-' + index">{{ streak.name }}</label>
          <span class="streak-value">{{ streak.value }}</span>
        </div>
      </div>
    </div>
  </div>
    </div>
  
</template>

<script>
export default {
  name: 'IndividualCommunity',
  data() {
    return {
      streaks: [
        { name: 'Powell Kadyza', value: '0.1322', completed: false },
        { name: 'apeleszka bladzik', value: '0.1331', completed: true },
        { name: 'Ian Prince', value: '0.1236', completed: true },
        { name: 'noan', value: '0.1041', completed: true },
        { name: 'Kolesij Korzan', value: '0.1020', completed: true },
        { name: 'tiga', value: '0.99%', completed: true },
        { name: 'Ron Dadso', value: '0.95%', completed: true },
        { name: 'Artur Lobocki', value: '0.95%', completed: true },
        { name: 'Mariusz Rogakowski', value: '0.97%', completed: true }
      ]
    }
  },
  methods: {
    goBack() {
      // This will take the user back to the previous page in history
      this.$router.go(-1);
      
      // Alternatively, if you want to route to a specific path:
      // this.$router.push('/previous-route');
    }
  }
}
</script>

<style scoped>
.container{
    margin-left:20%;
}
.community-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
  color: #333;
}

.back-button {
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  color: #0066cc;
  padding: 5px 10px;
  margin-bottom: 20px;
}

.back-button:hover {
  text-decoration: underline;
}

.community-content h1 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #222;
}

.community-content h2 {
  font-size: 20px;
  margin: 25px 0 15px;
  color: #222;
}

.article-list {
  margin-bottom: 30px;
}

.article-item {
  margin-bottom: 10px;
  font-size: 16px;
  line-height: 1.5;
}

.author-info {
  margin-top: 15px;
  font-size: 14px;
  color: #666;
}

.author-info span {
  display: block;
  margin-bottom: 5px;
}

.divider {
  border: 0;
  height: 1px;
  background: #ddd;
  margin: 30px 0;
}

.view-all {
  margin-bottom: 20px;
}

.view-all a {
  color: #0066cc;
  text-decoration: none;
}

.view-all a:hover {
  text-decoration: underline;
}

.discussion-list {
  margin-bottom: 30px;
}

.discussion-item {
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}

.discussion-item:last-child {
  border-bottom: none;
}

.authors, .author-comment {
  font-size: 14px;
  color: #666;
  margin-top: 5px;
}

.streak-description {
  font-size: 14px;
  color: #666;
  margin-bottom: 15px;
}

.streak-list {
  margin-bottom: 30px;
}

.streak-item {
  display: flex;
  align-items: center;
  padding: 8px 0;
}

.streak-item input[type="checkbox"] {
  margin-right: 10px;
}

.streak-item label {
  flex-grow: 1;
}

.streak-value {
  color: #666;
  font-family: monospace;
}
</style>