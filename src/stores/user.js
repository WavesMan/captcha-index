import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    userData: null,
    challenges: {}
  }),

  getters: {
    isNewUser: (state) => !state.userData,
    username: (state) => state.userData?.username || '游客',
    getChallengeProgress: (state) => (challengeId) => {
      return state.challenges[challengeId] || {
        attempts: 0,
        completed: false,
        bestTime: null
      }
    }
  },

  actions: {
    setUserData(userData) {
      this.userData = userData
      this.saveToCookie()
    },

    updateChallengeProgress(challengeId, success, timeTaken) {
      if (!this.challenges[challengeId]) {
        this.challenges[challengeId] = {
          attempts: 0,
          completed: false,
          bestTime: null,
          successes: 0,
          failures: 0
        }
      }

      this.challenges[challengeId].attempts++

      if (success) {
        this.challenges[challengeId].completed = true
        const currentBest = this.challenges[challengeId].bestTime
        if (!currentBest || timeTaken < currentBest) {
          this.challenges[challengeId].bestTime = timeTaken
        }
        this.challenges[challengeId].successes++
      } else {
        this.challenges[challengeId].failures++
      }

      this.saveToCookie()
    },

    saveToCookie() {
      if (this.userData) {
        const userData = {
          ...this.userData,
          challenges: this.challenges
        }
        const cookieValue = encodeURIComponent(JSON.stringify(userData))
        document.cookie = `captcha_user=${cookieValue}; max-age=${30*24*60*60}; path=/`
      }
    },

    loadFromCookie() {
      const cookie = document.cookie.split('; ')
        .find(row => row.startsWith('captcha_user='))
      
      if (cookie) {
        try {
          const userData = JSON.parse(decodeURIComponent(cookie.split('=')[1]))
          this.userData = userData
          this.challenges = userData.challenges || {}
        } catch (e) {
          console.error('Failed to parse user cookie:', e)
        }
      }
    }
  }
})
