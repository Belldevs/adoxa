import { createApp } from 'vue';
import {createRouter, createWebHistory} from 'vue-router';

import App from './App.vue'
import leftSideBar from './components/leftSideBar.vue';
import Community from './components/SideBarFunctionailties/Community.vue';
import Home from './components/SideBarFunctionailties/Home.vue';
import Explore from './components/SideBarFunctionailties/Explore.vue';
import Library from './components/SideBarFunctionailties/Library.vue';
import Notifications from './components/SideBarFunctionailties/Notifications.vue';
import Profile from './components/SideBarFunctionailties/Profile.vue';
import SideBarItem from './components/SideBarItem.vue';

import Feed from './components/SideBarFunctionailties/Feed.vue';
import IndividualCommunity from './components/SideBarFunctionailties/IndividualCommunity.vue';




//Initialization of vue routes ends

//iNitializing views
const app = createApp(App);
app.component('Home', Home)
app.component('Community', Community);
app.component('Feed',Feed);
app.component('Explore', Explore);
app.component('IndividualCommunity', IndividualCommunity)
app.component('Library',Library);
app.component('Notifications', Notifications);
app.component('Profile', Profile);
app.component('nav-left', leftSideBar);
app.component('SidebarItem', SideBarItem);
//View initialization ends


app.mount('#app');
