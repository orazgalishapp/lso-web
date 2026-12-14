import { parseDetective } from "./validate";
import { SCENES } from "./scenes";
import type { Locale } from "@/i18n/config";
import type { RoundMap, TemplateId } from "./types";

/**
 * A missed round as two short lines for «Мои ошибки»: what was asked (`wrong`, the «было» side) and the right answer.
 * English stays English; translations come from the round itself. Max 300 characters each (API limit).
 */
export function roundText<T extends TemplateId>(template: T, round: RoundMap[T], lang: Locale): { wrong: string; right: string } {
  const cut = (s: string) => (s.length > 300 ? s.slice(0, 297) + "…" : s) || "—";
  const r = round as RoundMap[TemplateId];
  const pick = (): { wrong: string; right: string } => {
    switch (template) {
      case "builder": {
        const x = r as RoundMap["builder"];
        return {
          wrong: x.prompt?.[lang] ?? [...x.tiles].sort().join(" / "),
          right: x.tiles.join(" "),
        };
      }
      case "machine": {
        const x = r as RoundMap["machine"];
        return { wrong: `${x.source} → ${x.change}`, right: x.tiles.join(" ") };
      }
      case "timeline": {
        const x = r as RoundMap["timeline"];
        return { wrong: x.sentence, right: x.events.join(" → ") };
      }
      case "detective": {
        const parts = parseDetective((r as RoundMap["detective"]).text) ?? [];
        const wrong = parts
          .map((p) => ("wrong" in p ? p.wrong + p.after : p.text))
          .join("");
        const right = parts
          .map((p) => ("right" in p ? p.right + p.after : p.text))
          .join("");
        return { wrong, right };
      }
      case "pairs": {
        const x = r as RoundMap["pairs"];
        return {
          wrong: x.pairs.map((p) => p[0]).join(", "),
          right: x.pairs.map((p) => `${p[0]} — ${p[1]}`).join("; "),
        };
      }
      case "truefalse": {
        const x = r as RoundMap["truefalse"];
        return {
          wrong: x.sentence,
          right: x.correct ? x.sentence : (x.fix ?? x.sentence),
        };
      }
      case "sort": {
        const x = r as RoundMap["sort"];
        return {
          wrong: x.items.map((i) => i.text).join(", "),
          right: x.buckets
            .map(
              (b, bi) =>
                `${b}: ${x.items
                  .filter((i) => i.bucket === bi)
                  .map((i) => i.text)
                  .join(", ")}`,
            )
            .join("; "),
        };
      }
      case "spell": {
        const x = r as RoundMap["spell"];
        return { wrong: x.clue[lang], right: x.word };
      }
      case "headline": {
        const x = r as RoundMap["headline"];
        return {
          wrong: `${x.headline} — ${x.sentence}`,
          right: x.sentence.replace("___", x.options[x.answer] ?? "___"),
        };
      }
      case "domino": {
        const x = r as RoundMap["domino"];
        return {
          wrong: x.sentence,
          right: x.sentence.replace("___", x.options[x.answer] ?? "___"),
        };
      }
      case "where": {
        const x = r as RoundMap["where"];
        return {
          wrong: `the ${x.thing} … the box`,
          right: `The ${x.thing} is ${x.place} the box.`,
        };
      }
      case "ruler": {
        const x = r as RoundMap["ruler"];
        return {
          wrong: x.sentence ?? x.phrase,
          right: `${x.zones[x.answer] ?? ""} ${x.phrase}`.trim(),
        };
      }
      case "ladder": {
        const x = r as RoundMap["ladder"];
        return {
          wrong: `${x.forms[0]} (${x.meaning[lang]})`,
          right: x.forms.join(" — "),
        };
      }
      case "scene": {
        const x = r as RoundMap["scene"];
        const kinds = SCENES[x.scene].kinds;
        return {
          wrong: x.find.map((f) => f.clue).join("; "),
          right: x.find
            .map(
              (f) =>
                `${kinds[f.thing]?.word ?? f.thing} — ${kinds[f.thing]?.[lang] ?? ""}`,
            )
            .join("; "),
        };
      }
      default:
        return { wrong: "—", right: "—" };
    }
  };
  const t = pick();
  return { wrong: cut(t.wrong), right: cut(t.right) };
}
