<template>
  <div class="container">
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
.container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.header {
  height: 60px;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.content {
  flex: 1;
  padding: 20px;
  overflow: auto;
}

.footer {
  height: 80px;
  background: #f5f5f5;
  padding: 20px;
}
</style>
