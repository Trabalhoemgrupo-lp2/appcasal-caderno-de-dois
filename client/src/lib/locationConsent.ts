export type LocationConsentAction = "request" | "start" | "skip";

const CONSENT_PREFIX = "appcasal.location-consent";

export function locationConsentStorageKey(userId: string) {
  return `${CONSENT_PREFIX}:${userId}`;
}

export function getLocationConsentAction(
  storedPreference: string | null,
  geolocationAvailable: boolean,
): LocationConsentAction {
  if (!geolocationAvailable || storedPreference === "denied" || storedPreference === "paused") {
    return "skip";
  }

  return storedPreference === "granted" ? "start" : "request";
}
