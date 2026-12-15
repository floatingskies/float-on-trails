---
title: "CachyOS, Niri und wo die Grenze der Toleranz liegt"
date: "2026-12-15"
leitura: 7
tags: [linux, gesellschaft, meinung]
summary: "Ich habe Omarchy gegen CachyOS mit Niri getauscht, der Amriel Shell ist mein Zuhause geworden, und ich musste entscheiden, was ich mit dem Geld und den Meinungen der Person mache, die die Software schreibt, die ich nutze."
---

Das hier ist Meinung. Der erste Teil handelt von meinem neuen Setup. Der zweite
von DHH, Omarchy und einer Frage, die ich lange aufschiebe: Wie weit toleriert
man jemanden mit unglücklichen Kommentaren.

## Das neue Setup

Ich habe Omarchy verlassen und bin zu **CachyOS mit Niri** gegangen. CachyOS ist
Arch mit für die Maschine gebauten Paketen und einem Installer, der mich keine
Befehle auswendig lernen lässt. Niri ist ein Fenster-Compositor mit Spalten, die
seitlich scrollen. Es gibt keine Titelleiste, kein Minimieren, und ich ordne
Fenster jetzt mit einer Taste statt mit der Maus. Auf dem kleinen Bildschirm
meines Laptops hat das meinen Tag verändert.

Der **Amriel Shell** kam mit, und er ist nicht das Standard-Noctalia. Die
Amriel-Dateien bringen ihre eigene Noctalia-Konfiguration und das Plugin
`amriel/amriel` mit, das Menü, Widget-Regal, Einstellungen und die Widgets der
Leiste zeichnet. Noctalia bleibt nur als Basis für Leiste, Benachrichtigungen,
Sperrbildschirm und Hintergrund. Wer Amriel installiert, sieht nicht das
Werkslayout, sondern meines.

Am besten gefällt mir am Ganzen: `amriel-doctor` sagt mir, was kaputt ist, bevor
ich einen Nachmittag verliere, das Panel für die Tasten liest `niri/config.kdl`
und übersetzt jede Taste, und CachyOS aktualisiert ohne Drama. Es ist ein
Desktop, den ich ganz verstehe, Datei für Datei.

## Was mich an Omarchy störte

Omarchy ist schön und hat ein echtes Problem gelöst: viele Menschen bekamen ein
Hyprland, das funktioniert, ohne zwanzig Dateien zu bearbeiten. Gegen das
visuelle Ergebnis habe ich nichts.

Meine Probleme waren andere. Das erste ist Hyprland als Basis. Die Community des
Projekts hatte hässliche Streitereien, in denen Menschen im Namen der
„Meinungsfreiheit“ schlecht behandelt wurden, und ich wollte nicht, dass mein
Desktop von dieser Stimmung abhängt. Niri gibt mir, was ich wollte, ohne dieses
Gepäck.

Das zweite ist der Ton von „der eine richtige Weg“. Omarchy ist nicht nur eine
Konfiguration; es ist eine Meinung darüber, wie alle einen Computer nutzen
sollten, verpackt in Videos und einer gewissen Sicherheit, dass alle, die
widersprechen, hinterher sind. Das ermüdet.

Und das dritte ist das Geld, das ich in einem eigenen Abschnitt behandle, weil
es dort ernst wird.

## DHH

Omarchy hat einen Autor, und der Autor hat ein Blog. Im Januar 2025
veröffentlichte er [Failed integration and the fall of multiculturalism](https://world.hey.com/dhh/failed-integration-and-the-fall-of-multiculturalism-77296314)
und schrieb, die Integration von Einwanderern in Europa sei gescheitert und der
Multikulturalismus gefallen. Im Juli 2026 kam ein schlimmerer Text,
[Wolves, sheep, and gypsies](https://world.hey.com/dhh/wolves-sheep-and-gypsies-ba44af6a),
in dem er Roma mit einer Wolfspopulation vergleicht und schreibt, wenn Wölfe
über die Grenze gehen, sei die Antwort zu schießen, und wenn Roma öffentlichen
Raum besetzen, sei die Antwort zu deportieren. [The Verge](https://www.theverge.com/tech/988536/1password-dhh-linux-controversy)
fasste den Fall und das Chaos danach zusammen.

Ich tue hier nicht neutral. Ich bin Brasilianer, hetero und furry. In seiner
Teilung in Wölfe, Schafe und Roma bin ich nicht in der Gruppe der Schafe. Wenn
ich in dieses Gespräch auf demselben Boden wie er treten würde, mit demselben
Recht zu sprechen, käme ich nicht heil heraus: das Argument, das er baut,
behandelt mich als Problem, das gelöst wird, nicht als Person, die gehört wird.
Das klingt vielleicht übertrieben für jemanden, der ein Blog liest. Für alle,
die schon als „Diversität“ in einer Tabelle behandelt wurden, ist es das nicht.

Und es ist nicht nur der Text. Er ist derselbe Autor, der politische Änderungen
in Dänemark feierte, die Einwanderer wegen ihrer Herkunft als Verdächtige
behandeln. Ein Mensch kann in Ruby genial und in Politik schrecklich sein,
gleichzeitig. Beides ist wahr, und ich muss nicht eines wählen, um über das zu
sprechen, was er schreibt.

## Das Geld

2026 kündigte 1Password 300 Tausend Dollar für die Stiftung an, die Omarchy
trägt, und 37signals, DHHs eigene Firma, weitere 300 Tausend. Die Firma
antwortete, das Geld gehe an die Stiftung, nicht an die Person, und sei keine
Zustimmung zu seinen Meinungen.

Ich verstehe den juristischen Unterschied. Aber Geld ist nicht neutral. Eine
Stiftung hilft, Server, Events und Entwickler zu bezahlen, und das vergrößert
die Reichweite der Person im Zentrum der Marke. Das zu sagen ist keine Zensur;
es ist Buchhaltung.

Darum trenne ich die Dinge. Eine Distro herunterladen, die Dokumentation lesen
und ein freies Werkzeug nutzen ist nicht dasselbe wie einen Scheck
unterschreiben oder das Projekt bewerben. Das erste ist Nutzung, das zweite ist
Unterstützung. Ich schicke kein Geld, ich mache keine Werbung, und ich sage
warum, wenn das Thema kommt. Und ich halte mein Setup austauschbar, denn von
einer Person abzuhängen ist immer ein Risiko.

## Wo die Grenze der Toleranz liegt

Toleranz ist kein Selbstmordvertrag. Karl Popper schrieb, eine offene
Gesellschaft, die alles toleriert, auch die Intoleranten, werde von ihnen
zerstört. Ich stimme der Idee zu, aber ich finde, sie wird zu eilig benutzt.

Die Grenze ist für mich nicht der Geschmack. Unhöflich sein, falsch liegen, eine
unpopuläre Meinung über Code oder Geld haben reicht nicht. Wäre das die Regel,
wäre ich aus jedem Gespräch draußen. Die Grenze ist der Schaden: die Ausweisung
einer Gruppe fordern, Menschen mit Tieren vergleichen, eine Herkunft zum
Verdacht machen. Das ist kein Streit, das ist eine Drohung im Mantel eines
Arguments.

Und die Antwort darauf ist nicht, dass der Staat jemanden zum Schweigen bringt.
Ich will keine Meinungspolizei. Ich will, dass die Community tut, was sie schon
kann: nicht finanzieren, nicht bewerben, nicht so tun, als sei es nur
„Kontroverse“, und den Grund klar sagen. Soziale Folge ist etwas anderes als
Zensur, und diesen Unterschied halte ich fest.

Ich will auch keinen Reinheitstest für jedes Programm. Ein System machen
Hunderte Menschen, und ich prüfe nicht jeden Kopf, bevor ich ein Terminal
öffne. Aber wenn Marke, Bühne und Geld nur ein Gesicht haben, wähle ich einen
anderen Weg. Das habe ich mit Omarchy getan, und es war keine Wut: es war
Bequemlichkeit.

## Wie ich ende

CachyOS mit Niri bleibt. Der Amriel Shell bleibt. Omarchy ging nicht, weil die
Konfiguration schlecht ist, sondern weil ich meinen Desktop nicht auf einer
Stimme bauen will, die mich als Problem behandelt.

Der Code ist offen und bleibt offen. Eine gute Idee hört nicht auf, gut zu sein,
weil jemand sie geschrieben hat. Aber ich muss nicht im Haus von jemandem wohnen,
um von ihm zu lernen, und ich muss kein Geld schicken, um zu beweisen, dass ich
gelernt habe.

Wenn du anderer Meinung bist, ist das in Ordnung. Es ist mein Blog, und ich
schreibe, was ich denke.
