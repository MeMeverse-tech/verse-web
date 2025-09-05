<template>
  <div class="app-container">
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

<style scoped>
.app-container {
  display: flex;
  background: #111111;
  flex-direction: column;
  justify-content: space-between;
  min-height: 100vh;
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
