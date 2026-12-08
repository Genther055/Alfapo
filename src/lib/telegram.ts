export const TELEGRAM_BOT_URL = "https://t.me/alfa_i_omega_print_bot";

export interface TelegramLeadPayload {
  source: string;
  name?: string;
  phone?: string;
  email?: string;
  company?: string;
  edrpou?: string;
  product?: string;
  category?: string;
  requestType?: string;
  quantity?: string;
  country?: string;
  delivery?: string;
  payment?: string;
  total?: string;
  items?: string;
  message?: string;
}

export async function submitLeadToTelegram(
  payload: TelegramLeadPayload,
  file?: File | null
): Promise<{ ok: boolean; error?: string }> {
  const pageUrl = typeof window !== "undefined" ? window.location.href : undefined;

  try {
    let response: Response;

    if (file) {
      const formData = new FormData();
      Object.entries({ ...payload, pageUrl }).forEach(([key, value]) => {
        if (value !== undefined && value !== null && String(value).trim() !== "") {
          formData.append(key, String(value));
        }
      });
      formData.append("file", file);

      response = await fetch("/api/telegram", {
        method: "POST",
        body: formData,
      });
    } else {
      response = await fetch("/api/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, pageUrl }),
      });
    }

    const data = await response.json().catch(() => ({ ok: false }));
    if (!response.ok || !data.ok) {
      return { ok: false, error: data.error || "Помилка відправки заявки" };
    }

    return { ok: true };
  } catch {
    return { ok: false, error: "Не вдалося з'єднатися із сервером" };
  }
}
