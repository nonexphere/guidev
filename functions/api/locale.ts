import { json } from "../_lib/http";
import type { PagesContext } from "../types";

export async function onRequestGet(context: PagesContext) {
  const country =
    context.request.headers.get("CF-IPCountry") ||
    context.request.headers.get("cf-ipcountry") ||
    "XX";
  const lang = country.toUpperCase() === "BR" ? "pt" : "en";
  return json({ country, lang }, { cache: "private" });
}
