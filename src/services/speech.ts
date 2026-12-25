/** Korean TTS via the browser Web Speech API (ko-KR). On Windows, install the Korean language pack for best voices. */
const synth: SpeechSynthesis | null =
  typeof window !== "undefined" && "speechSynthesis" in window
    ? window.speechSynthesis
    : null;
let voices: SpeechSynthesisVoice[] = [];
const load = () => {
  voices = synth ? synth.getVoices() : [];
};
if (synth) {
  load();
  synth.addEventListener?.("voiceschanged", load);
}
const isKo = (v: SpeechSynthesisVoice) =>
  v.lang.toLowerCase().replace("_", "-").startsWith("ko");
export const hasKoreanVoice = () => {
  load();
  return voices.some(isKo);
};
export function speak(text: string, rate = 0.9) {
  if (!synth) return false;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ko-KR";
  u.rate = rate;
  load();
  const v = voices.find(isKo);
  if (v) u.voice = v;
  synth.speak(u);
  return true;
}
