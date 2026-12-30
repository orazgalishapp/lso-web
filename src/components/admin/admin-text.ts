import type { Locale } from "@/i18n/config";

/** Plain words for what the API calls with codes. An unknown code is shown as it is. */
export const WORDS = {
  ru: {
    booking: {
      booked: "Назначен", in_progress: "Идёт сейчас", completed: "Проведён", cancelled_by_student: "Отменил ученик", cancelled_by_tutor: "Отменил преподаватель",
      cancelled_by_admin: "Отменила школа", no_show_student: "Ученик не пришёл", no_show_tutor: "Преподаватель не пришёл", missed: "Никто не пришёл", disputed: "Спор",
    } as Record<string, string>,
    late: "поздняя отмена",
    action: {
      "gift.trial_days": "Изменён пробный период", "gift.create": "Подарены уроки", "gift.status": "Изменён подарок", "student.tags": "Метки ученика", "expense.add": "Добавлен расход", "expense.update": "Изменён расход", "expense.delete": "Удалён расход", "launch.item": "Отмечен шаг запуска", "booking.test_lesson": "Начат тестовый урок",
      "user.view": "Открыта карточка", "user.view_as": "Просмотр сайта как пользователь", "user.consents_view": "Просмотр согласий", "user.block": "Заблокирован", "user.unblock": "Разблокирован",
      "user.delete_request": "Запущено удаление аккаунта", "role.grant": "Дана роль", "role.revoke": "Снята роль", "booking.cancel": "Отменён урок", "complaint.status": "Решение по жалобе",
      "student.plan": "Записан набор уроков", "student.plan_confirm": "Подтверждена оплата ученика", "student.plan_reject": "Оплата ученика не найдена", "student.plan_refund": "Возврат ученику",
      "tutor.status": "Статус преподавателя", "tutor.subscription": "Подписка преподавателя", "tutor.subscription_refund": "Возврат преподавателю", "tutor.document_check": "Проверен документ",
      "tutor.strikes_alert": "Много пропусков у преподавателя",
    } as Record<string, string>,
    field: {
      status: "Статус", resolution: "Решение", reason: "Причина", roles: "Роли", role: "Роль", paidUntil: "Оплачено до", method: "Способ", months: "Месяцев", amountKzt: "Сумма, ₸", note: "Заметка",
      lessons: "Уроков", action: "Действие", documentType: "Документ", last4: "Последние цифры", name: "Название", lessonsLeft: "Осталось уроков", clubPassesLeft: "Осталось пропусков", days: "Дней", period: "Период", given: "Подарено людям", auto: "Повторять автоматически", tags: "Метки", clubPasses: "Пропусков в клуб", validDays: "Действует дней", strikes: "Пропусков", hidden: "Скрыто",
    } as Record<string, string>,
    value: {
      new: "новая", in_review: "на проверке", resolved: "решена", rejected: "отклонена", applicant: "заявка", approved: "одобрен", suspended: "приостановлен", disabled: "отключён", active: "активен",
      blocked: "заблокирован", student: "Ученик", tutor: "Преподаватель", methodist: "Методист", admin: "Админ", paused: "на паузе", finished: "завершён", trial: "бесплатно", manual: "оплата", refund: "возврат", hide: "скрыть", show: "вернуть", true: "да", false: "нет",
    } as Record<string, string>,
  },
  kk: {
    booking: {
      booked: "Белгіленген", in_progress: "Қазір өтуде", completed: "Өткізілді", cancelled_by_student: "Оқушы тоқтатты", cancelled_by_tutor: "Оқытушы тоқтатты",
      cancelled_by_admin: "Мектеп тоқтатты", no_show_student: "Оқушы келмеді", no_show_tutor: "Оқытушы келмеді", missed: "Ешкім келмеді", disputed: "Дау",
    } as Record<string, string>,
    late: "кеш тоқтатылды",
    action: {
      "gift.trial_days": "Сынақ кезеңі өзгертілді", "gift.create": "Сабақтар сыйланды", "gift.status": "Сыйлық өзгертілді", "student.tags": "Оқушы белгілері", "expense.add": "Шығыс қосылды", "expense.update": "Шығыс өзгертілді", "expense.delete": "Шығыс жойылды", "launch.item": "Іске қосу қадамы белгіленді", "booking.test_lesson": "Сынақ сабағы басталды",
      "user.view": "Карточка ашылды", "user.view_as": "Сайтты пайдаланушы ретінде қарау", "user.consents_view": "Келісімдерді қарау", "user.block": "Бұғатталды", "user.unblock": "Бұғаттан шығарылды",
      "user.delete_request": "Аккаунтты жою басталды", "role.grant": "Рөл берілді", "role.revoke": "Рөл алынды", "booking.cancel": "Сабақ тоқтатылды", "complaint.status": "Шағым бойынша шешім",
      "student.plan": "Сабақ жинағы жазылды", "student.plan_confirm": "Оқушы төлемі расталды", "student.plan_reject": "Оқушы төлемі табылмады", "student.plan_refund": "Оқушыға қайтару",
      "tutor.status": "Оқытушы күйі", "tutor.subscription": "Оқытушы жазылымы", "tutor.subscription_refund": "Оқытушыға қайтару", "tutor.document_check": "Құжат тексерілді",
      "tutor.strikes_alert": "Оқытушыда өткізіп алу көп",
    } as Record<string, string>,
    field: {
      status: "Күйі", resolution: "Шешім", reason: "Себебі", roles: "Рөлдер", role: "Рөл", paidUntil: "Төленген мерзімі", method: "Тәсілі", months: "Ай саны", amountKzt: "Сома, ₸", note: "Ескертпе",
      lessons: "Сабақ саны", action: "Әрекет", documentType: "Құжат", last4: "Соңғы сандары", name: "Атауы", lessonsLeft: "Қалған сабақ", clubPassesLeft: "Қалған рұқсат", days: "Күн", period: "Кезең", given: "Сыйланған адам саны", auto: "Автоматты қайталау", tags: "Белгілер", clubPasses: "Клубқа рұқсат", validDays: "Жарамды күн саны", strikes: "Өткізіп алу", hidden: "Жасырылған",
    } as Record<string, string>,
    value: {
      new: "жаңа", in_review: "тексерілуде", resolved: "шешілді", rejected: "қабылданбады", applicant: "өтінім", approved: "мақұлданған", suspended: "тоқтатылған", disabled: "өшірілген", active: "белсенді",
      blocked: "бұғатталған", student: "Оқушы", tutor: "Оқытушы", methodist: "Әдіскер", admin: "Әкімші", paused: "үзілісте", finished: "аяқталған", trial: "тегін", manual: "төлем", refund: "қайтару", hide: "жасыру", show: "қайтару", true: "иә", false: "жоқ",
    } as Record<string, string>,
  },
};

export const bookingWord = (status: string, lang: Locale) => WORDS[lang].booking[status] ?? status;

/** Only free text the admin or the person wrote is left as it is; codes and dates become words. */
export function wordValue(v: unknown, lang: Locale, field?: string): string {
  if (v == null || v === "") return "—";
  if (Array.isArray(v)) return v.map((x) => wordValue(x, lang)).join(", ") || "—";
  if (typeof v === "object") return JSON.stringify(v);
  const s = String(v);
  if (field === "note" || field === "reason" || field === "resolution") return s;
  if (/^\d{4}-\d\d-\d\dT/.test(s)) return new Date(s).toLocaleDateString(lang === "kk" ? "kk-KZ" : "ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Asia/Almaty" });
  return WORDS[lang].value[s] ?? WORDS[lang].booking[s] ?? s;
}
