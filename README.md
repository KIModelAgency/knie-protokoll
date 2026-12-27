# Knie-Protokoll

Trainings-Tracker für die Knietherapie (Beinstrecker) mit drei Bereichen:

- **Training:** Satz für Satz bedienen, Gewicht eintippen oder ±2,5 kg. Die Pause wird nur gezählt. Es gibt keine feste Satzzahl: „Training beenden“ geht nach jedem Satz, danach folgt die Frage nach dem Knie.
- **Auswertung:** Übersicht mit den letzten 4 Wochen, Erholung und Verlaufskurven. Dahinter liegt die Unterseite „Alle Trainings“ mit Einzelsätzen, Nachtragen, Ändern, CSV und Bericht für den Arzttermin.
- **Mobility:** Faszientraining abhaken, Hinweis am Tag nach dem Training und Kalendertermin.

Die ganze App steckt in **einer Datei** (`index.html`). Es gibt keinen Build-Schritt und keinen Server-Code.

| Datei | Zweck |
|---|---|
| `index.html` | die App |
| `manifest.webmanifest` | Name, Farben und Icon für den Home-Bildschirm |
| `sw.js` | Offline-Modus (die App startet auch ohne Netz) |
| `icons/` | App-Icons |

> Hinweis: Das Protokoll ersetzt keine ärztliche Beratung.

---

## So kommt die App aufs Handy

### Option A: Claude-Version nutzen (kein Setup)
Öffne das Artifact „Knie-Protokoll“ in der Claude-App auf dem Handy. Die Daten liegen in deinem Claude-Konto und sind auf allen Geräten gleich. Das ist der schnellste Weg, aber die App läuft dann nur innerhalb von Claude.

### Option B: GitHub Pages (kostenlos, eigene Adresse)
Ergebnis: `https://<dein-name>.github.io/knie-protokoll/`

1. Bei GitHub Free muss das Repository für Pages **öffentlich** sein. Dazu gehst du auf *Settings → General → Danger Zone → Change visibility*. Deine Trainingsdaten liegen trotzdem nur auf deinem Handy, nicht im Repository. Mit GitHub Pro geht Pages auch privat.
2. Öffne *Settings → Pages → Build and deployment*. Wähle *Source: Deploy from a branch*, *Branch: `main`* und den Ordner */ (root)* und tippe auf *Save*.
3. Nach 1 bis 2 Minuten ist die Adresse aktiv. Du findest sie oben auf der Pages-Seite.
4. Auf dem Handy öffnen und auf den Home-Bildschirm legen (siehe unten).

### Option C: Netlify oder Cloudflare Pages (kostenlos, Repository bleibt privat)
1. Konto anlegen auf [netlify.com](https://www.netlify.com) oder [pages.cloudflare.com](https://pages.cloudflare.com), am einfachsten mit „Mit GitHub anmelden“.
2. *Add new site / Create project → Import from GitHub* und `knie-protokoll` auswählen.
3. Build-Befehl leer lassen. Als Ausgabeordner `/` angeben (bei Cloudflare: Framework „None“).
4. Deploy. Du bekommst eine Adresse wie `knie-protokoll.netlify.app` bzw. `knie-protokoll.pages.dev`. Jede Änderung im Repository wird automatisch veröffentlicht.

### Auf den Home-Bildschirm legen
- **iPhone (Safari):** Teilen-Symbol, dann *Zum Home-Bildschirm*.
- **Android (Chrome):** Menü ⋮, dann *App installieren* bzw. *Zum Startbildschirm hinzufügen*.

Danach startet die App wie eine normale App im Vollbild, auch ohne Internet.

---

## Wo werden die Daten gespeichert?

In den Optionen B und C speichert die App alles **auf dem Handy**, im Speicher des Browsers. Es gibt kein Konto und keinen Server, und niemand sonst sieht die Daten.

Darauf solltest du achten:
- Öffne die App über das Icon auf dem Home-Bildschirm. Safari kann Daten von Websites löschen, die länger nicht besucht wurden. Für installierte Apps gilt das nicht.
- Unter *Einstellungen → Daten sichern* kannst du regelmäßig ein **Backup herunterladen**, z. B. einmal im Monat in iCloud Drive oder Google Drive. Mit *Backup einspielen* holst du die Daten auf ein neues Handy.
- **Umzug aus der Claude-Version:** Dort *Backup herunterladen*, dann in der Handy-App *Backup einspielen*. Doppelte Einträge werden übersprungen.

### Später möglich: Sync zwischen mehreren Geräten
Willst du dieselben Daten auf Handy und Rechner, braucht die App ein kleines Backend mit Login, z. B. [Supabase](https://supabase.com) (kostenloser Tarif). Dafür ist ein Supabase-Projekt mit Tabelle und Login per E-Mail nötig, und die App muss angepasst werden. Das ist bewusst nicht Teil der ersten Version.

---

## Updates
Nach einer Änderung an `index.html` in `sw.js` die Zeile `const CACHE = 'knie-v9'` hochzählen (z. B. auf `knie-v10`). Dann lädt das Handy beim nächsten Öffnen die neue Version.

Updates dürfen keine Daten löschen:
- Die Speicher-Schlüssel `knie-protokoll-v1` (Trainings), `knie-protokoll-draft` (laufendes Training) und `knie-mobility-v1` (Mobility) nicht umbenennen, neue Felder nur ergänzen.
- Die Adresse der App nicht ändern, denn der Browser speichert die Daten je Adresse.
- Version 9 legt beim ersten Start eine unveränderte Kopie der Trainings unter `knie-protokoll-sicherung-v8` ab.
