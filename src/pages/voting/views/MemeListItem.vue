<template>
  <div class="meme-item">
    <div class="meme-item__hd">
      <div class="image">
        <img v-if="data?.memeUrl" :src="data?.memeUrl" :alt="data?.name" />
      </div>
      <div class="info">
        <div class="symbol">{{ data?.symbol }}</div>
        <div class="name">({{ data?.name }})</div>
        <div class="creator">
          <label>created by</label>
          <span>{{ truncateInMiddle(data?.creator ?? '', 4) }}</span>
        </div>
        <div class="progress-num">
          <div class="progress">
            <label>Votes</label>
            <el-progress class="progress-vote" :percentage="10.33" :stroke-width="8" />
          </div>

          <div class="progress">
            <label>Heat</label>
            <el-progress class="progress-heat" :percentage="60.33" :stroke-width="8" />
          </div>
        </div>
      </div>
      <div class="social" v-if="showMedia">
        <a class="icon-item" target="_blank" :href="data?.twitter" v-if="data?.twitter !== ''">
          <svg-icon icon-class="meme-twitter" class="icon" />
        </a>
        <a class="icon-item" target="_blank" :href="data?.telegram" v-if="data?.telegram !== ''">
          <svg-icon icon-class="meme-telegram" class="icon" />
        </a>
        <a class="icon-item" target="_blank" :href="data?.website" v-if="data?.website !== ''">
          <svg-icon icon-class="meme-website" class="icon" />
        </a>
      </div>
    </div>
    <div v-if="$slots.footer" class="meme-item__ft">
      <slot name="footer"></slot>
    </div>
    <div v-else class="meme-item__ft">
      <MemeVoteButton v-if="data?.id" :memeId="data?.id">
        <template v-slot="{ onVote, isVoting }">
          <button class="vote-btn" @click="onVote">
            <svg-icon icon-class="vote-icon" />
            <span>Vote ({{ voteInfo.left }})</span>
          </button>
        </template>
      </MemeVoteButton>
      <button class="heat-btn" @click="onHeat">
        <svg-icon icon-class="heat-icon" />
        <span>Heat up!</span>
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
import type { Meme } from '@/const/model/meme'
import { truncateInMiddle } from '@/utils/string'
import MemeVoteButton from '@/components/MemeVoteButton.vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const { voteInfo } = useUserStore()

const props = defineProps<{
  data: Meme
  validVotes?: number
  showMedia?: boolean
}>()

const emit = defineEmits<{
  (e: 'did-vote'): void
}>()

function onHeat() {
  if (!props.data?.id) {
    return
  }
  router.push({
    path: `/meme/${props.data?.id}`,
  })
}

// 投票成功
function votedSuccess() {
  emit('did-vote')
}
</script>
<style scoped lang="scss">
.meme-item {
  position: relative;
  background-color: rgba(255, 255, 255, 0.08);
  box-shadow: 0px 4px 16px 0px rgba(45, 49, 55, 0.08);
  padding: 24px;
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  height: 242px;
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  font-size: 14px;
  color: #fff;
  transition: all 0.3s ease;
}
.meme-item__hd {
  display: flex;
  gap: 16px;
  .image {
    position: relative;
    width: 132px;
    height: 132px;
    border-radius: 8px;
    overflow: hidden;
    flex-shrink: 0;
    img {
      object-fit: cover;
      width: 100%;
      height: 100%;
    }
    &:before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      z-index: 1;
    }
  }
  .info {
    flex: 1;
    .symbol {
      font-size: 16px;
      font-weight: 900;
      line-height: 20px;
    }
    .name {
      margin-top: 2px;
      color: rgba(255, 255, 255, 0.6);
    }
    .creator {
      display: flex;
      justify-content: space-between;
      margin: 12px 0;
      label {
        color: rgba(255, 255, 255, 0.6);
      }
    }
    .progress {
      line-height: 18px;
      display: flex;
      gap: 8px;
      margin-bottom: 6px;
      label {
        min-width: 36px;
      }
      .el-progress {
        flex: 1;
        :deep(.el-progress__text) {
          text-align: right;
          font-family: 'Inter', sans-serif;
          font-weight: 900;
          font-size: 14px;
          line-height: 18px;
          min-width: 60px;
        }
      }
      .progress-vote {
        --el-border-color-lighter: rgba(253, 201, 26, 0.15);
        --el-color-primary: rgba(253, 201, 26, 1);
        :deep(.el-progress__text) {
          color: #fdc91a;
        }
      }
      .progress-heat {
        :deep(.el-progress__text) {
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          background-image:
            linear-gradient(135deg, #ffc500 0%, #ff52f6 100%),
            linear-gradient(
              135deg,
              color(display-p3 0.988 0.784 0.098) 0%,
              color(display-p3 1 0.384 0.937) 100%
            );
        }
        :deep(.el-progress-bar__outer) {
          background:
            linear-gradient(135deg, rgba(255, 197, 0, 0.15) 0%, rgba(255, 82, 246, 0.15) 100%),
            linear-gradient(
              135deg,
              color(display-p3 0.988 0.784 0.098 / 0.15) 0%,
              color(display-p3 1 0.384 0.937 / 0.15) 100%
            );
          .el-progress-bar__inner {
            background:
              linear-gradient(135deg, #ffc500 0%, #ff52f6 100%),
              linear-gradient(
                135deg,
                color(display-p3 0.988 0.784 0.098) 0%,
                color(display-p3 1 0.384 0.937) 100%
              );
          }
        }
      }
    }
  }
  .social {
    position: absolute;
    right: 24px;
    top: 24px;
    display: flex;
    gap: 8px;
    .svg-icon {
      width: 28px;
      height: 28px;
    }
  }
}
.meme-item__ft {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  line-height: 18px;
  color: #111111;
  display: flex;
  gap: 12px;
  .vote-btn {
    flex: 1;
    height: 38px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 4px;
    border-radius: 44px;
    overflow: hidden;
    background-color: rgba(253, 201, 26, 1);
    cursor: pointer;
  }
  .heat-btn {
    flex: 1;
    height: 38px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 4px;
    border-radius: 44px;
    overflow: hidden;
    background:
      linear-gradient(135deg, #ffc500 0%, #ff52f6 100%),
      linear-gradient(
        135deg,
        color(display-p3 0.988 0.784 0.098) 0%,
        color(display-p3 1 0.384 0.937) 100%
      );

    cursor: pointer;
  }
}
</style>
