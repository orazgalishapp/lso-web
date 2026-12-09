import type { SceneId } from "@/lib/games/scenes";
import { AIRPORT_ART, AirportBackground } from "./airport";
import { KITCHEN_ART, KitchenBackground } from "./kitchen";
import type { Art } from "./kit";
import { OFFICE_ART, OfficeBackground } from "./office";
import { STREET_ART, StreetBackground } from "./street";

/** Drawings of every findable object, per picture. */
export const ART: Record<SceneId, Record<string, Art>> = { street: STREET_ART, kitchen: KITCHEN_ART, office: OFFICE_ART, airport: AIRPORT_ART };

/** Everything in a picture that is not a findable object. */
export const BACKGROUND: Record<SceneId, Art> = { street: StreetBackground, kitchen: KitchenBackground, office: OfficeBackground, airport: AirportBackground };
