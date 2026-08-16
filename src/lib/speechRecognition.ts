/** Web Speech APIが見えていても、認識サービス本体が使えない端末を判定する。 */
export function isVoiceServiceUnavailable(error: string | undefined): boolean {
  return ['network', 'service-not-allowed', 'language-not-supported', 'bad-grammar'].includes(error ?? '')
}
