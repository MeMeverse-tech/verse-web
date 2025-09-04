<script setup lang="ts">
const onSubmit = () => {}
</script>
<template>
  <div class="meme-detail-box flex-col relative">
    <img
      src="@/assets/images/meme-detail-heat-bg.png"
      alt=""
      class="absolute top-0 right-0 sm:w-[220px] sm:h-[220px]"
    />
    <div class="absolute top-6 right-6">
      <svg-icon icon-class="info24" style="width: 24px; height: 24px" />
    </div>
    <img src="@/assets/images/meme-detail-heat-title.png" alt="" width="418px" height="88px" />
    <div
      class="flex justify-center items-center gap-1 bg-gradient-to-br sm:h-[52px] from-[#FCC819] to-[#FF62EF] rounded-full"
    >
      <img src="@/assets/images/hot16-yellow.png" class="w-4 h-4" />
      <span class="text-black text-base font-black">Help CZB's heat !</span>
    </div>
    <div class="flex justify-center items-center gap-2 w-full">
      <div class="flex items-center border border-[#FDC91A] px-4 rounded-full h-[42px] grow">
        <input class="border-none outline-none text-[14px]" placeholder="Enter x link" />
      </div>
      <div class="flex justify-center items-center h-[42px] rounded-full bg-[#FDC91A] px-[20px]">
        <span class="text-black">Submit</span>
      </div>
    </div>
  </div>
</template>
