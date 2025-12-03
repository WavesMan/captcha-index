<template>
  <div class="challenge-container">
    <div class="challenge-content">
      <div class="text-center mb-6">
        <h2 class="text-2xl font-bold text-gray-800 mb-2">闪烁迷宫</h2>
        <p class="text-gray-600">在闪烁的背景中找到从起点到终点的路径</p>
        <div class="mt-4 text-sm text-gray-500">
          点击相邻的格子移动，避开闪烁的障碍物
        </div>
      </div>

      <div class="flex justify-center mb-6">
        <div class="grid gap-1" :style="{ gridTemplateColumns: `repeat(${mazeSize}, 1fr)` }">
          <div
            v-for="(cell, index) in maze"
            :key="index"
            @click="moveToCell(index)"
            :class="getCellClass(index)"
            class="w-8 h-8 md:w-10 md:h-10 border border-gray-300 cursor-pointer transition-all duration-200"
            :style="{ animationDelay: `${index * 50}ms` }"
          >
            <div v-if="index === playerPosition" class="w-full h-full bg-blue-500 rounded-full animate-pulse" />
            <div v-if="index === targetPosition" class="w-full h-full bg-green-500 rounded-full" />
          </div>
        </div>
      </div>

      <div class="text-center">
        <div class="text-sm text-gray-500 mb-4">
          位置: {{ Math.floor(playerPosition / mazeSize) + 1 }}, {{ (playerPosition % mazeSize) + 1 }}
        </div>
        <button
          @click="resetMaze"
          class="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
        >
          重新开始
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  difficulty: {
    type: Number,
    default: 3
  },
  config: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['success', 'failure'])

const mazeSize = ref(props.config.mazeSize || 10)
const maze = ref([])
const playerPosition = ref(0)
const targetPosition = ref(0)
const obstacles = ref(new Set())
const startTime = ref(Date.now())
const flickerInterval = ref(null)

const generateMaze = () => {
  const size = mazeSize.value
  maze.value = Array(size * size).fill(0)
  
  // 设置目标位置
  targetPosition.value = size * size - 1
  
  // 生成障碍物
  obstacles.value.clear()
  const obstacleCount = Math.floor(size * size * 0.2 * (props.difficulty / 5))
  
  while (obstacles.value.size < obstacleCount) {
    const pos = Math.floor(Math.random() * size * size)
    if (pos !== 0 && pos !== targetPosition.value) {
      obstacles.value.add(pos)
    }
  }
}

const getCellClass = (index) => {
  const classes = ['flex items-center justify-center']
  
  if (obstacles.value.has(index)) {
    classes.push('bg-red-200 animate-pulse')
  } else if (index === playerPosition.value) {
    classes.push('bg-blue-100')
  } else if (index === targetPosition.value) {
    classes.push('bg-green-100')
  } else {
    classes.push('bg-gray-100 hover:bg-gray-200')
  }
  
  return classes.join(' ')
}

const moveToCell = (index) => {
  if (obstacles.value.has(index)) {
    emit('failure', '撞到了障碍物！')
    return
  }
  
  // 检查是否相邻
  const currentRow = Math.floor(playerPosition.value / mazeSize.value)
  const currentCol = playerPosition.value % mazeSize.value
  const targetRow = Math.floor(index / mazeSize.value)
  const targetCol = index % mazeSize.value
  
  const rowDiff = Math.abs(targetRow - currentRow)
  const colDiff = Math.abs(targetCol - currentCol)
  
  if ((rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1)) {
    playerPosition.value = index
    
    if (index === targetPosition.value) {
      const timeTaken = Date.now() - startTime.value
      emit('success', timeTaken)
    }
  }
}

const resetMaze = () => {
  playerPosition.value = 0
  startTime.value = Date.now()
  generateMaze()
}

onMounted(() => {
  generateMaze()
  
  // 闪烁效果
  flickerInterval.value = setInterval(() => {
    // 随机闪烁一些障碍物
    const flickerCount = Math.floor(obstacles.value.size * 0.3)
    const flickeringObstacles = Array.from(obstacles.value).slice(0, flickerCount)
    
    flickeringObstacles.forEach(pos => {
      const cell = document.querySelector(`[data-cell="${pos}"]`)
      if (cell) {
        cell.style.opacity = Math.random() > 0.5 ? '0.3' : '1'
      }
    })
  }, props.config.flickerSpeed || 800)
})

onUnmounted(() => {
  if (flickerInterval.value) {
    clearInterval(flickerInterval.value)
  }
})
</script>