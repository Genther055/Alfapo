import { NextResponse } from "next/server";

export const runtime = "nodejs";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatKyivTime(): string {
  try {
    return new Intl.DateTimeFormat("uk-UA", {
      timeZone: "Europe/Kyiv",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());
  } catch {
    return new Date().toISOString();
  }
}

interface LeadPayload {
  source?: string;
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
  pageUrl?: string;
}

function buildMessageText(data: LeadPayload): string {
  const lines: string[] = [
    `<b>Нова заявка з сайту «Альфа і Омега»</b>`,
    data.source ? `<b>Джерело:</b> ${escapeHtml(data.source)}` : "",
    `<b>Час:</b> ${escapeHtml(formatKyivTime())}`,
    "",
  ];

  const fields: Array<[string, string | undefined]> = [
    ["Ім'я / Контакт", data.name],
    ["Телефон", data.phone],
    ["Email", data.email],
    ["Компанія", data.company],
    ["ЄДРПОУ / ІПН", data.edrpou],
    ["Продукція", data.product],
    ["Категорія", data.category],
    ["Тип запиту", data.requestType],
    ["Тираж / кількість", data.quantity],
    ["Країна", data.country],
    ["Доставка", data.delivery],
    ["Оплата", data.payment],
    ["Сума замовлення", data.total],
  ];

  for (const [label, value] of fields) {
    if (value && value.trim()) {
      lines.push(`<b>${label}:</b> ${escapeHtml(value.trim())}`);
    }
  }

  if (data.items && data.items.trim()) {
    lines.push("", `<b>Товари у замовленні:</b>`, escapeHtml(data.items.trim()));
  }

  if (data.message && data.message.trim()) {
    lines.push("", `<b>Коментар / ТЗ:</b>`, escapeHtml(data.message.trim()));
  }

  if (data.pageUrl && data.pageUrl.trim()) {
    lines.push("", `<i>Сторінка: ${escapeHtml(data.pageUrl.trim())}</i>`);
  }

  return lines.filter((line, idx, arr) => !(line === "" && arr[idx - 1] === "")).join("\n");
}

export async function POST(request: Request) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const rawChatIds = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !rawChatIds) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error: "Telegram bot credentials are not configured on the server yet.",
      },
      { status: 503 }
    );
  }

  const chatIds = rawChatIds
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);

  if (chatIds.length === 0) {
    return NextResponse.json(
      { ok: false, configured: false, error: "No Telegram chat IDs configured." },
      { status: 503 }
    );
  }

  try {
    const contentType = request.headers.get("content-type") || "";
    let payload: LeadPayload = {};
    let attachment: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const getStr = (key: string) => {
        const val = formData.get(key);
        return typeof val === "string" ? val : undefined;
      };
      payload = {
        source: getStr("source"),
        name: getStr("name"),
        phone: getStr("phone"),
        email: getStr("email"),
        company: getStr("company"),
        edrpou: getStr("edrpou"),
        product: getStr("product"),
        category: getStr("category"),
        requestType: getStr("requestType"),
        quantity: getStr("quantity"),
        country: getStr("country"),
        delivery: getStr("delivery"),
        payment: getStr("payment"),
        total: getStr("total"),
        items: getStr("items"),
        message: getStr("message"),
        pageUrl: getStr("pageUrl"),
      };
      const fileEntry = formData.get("file");
      if (fileEntry instanceof File && fileEntry.size > 0) {
        attachment = fileEntry;
      }
    } else {
      payload = (await request.json()) as LeadPayload;
    }

    const messageText = buildMessageText(payload);
    const telegramBase = `https://api.telegram.org/bot${botToken}`;

    const results = await Promise.all(
      chatIds.map(async (chatId) => {
        const msgRes = await fetch(`${telegramBase}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: messageText,
            parse_mode: "HTML",
            disable_web_page_preview: true,
          }),
        });

        const msgJson = await msgRes.json();
        if (!msgRes.ok || !msgJson.ok) {
          throw new Error(msgJson.description || `Telegram sendMessage failed (${msgRes.status})`);
        }

        // Якщо прикріплено файл макета – пересилаємо його окремим документом
        if (attachment) {
          const docForm = new FormData();
          docForm.append("chat_id", chatId);
          docForm.append("document", attachment, attachment.name);
          docForm.append(
            "caption",
            `Макет від ${payload.name || payload.company || payload.phone || "клієнта"}`
          );

          await fetch(`${telegramBase}/sendDocument`, {
            method: "POST",
            body: docForm,
          });
        }

        return true;
      })
    );

    return NextResponse.json({ ok: true, delivered: results.length });
  } catch (err) {
    console.error("[/api/telegram] Delivery error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to send message to Telegram.",
      },
      { status: 500 }
    );
  }
}
