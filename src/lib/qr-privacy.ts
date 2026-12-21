import { encodeState } from "@/lib/qr-utils";

// The WiFi password must not leave the form: not in the localStorage draft and
// not in share links. Everything else in the form is kept as-is.
export function stripWifiPassword<T extends { form?: object | null }>(state: T): T {
  const form = state.form as Record<string, unknown> | null | undefined;
  if (!form || typeof form.wifiPass !== "string" || form.wifiPass === "") return state;
  return { ...state, form: { ...form, wifiPass: "" } };
}

// Share link (#s=...) built from editor state, without the WiFi password.
export function buildShareUrl(base: string, state: { form?: object | null }): string {
  return `${base}#s=${encodeState(stripWifiPassword(state))}`;
}
