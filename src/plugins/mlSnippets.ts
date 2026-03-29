import { registerPlugin } from '@capacitor/core'

export type MlSnippetResult = {
  code: string
  source: string
}

export interface MlSnippetsPluginContract {
  generateSnippet(options: { topic: string; seed: string }): Promise<MlSnippetResult>
}

/** Android implementation: @see com.learntocode.app.MlSnippetsPlugin (swap templates for TFLite / MediaPipe). */
export const MlSnippets = registerPlugin<MlSnippetsPluginContract>('MlSnippets')
