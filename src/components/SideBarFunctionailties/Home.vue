
<!--
This home vue isn't supposed to be like this but 
for prototype sake , i will leave it this way
there is supposed to be no logic here, but 
prototype and illustrations will be imported 
as another component.
-->

<template>
<div class="container">

<div class="header">
<h3><span class="i">I</span>llustrations</h3>
<button class="headerBtn"><span class="i">I</span>llustrate +</button>
</div>

<div class="header-grid">
<div></div>
<div></div>
<div></div>
<div></div>
<div></div>
<div></div>
</div>

<div class="header prototypes">
<h3><span class="i"></span>Prototypes</h3>
<button class="headerBtn prototypeBtn">Prototype +</button>

</div> 

<div class="prototype-grid">
    <div></div>
      <div></div>
        <div></div>
          <div></div>
</div>

</div>

</template>


<style scoped>
.i{
    font-family:   Calibri,  sans-serif;
}
.container{
    margin-top:8%;
    margin-bottom:120px;
    margin-left:20%;
    width:100%;
    color:white;
    height:100vh;
    display:flex;
    flex-direction: column;
}
.header{
    display:flex;
    justify-content: space-between;
    align-items: center;
    margin:0 5%;
}
.header h3{
    font-size:30px;
    font-weight: lighter;
}
.headerBtn{
    padding:12px 24px;
    border-radius:10px;
    
    border:none;
    color:white;
    background-color:#005884;
}
.headerBtn:hover{
    cursor:pointer;
}

.header-grid{
    display:grid;
    margin:0 5%;
    margin-top:20px;
    grid-auto-rows: 150px;
    grid-template-columns: repeat(5,1fr);
}
.header-grid div{
    background: rgb(50, 50, 50);
  margin:10px;
  border-radius:5px;
}
.header-grid div:nth-child(2){
    grid-column: span 2;
}
.header-grid div:nth-child(3){
     grid-row: span 2;
}
.header-grid div:nth-child(5){
     grid-column: span 3;
}
.header h3{
    letter-spacing: 1px;
}
.prototypes{
margin-top:20px ;
margin-bottom:20px;
}
.prototypeBtn{
    background: #981618;
}
.prototype-grid{
    display:grid;
    gap:20px;
    margin-top:20px;
    margin-left: 5%;
    margin-right:5%;
     grid-auto-rows: 150px;
    grid-template-columns: repeat(4,1fr);
}
.prototype-grid div{
    background:rgb(50, 50, 50);
    border-radius:5px;
}
</style>