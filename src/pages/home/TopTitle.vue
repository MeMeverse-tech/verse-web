<template>
  <div class="toptitle-section">
    <h2 class="title">
    	<p>The NASDAQ</p>
    	<p>of Cultural Assets</p>
    </h2>
    <div class="guide-meme">
    	<router-link class="meme-create-btn" :to="{ name: 'MemeCreate' }"/>
    </div>
  </div>
</template>
<script setup lang="ts"></script>

<style scoped lang="scss">
.toptitle-section {
	display: flex;
	justify-content: space-between;
	height: 598px;
	position: relative;
	.title {
		position: absolute;
		left: 0;
		top: 166px;
		width: 445px;
		height: 222px;
		background: url('@/assets/images/home-title.png') no-repeat center center;
		background-size: 445px 222px;
		text-indent: -9999px;
	}
	.guide-meme {
		position: absolute;
		top: 0;
		right: -20px;
		width: 880px;
		height: 688px;
		background: url('@/assets/images/home-meme.png') no-repeat center center;
		background-size: 100% 100%;
		.meme-create-btn {
			width: 230px;
			height: 78px;
			position: absolute;
			left: 50%;
			top: 50%;
			transform: rotate3d(0, 0, 1, -16deg);
    	margin-left: -96px;
    	margin-top: -48px;
		}
	}
}	
</style>
