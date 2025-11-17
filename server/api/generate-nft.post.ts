import { GoogleGenerativeAI } from '@google/generative-ai'
import { defineEventHandler, readBody } from 'h3'
import { useRuntimeConfig } from '#imports'

interface Body {
  prompt?: string
}

// Try models in order of availability
const MODEL_PRIORITY = [
  'gemini-1.5-flash',
  'gemini-1.5-pro',
  'gemini-pro',
  'gemini-1.0-pro'
]

export default defineEventHandler(async (event) => {
  const body = (await readBody(event)) as Body
  const prompt =
    body?.prompt || 'Cyberpunk XRP-themed NFT avatar with neon blue colors'

  const config = useRuntimeConfig()
  const apiKey = config.geminiApiKey as string | undefined

  if (!apiKey) {
    throw new Error('Missing GEMINI_API_KEY in environment / runtimeConfig')
  }

  const genAI = new GoogleGenerativeAI(apiKey)
  
  // Try different models until one works
  let model: any = null
  let modelName = ''
  let lastError: Error | null = null
  let textResp: any = null

  // Try to generate content with different models
  for (const modelToTry of MODEL_PRIORITY) {
    try {
      model = genAI.getGenerativeModel({ model: modelToTry })
      modelName = modelToTry
      
      textResp = await model.generateContent(
        `Create a cool NFT concept for the XRP Ledger based on this prompt: "${prompt}".
Return ONLY valid JSON with fields: name, description.
Format: {"name": "NFT Name", "description": "NFT description here"}`
      )
      break // Success, exit loop
    } catch (error: any) {
      lastError = error
      console.warn(`Model ${modelToTry} not available: ${error.message}, trying next...`)
      continue
    }
  }

  if (!textResp || !model) {
    throw new Error(
      `No Gemini models available in your region. Last error: ${lastError?.message}. ` +
      `Available models to try: ${MODEL_PRIORITY.join(', ')}. ` +
      `Please check your API key and region availability.`
    )
  }

  try {
    const text = textResp.response.text()
    let parsed: { name: string; description: string }

    try {
      // Extract JSON from response (in case there's extra text)
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0])
      } else {
        throw new Error('No JSON found in response')
      }
    } catch {
      // Fallback if JSON parsing fails
      parsed = {
        name: prompt.slice(0, 50) || 'XRP Testnet NFT',
        description: text.slice(0, 200) || `An NFT inspired by: ${prompt}`
      }
    }

    // 2) Generate image placeholder (Gemini doesn't generate images)
    // Create a simple SVG placeholder that represents the NFT concept
    const svgImage = generatePlaceholderSVG(parsed.name, parsed.description)

    // Convert SVG to data URL
    const base64SVG = Buffer.from(svgImage).toString('base64')
    const dataUrl = `data:image/svg+xml;base64,${base64SVG}`

    return {
      name: parsed.name,
      description: parsed.description,
      imageDataUrl: dataUrl,
      modelUsed: modelName
    }
  } catch (error: any) {
    console.error('Gemini API Error:', error)
    throw new Error(
      `Failed to generate NFT: ${error.message}. ` +
      `Model used: ${modelName || 'none'}. ` +
      `Please check your API key and try again.`
    )
  }
})

function generatePlaceholderSVG(name: string, description: string): string {
  // Create a beautiful gradient-based placeholder SVG
  const colors = [
    ['#6366f1', '#8b5cf6', '#ec4899'],
    ['#3b82f6', '#8b5cf6', '#ec4899'],
    ['#10b981', '#3b82f6', '#6366f1'],
    ['#f59e0b', '#ef4444', '#ec4899']
  ]
  const colorSet = colors[Math.floor(Math.random() * colors.length)]
  
  const initials = name
    .split(' ')
    .map((word: string) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'NFT'

  return `
<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${colorSet[0]};stop-opacity:1" />
      <stop offset="50%" style="stop-color:${colorSet[1]};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${colorSet[2]};stop-opacity:1" />
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <rect width="512" height="512" fill="url(#grad1)"/>
  <circle cx="256" cy="200" r="80" fill="rgba(255,255,255,0.2)" filter="url(#glow)"/>
  <text x="256" y="280" font-family="Arial, sans-serif" font-size="72" font-weight="bold" 
        fill="white" text-anchor="middle" filter="url(#glow)">${initials}</text>
  <text x="256" y="380" font-family="Arial, sans-serif" font-size="24" 
        fill="rgba(255,255,255,0.9)" text-anchor="middle">XRP NFT</text>
</svg>`.trim()
}
