import type { Locale } from "@/i18n/config";
import { ApiError, type ErrorCode } from "./client";

type Text = Record<Locale, string>;

/**
 * User-facing texts for every API error code. Typed against the contract's ErrorCode list, so after
 * `npm run api:types` a new code without a ru + kk text fails the type check.
 */
const TEXTS: Record<ErrorCode | "network", Text> = {
  network: { ru: "Нет связи с сервером. Проверьте интернет и попробуйте снова.", kk: "Сервермен байланыс жоқ. Интернетті тексеріп, қайталап көріңіз." },
  service_unavailable: { ru: "Сервис временно недоступен. Попробуйте через минуту.", kk: "Қызмет уақытша қолжетімсіз. Бір минуттан кейін көріңіз." },
  phone_invalid: { ru: "Нужен казахстанский мобильный номер: +7 7__ ___ __ __.", kk: "Қазақстандық ұялы нөмір керек: +7 7__ ___ __ __." },
  contacts_not_allowed: { ru: "Уберите телефоны, почту, ссылки и ники мессенджеров — ученики общаются с вами только в UiLearn.", kk: "Телефон, пошта, сілтеме мен мессенджер аттарын алып тастаңыз — оқушылар сізбен тек UiLearn-да сөйлеседі." },
  phone_not_registered: { ru: "Аккаунта с этим номером нет. Зарегистрируйтесь.", kk: "Бұл нөмірмен аккаунт жоқ. Тіркеліңіз." },
  under_16: { ru: "Регистрация доступна с 16 лет.", kk: "Тіркелу 16 жастан бастап." },
  under_18: { ru: "Преподавателем можно стать с 18 лет.", kk: "Оқытушы болуға 18 жастан бастап болады." },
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
  lesson_not_editable: { ru: "Конспект этого урока уже нельзя менять.", kk: "Бұл сабақтың конспектісін енді өзгертуге болмайды." },
  not_found: { ru: "Не найдено. Возможно, это уже удалено.", kk: "Табылмады. Бәлкім, ол өшірілген." },
  unauthenticated: { ru: "Войдите в аккаунт.", kk: "Аккаунтқа кіріңіз." },
  slot_taken: { ru: "Это время только что заняли. Выберите другое.", kk: "Бұл уақытты жаңа ғана алып қойды. Басқасын таңдаңыз." },
  offer_closed: { ru: "Это предложение уже неактивно.", kk: "Бұл ұсыныс енді белсенді емес." },
  booking_time_invalid: { ru: "На это время записаться нельзя. Выберите другое.", kk: "Бұл уақытқа жазылу мүмкін емес. Басқасын таңдаңыз." },
  forbidden: { ru: "Это действие вам недоступно.", kk: "Бұл әрекет сізге қолжетімсіз." },
  limit_reached: { ru: "Достигнут лимит. Попробуйте позже или удалите старое.", kk: "Шекке жеттіңіз. Кейінірек көріңіз немесе ескісін өшіріңіз." },
  lesson_finished: { ru: "Урок уже закончился — план не поменять.", kk: "Сабақ аяқталды — жоспарды өзгерту мүмкін емес." },
  email_not_verified: { ru: "Подтвердите email кодом из письма.", kk: "Email-ді хаттағы кодпен растаңыз." },
  reauth_required: { ru: "Для этого действия нужен свежий код. Подтвердите вход ещё раз.", kk: "Бұл әрекет үшін жаңа код керек. Кіруді қайта растаңыз." },
  idempotency_key_reused: { ru: "Этот запрос уже отправлен. Обновите страницу.", kk: "Бұл сұраныс жіберілген. Бетті жаңартыңыз." },
  client_header_missing: { ru: "Обновите страницу и попробуйте снова.", kk: "Бетті жаңартып, қайталап көріңіз." },
  payload_too_large: { ru: "Слишком большой объём. Сократите текст или файл.", kk: "Көлемі тым үлкен. Мәтінді немесе файлды қысқартыңыз." },
  internal_error: { ru: "Что-то пошло не так. Попробуйте ещё раз.", kk: "Бірдеңе дұрыс болмады. Қайталап көріңіз." },
  booking_not_cancellable: { ru: "Урок уже начался или отменён.", kk: "Сабақ басталып кеткен немесе болдырылмаған." },
  complaint_not_allowed: { ru: "Пожаловаться можно в течение 14 дней после урока, один раз.", kk: "Шағымды сабақтан кейін 14 күн ішінде, бір рет қана жіберуге болады." },
  account_has_future_lessons: { ru: "Сначала отмените будущие уроки с учениками.", kk: "Алдымен оқушылармен болашақ сабақтарды болдырмаңыз." },
  subscription_required: { ru: "Нужна активная подписка преподавателя.", kk: "Оқытушының белсенді жазылымы қажет." },
  ai_failed: { ru: "ИИ не ответил, попробуйте ещё раз.", kk: "ЖИ жауап бермеді, қайталап көріңіз." },
  off_topic: { ru: "Это не похоже на тему английского. Напишите, что непонятно в грамматике или словах.", kk: "Бұл ағылшын тілінің тақырыбына ұқсамайды. Грамматикада немесе сөздерде не түсініксіз екенін жазыңыз." },
  continue_needs_ai: { ru: "Следующие главы пишет ИИ — пока он не подключён.", kk: "Келесі тарауларды ЖИ жазады — ол әзірге қосылмаған." },
  too_early_to_finish: { ru: "Ученик ещё не пришёл — завершить урок без него можно через 15 минут после начала.", kk: "Оқушы әлі келген жоқ — сабақты онсыз басталғаннан 15 минуттан кейін аяқтауға болады." },
  too_late_to_reschedule: { ru: "Перенести урок можно не позже чем за 12 часов до начала. Сейчас его можно только отменить.", kk: "Сабақты басталуына 12 сағаттан аз қалғанда ауыстыруға болмайды. Қазір тек болдырмауға болады." },
  picture_not_found: { ru: "Сначала загрузите картинку.", kk: "Алдымен суретті жүктеңіз." },
  lesson_not_completed: { ru: "Квиз откроется после урока.", kk: "Квиз сабақтан кейін ашылады." },
  rating_closed: { ru: "Оценить урок можно в течение 7 дней после него.", kk: "Сабақты одан кейін 7 күн ішінде бағалауға болады." },
};

const isCode = (c: string): c is keyof typeof TEXTS => c in TEXTS;

export function errorText(err: unknown, lang: Locale): string {
  let code = err instanceof ApiError ? err.code : "network";
  // Field errors: say which field (email / password / phone) instead of a generic message.
  if (code === "validation_failed" && err instanceof ApiError && Array.isArray(err.params.fields)) {
    const fields = (err.params.fields as { field: string; code: string }[]).map((f) => `${f.field}:${f.code}`).join(" ");
    if (/password[^ ]*:password_weak|password_weak/.test(fields)) code = "password_weak";
    else if (/(^| )email/.test(fields)) code = "email_invalid";
    else if (/(^| )phone/.test(fields)) code = "phone_invalid";
  }
  const t = isCode(code) ? TEXTS[code] : err instanceof ApiError && err.status === 400 ? TEXTS.validation_failed : TEXTS.service_unavailable;
  const p = err instanceof ApiError ? err.params : {};
  // Texts with numbers from params.
  if (code === "account_has_future_lessons" && typeof p.lessons === "number") {
    return lang === "kk" ? `Алдымен ${p.lessons} болашақ сабақты болдырмаңыз.` : `Сначала отмените уроков: ${p.lessons}.`;
  }
  if (code === "complaint_not_allowed" && p.reason === "too_early") {
    return lang === "kk" ? "Сабақ басталған соң ғана шағым жіберуге болады." : "Пожаловаться можно после начала урока.";
  }
  if (code === "complaint_not_allowed" && (p.reason === "replied" || p.reason === "closed")) {
    return lang === "kk" ? "Бұл шағымға жауап берілген немесе ол жабылған." : "На эту жалобу уже ответили или она закрыта.";
  }
  if (code === "rate_limited" && typeof p.retryAfterSec === "number" && p.retryAfterSec >= 3600) {
    return lang === "kk" ? "Бұны күніне бір рет жасауға болады." : "Можно раз в сутки.";
  }
  if (code === "code_invalid" && err instanceof ApiError && typeof err.params.attemptsLeft === "number") {
    return `${t[lang]} ${lang === "kk" ? "Қалған әрекет" : "Осталось попыток"}: ${err.params.attemptsLeft}`;
  }
  return t[lang];
}
