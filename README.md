# Pfotenjagd

Beutejagd auf dem Bildschirm für Katzen. Reine Web-App ohne Build-Schritt.

## Veröffentlichen

1. Alle Dateien in das Hauptverzeichnis eines Repositorys hochladen (`index.html` liegt ganz oben).
2. Settings > Pages > Deploy from a branch > `main`, `/ (root)` > Save.

## Neue Beute hinzufügen

In `index.html` einen Eintrag in `KIND` (Bewegungsstil) und eine Zeichenfunktion gleichen Namens in `DRAW` anlegen.

Beim ersten Start legt man seine Katzen an (Foto, Name, Alter). Fotos, Werte und Einstellungen liegen nur im Browser des jeweiligen Geräts. Jede Katze hat ein Profil mit einzelnen Runden, die Seite kann sie als Text kopieren und als Datei sichern oder laden.

## 3D-Darstellung

`tiere3d.js` zeichnet die Tiere räumlich mit `three.min.js` (Three.js r160, MIT-Lizenz). Ohne WebGL oder auf langsamen Geräten zeigt die App automatisch die flache Zeichnung aus `index.html`.


## Fenster-Spiel

`fenster.js` enthält die vier Aussichten (Waldlichtung, Korallenriff, Robbenbecken, Terrarium) mit Blick auf Augenhöhe. Neue Aussicht: Eintrag in `SZENEN`, neues Tier: Körper in `BAU`, Verhalten in `ART`.
