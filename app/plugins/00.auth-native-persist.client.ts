import { Preferences } from '@capacitor/preferences'
import { useAuthStore } from '~/stores/auth'

export default defineNuxtPlugin(async () => {
  const auth = useAuthStore()

  // Restore the login after the app was killed
  try {
    const { value } = await Preferences.get({ key: 'lasf_auth' })
    if (value && !auth.token) {
      const saved = JSON.parse(value)
      auth.$patch({ user: saved.user, token: saved.token })
    }
  } catch (e) {
    console.error('Auth restore failed', e)
  }

  // Save on every login or logout
  auth.$subscribe((_mutation, state) => {
    Preferences.set({
      key: 'lasf_auth',
      value: JSON.stringify({ user: state.user, token: state.token })
    }).catch((e) => console.error('Auth save failed', e))
  }, { detached: true })
})
