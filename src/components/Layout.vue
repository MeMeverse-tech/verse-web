<template>
  <div class="app-container" :data-page="currentPage">
    <header class="header">
      <!-- 头部内容 -->
      <slot name="header"></slot>
    </header>

    <main class="content">
      <!-- 主体内容 -->
      <slot></slot>
    </main>

    <footer class="footer">
      <!-- 底部内容 -->
      <slot name="footer"></slot>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import { computed } from 'vue';

const route = useRoute();
const currentPage = computed(() => {
  return route?.name?.toLocaleLowerCase() || 'page';
});

</script>

<style scoped lang="scss">
.app-container {
  display: flex;
  background: #111111;
  flex-direction: column;
  justify-content: space-between;
  min-height: 100vh;
  &[data-page="home"] {
    background-image: url('@/assets/images/home-stars.png');
    background-repeat: no-repeat;
    background-size: 2000px 800px;
    background-position: center top;
  }
  &[data-page="voting"] {
    background-image: url('@/assets/images/voting-deck-top.png');
    background-repeat: no-repeat;
    background-size: 1338px 150px;
    background-position: center top;
  }
}

.header {
  position: sticky;
  top: 0;
  left: 0;
  background-color: rgba(32, 32, 32, 0.8);
  backdrop-filter: blur(40px);
  border-radius: 24px;
  min-height: 84px;
  margin: 16px 16px 0;
  z-index: 10;
}

.content {
  flex: 1 1 0%;
  overflow: auto;
}

.footer {
  display: flex;
  justify-content: center;
  margin: 32px auto 0;
  background: rgba(255, 255, 255, 0.04);
  width: 100%;
}
</style>
