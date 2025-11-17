<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
    <div class="container mx-auto px-4 py-8 max-w-6xl">
      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
          XRP NFT Minter
        </h1>
        <p class="text-gray-600">Create unique NFTs powered by Gemini AI & XRPL Testnet</p>
      </div>

      <!-- Connect Wallet Card -->
      <div class="bg-white rounded-2xl shadow-lg p-6 mb-6">
        <div class="flex items-center justify-between flex-wrap gap-4">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <div>
              <h3 class="font-semibold text-gray-800">Wallet Status</h3>
              <p v-if="address" class="text-sm text-gray-500 font-mono">{{ address }}</p>
              <p v-else class="text-sm text-gray-500">Not connected</p>
            </div>
          </div>
          <button
            class="px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            :class="address ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 'bg-gradient-to-r from-blue-500 to-purple-500'"
            @click="connect"
          >
            {{ address ? '✓ Connected' : 'Connect GemWallet' }}
          </button>
        </div>
      </div>

      <div class="grid lg:grid-cols-2 gap-6">
        <!-- Left Column: Creation Form -->
        <div class="space-y-6">
          <!-- Prompt Card -->
          <div class="bg-white rounded-2xl shadow-lg p-6">
            <h2 class="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span class="w-8 h-8 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm">1</span>
              Create Your NFT
            </h2>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Describe your NFT idea</label>
                <textarea
                  v-model="prompt"
                  class="w-full border-2 border-gray-200 rounded-xl p-4 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 resize-none"
                  rows="4"
                  placeholder="Cyberpunk XRP robot with neon blue lights and holographic effects..."
                ></textarea>
              </div>

              <button
                class="w-full px-6 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                :disabled="loadingGen || !prompt.trim()"
                @click="generateNft"
              >
                <svg v-if="loadingGen" class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>{{ loadingGen ? 'Generating with Gemini AI...' : '✨ Generate NFT' }}</span>
              </button>
            </div>
          </div>

          <!-- Navigation Link -->
          <NuxtLink
            to="/collection"
            class="block bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 group"
          >
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold text-gray-800 group-hover:text-purple-600 transition-colors">View My Collection</h3>
                  <p class="text-sm text-gray-500">See all your minted NFTs</p>
                </div>
              </div>
              <svg class="w-5 h-5 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </div>
          </NuxtLink>
        </div>

        <!-- Right Column: NFT Preview Panel -->
        <div class="lg:sticky lg:top-8">
          <div v-if="!nftName && !loadingGen" class="bg-white rounded-2xl shadow-lg p-12 text-center border-2 border-dashed border-gray-200">
            <div class="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 flex items-center justify-center">
              <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-600 mb-2">NFT Preview</h3>
            <p class="text-sm text-gray-500">Generate an NFT to see the preview here</p>
          </div>

          <!-- Loading State -->
          <div v-if="loadingGen" class="bg-white rounded-2xl shadow-lg p-8">
            <div class="text-center">
              <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-200 to-pink-200 flex items-center justify-center animate-pulse">
                <svg class="w-10 h-10 text-purple-600 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              <h3 class="text-lg font-semibold text-gray-800 mb-2">Generating Your NFT</h3>
              <p class="text-sm text-gray-500">AI is creating something amazing for you...</p>
            </div>
          </div>

          <!-- NFT Preview Card -->
          <div v-if="nftName && !loadingGen" class="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-gray-100 hover:shadow-2xl transition-all duration-300">
            <!-- Image Section -->
            <div class="relative bg-gradient-to-br from-purple-100 via-pink-100 to-indigo-100 p-6">
              <div v-if="previewImageUrl" class="relative rounded-xl overflow-hidden shadow-2xl">
                <img
                  :src="previewImageUrl"
                  alt="NFT preview"
                  class="w-full aspect-square object-cover"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div v-else class="w-full aspect-square bg-gradient-to-br from-purple-200 to-pink-200 rounded-xl flex items-center justify-center">
                <svg class="w-16 h-16 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
              </div>
            </div>

            <!-- Info Section -->
            <div class="p-6 space-y-4">
              <div>
                <h2 class="text-2xl font-bold text-gray-800 mb-2">{{ nftName }}</h2>
                <p class="text-gray-600 leading-relaxed">{{ nftDescription }}</p>
              </div>

              <!-- Status Badges -->
              <div class="flex flex-wrap gap-2">
                <div class="px-3 py-1 rounded-full text-xs font-semibold"
                     :class="previewImageUrl ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'">
                  {{ previewImageUrl ? '✓ Generated' : 'Pending' }}
                </div>
                <div class="px-3 py-1 rounded-full text-xs font-semibold"
                     :class="uploadedImageUrl ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'">
                  {{ uploadedImageUrl ? '✓ Uploaded' : 'Not Uploaded' }}
                </div>
                <div class="px-3 py-1 rounded-full text-xs font-semibold"
                     :class="txHash ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'">
                  {{ txHash ? '✓ Minted' : 'Not Minted' }}
                </div>
              </div>

              <!-- Actions -->
              <div class="space-y-3 pt-4 border-t border-gray-100">
                <button
                  class="w-full px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                  :disabled="loadingUpload || !imageDataUrl || uploadedImageUrl"
                  @click="uploadToFirebase"
                >
                  <svg v-if="loadingUpload" class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>{{ loadingUpload ? 'Uploading...' : uploadedImageUrl ? '✓ Image Uploaded' : '📤 Upload to Firebase' }}</span>
                </button>

                <button
                  class="w-full px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                  :disabled="loadingMint || !uploadedImageUrl || !address || txHash"
                  @click="mint"
                >
                  <svg v-if="loadingMint" class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>{{ loadingMint ? 'Minting...' : txHash ? '✓ Minted!' : '🚀 Mint NFT on XRPL' }}</span>
                </button>

                <!-- Success Message -->
                <div v-if="txHash" class="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                  <div class="flex items-start gap-3">
                    <div class="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <div class="flex-1">
                      <p class="font-semibold text-green-800 mb-1">NFT Minted Successfully!</p>
                      <p class="text-xs text-green-700 font-mono break-all">{{ txHash }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useNuxtApp } from '#app'
import { getDownloadURL, ref as storageRef, uploadBytes } from 'firebase/storage'
import { addDoc, collection, serverTimestamp, updateDoc, doc } from 'firebase/firestore'
import { useGemWallet } from '~/composables/useGemWallet'
import { stringToHex } from '~/utils/xrpl'

const prompt = ref('')
const nftName = ref('')
const nftDescription = ref('')
const imageDataUrl = ref<string | null>(null)
const previewImageUrl = ref<string | null>(null)
const uploadedImageUrl = ref<string | null>(null)
const txHash = ref('')

const loadingGen = ref(false)
const loadingUpload = ref(false)
const loadingMint = ref(false)

const { address, connect, mintNftWithUri } = useGemWallet()
const { $firebase } = useNuxtApp()
const db = process.client ? $firebase?.db : null
const storage = process.client ? $firebase?.storage : null

const generateNft = async () => {
  loadingGen.value = true
  uploadedImageUrl.value = null
  txHash.value = ''
  try {
    const { data } = await useFetch('/api/generate-nft', {
      method: 'POST',
      body: { prompt: prompt.value }
    })

    nftName.value = data.value?.name || 'XRP Testnet NFT'
    nftDescription.value = data.value?.description || ''
    imageDataUrl.value = data.value?.imageDataUrl || null
    previewImageUrl.value = imageDataUrl.value
  } catch (e) {
    console.error(e)
    alert('Failed to generate NFT with Gemini')
  } finally {
    loadingGen.value = false
  }
}

const dataUrlToBlob = (dataUrl: string): Blob => {
  const [header, base64] = dataUrl.split(',')
  const mimeMatch = header.match(/data:(.*);base64/)
  const mime = mimeMatch ? mimeMatch[1] : 'image/png'
  const binary = atob(base64)
  const len = binary.length
  const bytes = new Uint8Array(len)
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return new Blob([bytes], { type: mime })
}

const uploadToFirebase = async () => {
  if (!imageDataUrl.value) {
    alert('No image generated yet.')
    return
  }
  if (!storage) {
    alert('Firebase storage not available. Please refresh the page.')
    return
  }
  loadingUpload.value = true
  try {
    const blob = dataUrlToBlob(imageDataUrl.value)
    const fileName = `nfts/${Date.now()}-${Math.random().toString(36).slice(2)}.png`
    const sRef = storageRef(storage, fileName)
    await uploadBytes(sRef, blob)
    uploadedImageUrl.value = await getDownloadURL(sRef)
  } catch (e) {
    console.error(e)
    alert('Failed to upload image to Firebase')
  } finally {
    loadingUpload.value = false
  }
}

const mint = async () => {
  if (!address.value) {
    alert('Connect wallet first.')
    return
  }
  if (!uploadedImageUrl.value) {
    alert('Upload image to Firebase first.')
    return
  }

  if (!db) {
    alert('Firebase database not available. Please refresh the page.')
    return
  }

  loadingMint.value = true
  try {
    // 1) Save metadata in Firestore
    const docRef = await addDoc(collection(db, 'nfts'), {
      owner: address.value,
      name: nftName.value,
      description: nftDescription.value,
      image: uploadedImageUrl.value,
      createdAt: serverTimestamp(),
      network: 'xrpl-testnet',
      txHash: null // Will be updated after minting
    })

    // 2) Build metadata URL (you can replace this with your own metadata host)
    const metadataUrl = `https://example.com/nfts/${docRef.id}`
    const uriHex = stringToHex(metadataUrl)

    // 3) Mint NFT via GemWallet
    const hash = await mintNftWithUri(uriHex)
    txHash.value = hash || ''

    // 4) Update Firestore document with txHash
    if (hash) {
      await updateDoc(doc(db, 'nfts', docRef.id), {
        txHash: hash,
        mintedAt: serverTimestamp()
      })
    }
  } catch (e: any) {
    console.error(e)
    alert(e.message || 'Mint failed')
  } finally {
    loadingMint.value = false
  }
}
</script>
