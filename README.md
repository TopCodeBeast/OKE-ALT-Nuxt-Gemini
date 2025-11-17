# XRP NFT Gemini + Nuxt Starter

Simple demo project:

- Nuxt 3 + Vue 3
- Gemini API to generate NFT name + image
- Firebase (Firestore + Storage) to store metadata + image
- GemWallet (browser extension) to mint NFTs on XRP testnet

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env` and fill in:

- `GEMINI_API_KEY`
- Firebase keys from your Firebase console (web app config)

3. Make sure you have **GemWallet** installed in your browser and set to **XRPL Testnet**.

4. Run the dev server:

```bash
npm run dev
```

Then open the URL shown in the terminal.

## Flow

1. Click **Connect GemWallet**.
2. Enter a prompt and click **Generate idea + image**.
3. Upload the generated image to Firebase.
4. Click **Mint NFT** (uses GemWallet to send `NFTokenMint` on testnet).
5. Open **My NFT Collection** page to view items from Firestore for your wallet.
