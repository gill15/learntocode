import { Capacitor } from '@capacitor/core'
import { MlSnippets } from '../plugins/mlSnippets'
import type { AiTopicId } from './aiSnippetTemplates'
import { generatePythonSnippet } from './aiSnippetTemplates'

export type SnippetSource = 'web-template' | 'android-template' | string

export async function generateSnippet(topic: AiTopicId, seed: string): Promise<{ code: string; source: SnippetSource }> {
  if (Capacitor.isNativePlatform()) {
    try {
      const res = await MlSnippets.generateSnippet({ topic, seed })
      if (res?.code?.trim()) {
        return { code: res.code.trim(), source: (res.source as SnippetSource) || 'android-template' }
      }
    } catch {
      /* WebView or plugin unavailable — fall back */
    }
  }
  const code = generatePythonSnippet(topic, seed)
  return { code, source: 'web-template' }
}
