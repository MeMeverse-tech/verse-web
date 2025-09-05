<template>
  <div class="voting-container">
    <div class="voting-hd">
      <div class="voting-title">
        <h2>Vote for Hottest meme</h2>
        <router-link class="meme-create-btn" :to="{ name: 'MemeCreate' }">
          <img src="@/assets/images/meme-create-btn.png"/>
        </router-link>
      </div>
      <SwiperTopMeme/>
    </div>
    <div class="voting-bd">
      <RankingTopMeme/>
      <MemeList/>
    </div>
  </div>
</template>

<script setup lang="ts">
import SwiperTopMeme from './views/SwiperTopMeme.vue';
import RankingTopMeme from './views/RankingTopMeme.vue';
import MemeList from './views/MemeList.vue';
</script>

<style scoped lang="scss">
.voting-container {
  width: 1216px;
  margin: 0 auto;
}
.voting-hd {
  height: 390px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 33px;
  background: url('@/assets/images/voting-deck-bottom.png') no-repeat center 247px;
  background-size: 1338px 112px;
  h2 {
    width: 392px;
    height: 143px;
    background: url('@/assets/images/meme-title.png') no-repeat center center;
    background-size: 100% 100%;
    position: relative;
    margin-left: 25px;
    &:after {
      content: '';
      display: block;
      position: absolute;
      height: 186px;
      width: 265px;
      right: -80px;
      top: -8px;
      background: url('@/assets/images/meme-ufo.png') no-repeat center center;
      background-size: 100% 100%;
    }
  }
  .meme-create-btn {
    display: block;
    width: 474px;
    height: 88px;
    img {
      width: 100%;
      height: 100%;
    }
  }
}

.voting-bd {
  display: flex;
  flex-direction: column;
  gap: 64px;
}
  
</style>
