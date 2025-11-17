<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
    <div class="container mx-auto px-4 py-8 max-w-7xl">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h1 class="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              My NFT Collection
            </h1>
            <p class="text-gray-600">XRPL Testnet NFTs</p>
          </div>
          <NuxtLink
            to="/"
            class="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
            </svg>
            Create NFT
          </NuxtLink>
        </div>

        <!-- Wallet Status -->
        <div v-if="!address" class="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-center gap-3">
          <svg class="w-5 h-5 text-yellow-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
          </svg>
          <p class="text-sm text-yellow-800">Connect your wallet to view your collection.</p>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12">
        <div class="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-200 to-pink-200 flex items-center justify-center animate-pulse">
          <svg class="w-12 h-12 text-purple-600 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
        <p class="text-gray-600 font-semibold">Loading your collection...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="text-center py-12">
        <div class="bg-red-50 border border-red-200 rounded-xl p-6 max-w-md mx-auto">
          <svg class="w-12 h-12 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <h3 class="font-semibold text-red-800 mb-2">Error Loading Collection</h3>
          <p class="text-sm text-red-600 mb-4">{{ error }}</p>
          <button
            @click="load"
            class="px-4 py-2 rounded-lg font-semibold text-white bg-red-500 hover:bg-red-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>

      <!-- Wallet Not Connected -->
      <div v-else-if="!address" class="text-center py-12">
        <div class="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 flex items-center justify-center">
          <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path>
          </svg>
        </div>
        <p class="text-gray-500">Please connect your wallet to see your NFTs</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="nfts.length === 0" class="text-center py-12">
        <div class="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 flex items-center justify-center">
          <svg class="w-12 h-12 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
          </svg>
        </div>
        <h3 class="text-xl font-semibold text-gray-800 mb-2">No NFTs yet</h3>
        <p class="text-gray-500 mb-6">Start creating your first NFT!</p>
        <NuxtLink
          to="/"
          class="inline-block px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Create Your First NFT
        </NuxtLink>
      </div>

      <!-- NFT Grid -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div
          v-for="nft in nfts"
          :key="nft.id"
          class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] border border-gray-100 group"
        >
          <!-- Image -->
          <div class="relative bg-gradient-to-br from-purple-100 via-pink-100 to-indigo-100 p-4">
            <div class="aspect-square rounded-xl overflow-hidden bg-gray-200 relative">
              <img
                v-if="nft.image"
                :src="nft.image"
                :alt="nft.name || 'NFT'"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                @error="(e) => { 
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const placeholder = target.nextElementSibling as HTMLElement;
                  if (placeholder) placeholder.style.display = 'flex';
                }"
              />
              <div 
                class="w-full h-full absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-200 via-pink-200 to-indigo-200"
                :style="{ display: nft.image ? 'none' : 'flex' }"
              >
                <div class="text-center p-4">
                  <div class="text-4xl font-bold text-white mb-2 opacity-70">
                    {{ (nft.name || 'NFT').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'NFT' }}
                  </div>
                  <svg class="w-12 h-12 text-white opacity-50 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                </div>
              </div>
            </div>
            <div v-if="nft.txHash" class="absolute top-6 right-6">
              <div class="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
            </div>
          </div>

          <!-- Content -->
          <div class="p-5 space-y-3">
            <div>
              <h2 class="text-lg font-bold text-gray-800 mb-1 line-clamp-1">{{ nft.name }}</h2>
              <p class="text-sm text-gray-600 line-clamp-2">
                {{ nft.description }}
              </p>
            </div>

            <!-- Metadata -->
            <div class="pt-3 border-t border-gray-100 space-y-2">
              <div class="flex items-center justify-between text-xs">
                <span class="text-gray-500">Network</span>
                <span class="px-2 py-1 rounded-full bg-purple-100 text-purple-700 font-semibold">
                  {{ nft.network || 'XRPL Testnet' }}
                </span>
              </div>
              <div v-if="nft.txHash" class="flex items-start gap-2">
                <span class="text-gray-500 text-xs flex-shrink-0">Tx Hash</span>
                <span class="text-xs text-gray-600 font-mono break-all">{{ nft.txHash.slice(0, 16) }}...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useNuxtApp } from '#app'
import { collection, getDocs, orderBy, query, where } from 'firebase/firestore'
import { useGemWallet } from '~/composables/useGemWallet'

const nfts = ref<any[]>([])
const loading = ref(false)
const error = ref<string | null>(null)
const { $firebase } = useNuxtApp()
const db = process.client ? $firebase?.db : null
const { address, connect } = useGemWallet()

const load = async () => {
  if (!address.value || !db) {
    nfts.value = []
    return
  }

  loading.value = true
  error.value = null
  
  try {
    const qRef = query(
      collection(db, 'nfts'),
      where('owner', '==', address.value),
      orderBy('createdAt', 'desc')
    )
    const snap = await getDocs(qRef)
    nfts.value = snap.docs.map((d) => {
      const data = d.data()
      return {
        id: d.id,
        owner: data.owner,
        name: data.name || 'Unnamed NFT',
        description: data.description || '',
        image: data.image || null,
        txHash: data.txHash || null,
        network: data.network || 'xrpl-testnet',
        createdAt: data.createdAt,
        ...data
      }
    })
    console.log(`Loaded ${nfts.value.length} NFTs for address ${address.value}`)
  } catch (e: any) {
    console.error('Error loading NFTs:', e)
    error.value = e.message || 'Failed to load NFTs'
    nfts.value = []
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  if (!address.value) {
    await connect()
  }
  await load()
})

watch(address, async () => {
  await load()
})
</script>
