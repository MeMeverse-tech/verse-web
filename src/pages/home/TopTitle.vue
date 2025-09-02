<template>
  <div class="toptitle-section">
    <h2 class="title">
    	<p>The NASDAQ</p>
    	<p>of Cultural Assets</p>
    </h2>
    <div class="guide-meme"></div>
  </div>
</template>
<script setup lang="ts"></script>

<style scoped lang="scss">
.toptitle-section {
	display: flex;
	justify-content: space-between;
	height: 595px;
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
	}
}	
</style>
