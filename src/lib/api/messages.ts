import type { Locale } from "@/i18n/config";
import { ApiError } from "./client";

/** User-facing texts for API error codes. Kept here (not in the dictionaries) until the sign-in flow is final. */
const TEXTS: Record<string, Record<Locale, string>> = {
  network: { ru: "Нет связи с сервером. Проверьте интернет и попробуйте снова.", kk: "Сервермен байланыс жоқ. Интернетті тексеріп, қайталап көріңіз." },
  service_unavailable: { ru: "Сервис временно недоступен. Попробуйте через минуту.", kk: "Қызмет уақытша қолжетімсіз. Бір минуттан кейін көріңіз." },
  phone_invalid: { ru: "Нужен казахстанский мобильный номер: +7 7__ ___ __ __.", kk: "Қазақстандық ұялы нөмір керек: +7 7__ ___ __ __." },
  phone_not_registered: { ru: "Аккаунта с этим номером нет. Зарегистрируйтесь.", kk: "Бұл нөмірмен аккаунт жоқ. Тіркеліңіз." },
  under_18: { ru: "Регистрация доступна только с 18 лет.", kk: "Тіркелу тек 18 жастан бастап." },
  consent_required: { ru: "Отметьте обязательные согласия.", kk: "Міндетті келісімдерді белгілеңіз." },
  consent_outdated: { ru: "Документы обновились. Обновите страницу и примите их снова.", kk: "Құжаттар жаңарды. Бетті жаңартып, қайта қабылдаңыз." },
  invalid_credentials: { ru: "Неверный email или пароль.", kk: "Email немесе құпиясөз қате." },
  password_weak: {
    ru: "Пароль слишком простой: минимум 8 символов и не из списка популярных паролей.",
    kk: "Құпиясөз тым қарапайым: кемінде 8 таңба, танымал құпиясөздер тізімінен болмауы керек.",
  },
  email_invalid: { ru: "Проверьте email — похоже, в нём ошибка.", kk: "Email-ді тексеріңіз — қате бар сияқты." },
  validation_failed: { ru: "Проверьте заполненные поля.", kk: "Толтырылған өрістерді тексеріңіз." },
  reset_token_invalid: { ru: "Ссылка для смены пароля устарела. Начните заново.", kk: "Құпиясөзді ауыстыру мерзімі өтті. Қайта бастаңыз." },
  code_invalid: { ru: "Неверный код.", kk: "Код қате." },
  code_expired: { ru: "Код устарел. Отправьте новый.", kk: "Кодтың мерзімі өтті. Жаңасын жіберіңіз." },
  challenge_not_found: { ru: "Код устарел. Запросите новый.", kk: "Кодтың мерзімі өтті. Жаңасын сұраңыз." },
  too_many_attempts: { ru: "Слишком много попыток. Подождите 10 минут.", kk: "Тым көп әрекет. 10 минут күтіңіз." },
  rate_limited: { ru: "Слишком часто. Подождите немного и попробуйте снова.", kk: "Тым жиі. Біраз күтіп, қайталаңыз." },
  account_blocked: { ru: "Аккаунт заблокирован. Напишите в поддержку.", kk: "Аккаунт бұғатталған. Қолдау қызметіне жазыңыз." },
  challenge_required: { ru: "Подтвердите, что вы не робот, и попробуйте снова.", kk: "Робот емес екеніңізді растап, қайталаңыз." },
  room_not_open: { ru: "Комната урока сейчас закрыта.", kk: "Сабақ бөлмесі қазір жабық." },
  not_found: { ru: "Урок не найден.", kk: "Сабақ табылмады." },
  unauthenticated: { ru: "Войдите в аккаунт.", kk: "Аккаунтқа кіріңіз." },
  slot_taken: { ru: "Это время только что заняли. Выберите другое.", kk: "Бұл уақытты жаңа ғана алып қойды. Басқасын таңдаңыз." },
  booking_time_invalid: { ru: "На это время записаться нельзя. Выберите другое.", kk: "Бұл уақытқа жазылу мүмкін емес. Басқасын таңдаңыз." },
  forbidden: { ru: "Это доступно только преподавателям.", kk: "Бұл тек мұғалімдерге қолжетімді." },
  limit_reached: { ru: "Слишком много планов. Удалите старые.", kk: "Жоспар тым көп. Ескілерін өшіріңіз." },
  lesson_finished: { ru: "Урок уже закончился — план не поменять.", kk: "Сабақ аяқталды — жоспарды өзгерту мүмкін емес." },
};

export function errorText(err: unknown, lang: Locale): string {
  let code = err instanceof ApiError ? err.code : "network";
  // Field errors: say which field (email / password / phone) instead of a generic message.
  if (code === "validation_failed" && err instanceof ApiError && Array.isArray(err.params.fields)) {
    const fields = (err.params.fields as { field: string; code: string }[]).map((f) => `${f.field}:${f.code}`).join(" ");
    if (/password[^ ]*:password_weak|password_weak/.test(fields)) code = "password_weak";
    else if (/(^| )email/.test(fields)) code = "email_invalid";
    else if (/(^| )phone/.test(fields)) code = "phone_invalid";
  }
  const t = TEXTS[code] ?? (err instanceof ApiError && err.status === 400 ? TEXTS.validation_failed : TEXTS.service_unavailable);
  if (code === "code_invalid" && err instanceof ApiError && typeof err.params.attemptsLeft === "number") {
    return `${t[lang]} ${lang === "kk" ? "Қалған әрекет" : "Осталось попыток"}: ${err.params.attemptsLeft}`;
  }
  return t[lang];
}
