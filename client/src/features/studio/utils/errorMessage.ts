export const message = (code: string): string =>
  ({
    UNAUTHORIZED: "Sitzung abgelaufen. Bitte erneut anmelden.",
    ORIGIN_REJECTED: "Adresse stimmt nicht mit APP_ORIGIN überein.",
    CSRF_REJECTED: "Sicherheitstoken abgelaufen. Bitte neu anmelden.",
    LEGAL_REVIEW_REQUIRED:
      "Vor Veröffentlichung müssen Impressum und Datenschutz in allen Sprachen geprüft und freigegeben sein.",
    INVALID_DOCUMENT: "Bitte prüfen Sie alle Eingaben und Medienzuordnungen.",
    UNSUPPORTED_MEDIA: "Dieses Dateiformat wird nicht unterstützt.",
    FILE_TOO_LARGE: "Datei zu groß (maximal 100 MB).",
    IMAGE_TOO_LARGE: "Bild zu groß (maximal 25 MB).",
    MEDIA_IN_USE:
      "Medium wird noch im Entwurf oder in der veröffentlichten Website verwendet.",
    INVALID_LOGIN: "E-Mail oder Passwort ist falsch.",
    INVALID_CODE:
      "Sicherheitscode ungültig, abgelaufen oder bereits verwendet. Bitte neuen Code abwarten.",
    MFA_ENROLLMENT_REQUIRED:
      "2FA muss vor dem Produktionsbetrieb lokal eingerichtet werden.",
    TOTP_REQUIRED:
      "Bitte geben Sie den Authenticator- oder Wiederherstellungscode ein.",
    TOO_MANY_ATTEMPTS: "Zu viele Versuche. Bitte später erneut versuchen.",
    INVALID_PASSWORD: "Passwort ist falsch.",
    INVALID_PASSWORD_OR_CODE: "Passwort oder Sicherheitscode falsch.",
    DATE_ALREADY_CONFIRMED:
      "Für dieses Datum gibt es bereits eine bestätigte Anfrage.",
    RATE_LIMIT: "Zu viele Anfragen. Bitte etwas warten.",
  })[code] ||
  "Aktion nicht möglich. Bitte Eingaben prüfen und erneut versuchen.";
