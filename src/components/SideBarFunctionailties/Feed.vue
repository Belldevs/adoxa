<template>
    <div class="container">
<div class="feed-section">
    <div v-for="post in posts" :key="post.id" class="post">
      <!-- Post Header -->
      <div class="post-header">
        <img :src="post.avatar" class="avatar" alt="avatar" />
        <div>
          <h4 class="author-name">{{ post.name }}</h4>
          <p class="location-time">{{ post.location }} · {{ post.time }}</p>
        </div>
      </div>

      <!-- Post Text -->
      <div class="post-text">
        <span v-if="post.text.length <= maxChars">
          {{ post.text }}
        </span>
        <span v-else>
          {{ post.expanded ? post.text : post.text.slice(0, maxChars) + '...' }}
          <button class="see-more-button" @click="toggleExpand(post)">
            {{ post.expanded ? 'See less' : 'See more' }}
          </button>
        </span>
      </div>

      <!-- Post Images -->
      <div class="image-grid" v-if="post.images.length">
        <div
          v-for="(img, idx) in post.images"
          :key="idx"
          class="image-wrapper"
        >
          <img
            :src="img"
            class="post-image"
            :class="{ 'video-image': post.videoIndexes?.includes(idx) }"
          />
          <div
            v-if="post.videoIndexes?.includes(idx)"
            class="video-icon"
          >
            ▶
          </div>
        </div>
      </div>

      <!-- Post Footer -->
      <div class="post-footer">
        <div>{{ post.likes }} Likes</div>
        <div>{{ post.comments }} Comments</div>
      </div>
    </div>
  </div>
    </div>
  
</template>

<script>
export default {
  name: 'Feed',
  data() {
    return {
      maxChars: 150,
      posts: [
        {
          id: 1,
          name: 'Ray Hammond',
          avatar: 'https://randomuser.me/api/portraits/men/11.jpg',
          location: 'Cape Canaveral, USA',
          time: '2d',
          text: 'Here’s a shot of the incredible Falcon 9 launch I witnessed last weekend. The power and sound were unforgettable!',
          images: ['https://i0.wp.com/spacenews.com/wp-content/uploads/2016/01/f9stage-jan2016-2.jpg?fit=1200%2C688&quality=89&ssl=1',
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmgriWT62BRh-YsATns7QC97VRj0S1K3N00g&s'
          ],
          likes: '845K',
          comments: '19.2K',
          expanded: false,
        },
        {
          id: 2,
          name: 'Alice Monroe',
          avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
          location: 'Houston, Texas',
          time: '3d',
          text: 'Apollo 11 changed how we view our place in the universe. Still inspired by the sheer ambition.',
          images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTM4iTONP-pmHNGx_8lE-9Y73RfL0_ffW7ebA&s',
            'https://i.guim.co.uk/img/media/dfeac5454b1940f2c05fa4926d48898caefb448f/629_155_3089_1854/master/3089.jpg?width=1200&quality=85&auto=format&fit=max&s=5d9ac5ce2250c878ea2a1b56459de3db'
          ],
          likes: 1250,
          comments: 34,
          expanded: false,
        },
        {
          id: 3,
          name: 'Dr. Kelvin White',
          avatar: 'https://randomuser.me/api/portraits/men/30.jpg',
          location: 'Pasadena, CA',
          time: '1d',
          text: 'Just got back from JPL — and I can say this: the NASA legacy is not just a logo, it’s a mindset.',
          images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDGHmZEVbSVOQPmew4enfIV__SQf2EuBlhkA&s',
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSml3EP49AgiSVeI7wvPZZXcZS3TzlobBmOMQ&s'
          ],
          likes: 980,
          comments: 27,
          expanded: false,
        },
        {
          id: 4,
          name: 'Tina Keller',
          avatar: 'https://randomuser.me/api/portraits/women/38.jpg',
          location: 'Boca Chica, TX',
          time: '6h',
          text: 'Caught this stunning photo of a Falcon Heavy launch at dusk. The ground shook — best moment of my year.',
          images: [
            'https://cdn.mos.cms.futurecdn.net/fnfyE7cDwV9JWCopNK8Ycb-1200-80.jpg',
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEADLEF54QRGg4YplIh2uRJ_6KoYzD_zNxLw&s'
          ],
          videoIndexes: [1],
          likes: 1340,
          comments: 43,
          expanded: false,
        },
        {
          id: 5,
          name: 'Mark Jensen',
          avatar: 'https://randomuser.me/api/portraits/men/14.jpg',
          location: 'International Space Station',
          time: '5d',
          text: 'Working alongside astronauts is surreal. This image captures the calm before a spacewalk.',
          images: ['https://cdn.britannica.com/89/102389-050-DAD674EF/Robert-L-Satcher-Jr-aircraft-training-KC-135-Oct-13-2004.jpg',
            'https://media.sciencephoto.com/image/s5100155/800wm'
          ],
          likes: 1502,
          comments: 67,
          expanded: false,
        },
        {
          id: 6,
          name: 'Lydia March',
          avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
          location: 'Berlin, Germany',
          time: '4d',
          text: 'My students built a working water-propelled rocket this week. Homemade but mighty!',
          images: ['https://c8.alamy.com/comp/C4N085/a-rocketeer-shows-of-his-homemade-rocket-launch-at-an-amateur-rocket-C4N085.jpg', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbga0L-9PrBxWIxJ_SNza0DrxGuveRnsQ_cRBHSAdh-4qqsN19UOKoKKD3N39eOI86yfY&usqp=CAU'],
          likes: 410,
          comments: 12,
          expanded: false,
        },
        {
          id: 7,
          name: 'Prof. Anita Rao',
          avatar: 'https://randomuser.me/api/portraits/women/11.jpg',
          location: 'Mumbai, India',
          time: '3d',
          text: 'ISRO’s upcoming missions are a dream come true for science education across the country!',
          images: ['https://cdn.thewire.in/wp-content/uploads/2019/07/15075224/isro-gslv-chandrayaan-2.jpg','https://static.theprint.in/wp-content/uploads/2019/11/ISRO-tt.jpg'],
          likes: 896,
          comments: 31,
          expanded: false,
        },
        {
          id: 8,
          name: 'Sam Ryder',
          avatar: 'https://randomuser.me/api/portraits/men/99.jpg',
          location: 'Tokyo, Japan',
          time: '7d',
          text: 'Rockets, robotics, and resilience. This photo captures my team’s satellite deployment test!',
          images: [
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_KJxs6E2esF0HmDLLdxmpQapB5taYUEVdaQ&s',
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcYN9ZuOb820KYd-9WZRmmB4KmKEYFUZUx2w&s'
          ],
          videoIndexes: [0],
          likes: 789,
          comments: 22,
          expanded: false,
        },
        {
          id: 9,
          name: 'Carla Diaz',
          avatar: 'https://randomuser.me/api/portraits/women/52.jpg',
          location: 'Canberra, Australia',
          time: '1w',
          text: 'This image of astronauts prepping before re-entry gives me goosebumps every time.',
          images: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLfwpb_NoB1ZTIAtUfun04w3R5qv-nYK1E8g&s', 'https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2205241877-20250318233013976-20250318233049322.jpg?q=w_1110,c_fill'],
          likes: 615,
          comments: 18,
          expanded: false,
        },
        {
          id: 10,
          name: 'Leo Martins',
          avatar: 'https://randomuser.me/api/portraits/men/41.jpg',
          location: 'São Paulo, Brazil',
          time: '8h',
          text: 'Space exploration isn’t just for the big nations. South America is coming!',
          images: ['https://www.sciencefriday.com/wp-content/uploads/2024/06/ALMA-15.jpg'],
          likes: 533,
          comments: 15,
          expanded: false,
        }
      ]
    }
  },
  methods: {
    toggleExpand(post) {
      post.expanded = !post.expanded;
    }
  }
}
</script>

<style scoped>
.container{
    margin-left:20%;
    display:flex;
    justify-content: center;
    width:100%;
    background-color:rgba(255, 255, 255, 0);
}
.feed-section {
  padding: 16px;
  max-width: 720px;
  margin: 0 auto;
  background-color: #ffffff;
  
}

.post {
  background-color: #ffffff;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 24px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
}

.post-header {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin-right: 12px;
}

.author-name {
  font-size: 16px;
  font-weight: 600;
  margin: 0;
}

.location-time {
  font-size: 13px;
  color: #666666;
  margin: 2px 0 0;
}

.post-text {
  font-size: 15px;
  color: #333333;
  margin-bottom: 12px;
}

.see-more-button {
  background: none;
  border: none;
  color: #007bff;
  cursor: pointer;
  font-size: 20px;
  padding-left: 4px;
}

.image-grid {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.image-wrapper {
  position: relative;
  flex: 1;
  height: 340px;
  border-radius: 6px;
  overflow: hidden;
}

.post-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  aspect-ratio: 4 / 3;
  display: block;
}

.video-image {
  opacity: 0.75;
}

.video-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 36px;
  color: black;
  opacity: 0.85;
  pointer-events: none;
}

.post-footer {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #888888;
}
</style>
