import { ref } from 'vue'
import { isInstalled, getAddress, mintNFT } from '@gemwallet/api'

export function useGemWallet() {
  const address = ref<string | null>(null)
  const installed = ref(false)
  const loading = ref(false)

  const connect = async () => {
    loading.value = true
    try {
      const res = await isInstalled()
      installed.value = res.result?.isInstalled ?? false

      if (!installed.value) {
        alert('GemWallet is not installed. Please install the browser extension.')
        return
      }

      const addrRes = await getAddress()
      if (addrRes.type === 'response') {
        address.value = addrRes.result?.address ?? null
      } else {
        alert('User rejected address request.')
      }
    } catch (e) {
      console.error(e)
    } finally {
      loading.value = false
    }
  }

  const mintNftWithUri = async (uriHex: string) => {
    if (!installed.value) throw new Error('GemWallet not installed')

    const payload = {
      URI: uriHex,
      flags: {
        tfTransferable: true
      },
      NFTokenTaxon: 0
    }

    const res = await mintNFT(payload as any)
    if (res.type === 'response') {
      return res.result?.hash
    }
    throw new Error('User rejected or mint failed')
  }

  return {
    address,
    installed,
    loading,
    connect,
    mintNftWithUri
  }
}
