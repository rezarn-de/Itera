/* ITERAS platform-only interface localisation. Stored document/result text is excluded. */
(() => {
  'use strict';
  const dictionary = new Map();
  const normalise = text => String(text).replace(/\s+/g, ' ').trim();
  const translations = {
  "Analyse": "Analysis",
  "Diagnose": "Assessment",
  "Lernhaus": "Learning Hub",
  "Dokumentenscanner": "Document scanner",
  "Zollanalyse": "Customs analysis",
  "Mitglieder": "Members",
  "Demnächst": "Coming soon",
  "Einstellungen": "Settings",
  "Neue Analyse": "New analysis",
  "Ihr Außenhandel. Ein Arbeitsbereich.": "Your foreign trade. One workspace.",
  "Ihr Außenhandel.": "Your foreign trade.",
  "Alles im Blick.": "Everything in view.",
  "Menü öffnen": "Open menu",
  "Alles Wichtige im Überblick": "Everything that matters at a glance",
  "Markteintritt & industrielle Kooperation: Deutschland - Lateinamerika": "Market entry & industrial cooperation: Germany – Latin America",
  "Sprache auswählen": "Choose language",
  "Abmelden": "Sign out",
  "Deutschland & Lateinamerika": "Germany & Latin America",
  "Aktualisieren": "Refresh",
  "Prüfen Sie Produkte, verstehen Sie Handelsdokumente und planen Sie Ihren nächsten Schritt mit Ihren aktuellen Analyseergebnissen.": "Review products, understand trade documents and plan your next steps using your latest analysis results.",
  "Zollanalyse starten": "Start customs analysis",
  "Dokument scannen": "Scan a document",
  "Ihre letzten Ergebnisse finden Sie direkt darunter.": "Your latest results appear below.",
  "Ihre letzte gespeicherte Diagnose": "Your latest saved assessment",
  "Diagnose wird geladen …": "Loading assessment …",
  "von 100": "out of 100",
  "Bereitschaft": "Readiness",
  "Nächster Handlungsschritt": "Next action",
  "Analysebereich öffnen": "Open analysis area",
  "Ihre zuletzt gespeicherten Ergebnisse": "Your latest saved results",
  "Zollanalysen werden geladen …": "Loading customs analyses …",
  "Neue Analyse & vollständiger Verlauf": "New analysis & full history",
  "Workshops in Vorbereitung": "Workshops in preparation",
  "Entdecken Sie das Zollglossar und die geplanten Lernangebote zu Zollprozessen, Import und Export sowie Geschäften in Lateinamerika.": "Explore the customs glossary and upcoming learning resources on customs processes, imports, exports and business in Latin America.",
  "Ihr Lernfortschritt": "Your learning progress",
  "Noch nicht verfügbar": "Not yet available",
  "Sobald die Lektionen verfügbar sind, können Sie hier Ihren Fortschritt verfolgen.": "Once lessons are available, you can track your progress here.",
  "Lernhaus entdecken": "Explore the Learning Hub",
  "Rechnungen, Packlisten und weitere Handelsdokumente in strukturierte Daten verwandeln. Erkannte Angaben prüfen, bearbeiten und exportieren.": "Turn invoices, packing lists and other trade documents into structured data. Review, edit and export extracted information.",
  "Dokumentdaten": "Document details",
  "Lieferant, Käufer, Datum und Dokumentnummer": "Supplier, buyer, date and document number",
  "Handelsdaten": "Trade data",
  "Beträge, Währung, Incoterm und Positionen": "Amounts, currency, Incoterm and line items",
  "Schnellscan öffnen": "Open quick scan",
  "PDF, JPG oder PNG · maximal 3 MB": "PDF, JPG or PNG · maximum 3 MB",
  "Analysebereich": "Analysis area",
  "Auf der Analyse-Seite werden alle gespeicherten Diagnoseergebnisse übersichtlich angezeigt, damit Scores, Prioritäten und weitere Details schnell erfasst werden können.": "View your saved assessment results, scores, priorities and details in one place.",
  "Neue Diagnose starten": "Start a new assessment",
  "Gesamtscore": "Overall score",
  "Stärkste Dimension": "Strongest dimension",
  "Noch keine Daten": "No data yet",
  "Priorität": "Priority",
  "Letzte Diagnose": "Latest assessment",
  "Verlauf": "History",
  "Die letzten gespeicherten Diagnosen": "Latest saved assessments",
  "Lade Diagnosen ...": "Loading assessments ...",
  "Noch keine Diagnose ausgewählt": "No assessment selected",
  "Sobald gespeicherte Ergebnisse vorhanden sind, können Sie links einen Eintrag auswählen und die Detailergebnisse hier laden.": "Once results have been saved, select an entry on the left to view its details here.",
  "Ausgewählte Diagnose": "Selected assessment",
  "Top-Prioritäten": "Top priorities",
  "Empfehlung": "Recommendation",
  "Vom Dokument zu strukturierten Daten": "From documents to structured data",
  "Laden Sie eine Handelsrechnung, Packliste oder ein anderes Handelsdokument hoch. Prüfen und bearbeiten Sie die erkannten Angaben, bevor Sie die Daten exportieren.": "Upload a commercial invoice, packing list or another trade document. Review and edit the extracted information before exporting it.",
  "Dokument auswählen oder hierher ziehen": "Choose a document or drag it here",
  "PDF, JPG oder PNG · maximal 3 MB · eine Datei pro Analyse": "PDF, JPG or PNG · maximum 3 MB · one file per analysis",
  "Dokument analysieren": "Analyse document",
  "Extrahierte Angaben": "Extracted information",
  "JSON exportieren": "Export JSON",
  "CSV exportieren": "Export CSV",
  "Erkannte Positionen": "Extracted line items",
  "Beschreibung": "Description",
  "Artikelnummer": "Item number",
  "Menge": "Quantity",
  "Einheit": "Unit",
  "Einzelpreis": "Unit price",
  "Positionsbetrag": "Line total",
  "Keine Produktpositionen erkannt.": "No product line items detected.",
  "Weitere Angaben": "Additional information",
  "Hinweise zur Extraktion": "Extraction notes",
  "Strukturierte Daten ansehen": "View structured data",
  "Diagnose-Fragebogen": "Assessment questionnaire",
  "Starten Sie den interaktiven Diagnose-Fragebogen. Die Antworten dienen als Grundlage für die KI-Bewertung der fünf Dimensionen und die spätere Analyse.": "Start the interactive assessment questionnaire. Your answers form the basis for the AI assessment of the five dimensions and subsequent analysis.",
  "Fragebogen ausfüllen": "Complete questionnaire",
  "Beantworten Sie die Fragen zur aktuellen Markteintritts- und Kooperationssituation.": "Answer questions about your current market entry and cooperation activities.",
  "Dimensionen bewerten": "Assess dimensions",
  "Marktbereitschaft, Organisation, Entscheidungen, Compliance und Kultur.": "Market readiness, organisation, decisions, compliance and culture.",
  "Output vorbereiten": "Prepare results",
  "Grundlage für Playbook, Empfehlungen und Trainingsmaßnahmen.": "A basis for a playbook, recommendations and training activities.",
  "KI-gestützte Diagnose · 5 Dimensionen · ~20 Minuten": "AI-assisted assessment · 5 dimensions · ~20 minutes",
  "Aktiv": "Active",
  "Füllen Sie den interaktiven Fragebogen aus und erhalten Sie sofort eine KI-gestützte Bewertung Ihrer grenzüberschreitenden Bereitschaft in 5 Dimensionen.": "Complete the interactive questionnaire to receive an AI-assisted assessment of your cross-border readiness across five dimensions.",
  "Diagnose starten": "Start assessment",
  "Wissen für Ihre nächsten Schritte": "Knowledge for your next steps",
  "Willkommen im Lernhaus": "Welcome to the Learning Hub",
  "Verstehen Sie Zollprozesse, bereiten Sie Ihr Lateinamerika-Geschäft vor und entdecken Sie wichtige Begriffe des internationalen Handels.": "Understand customs processes, prepare your Latin American business activities and explore key international trade terms.",
  "Workshops entdecken": "Explore workshops",
  "Zum Glossar": "Open glossary",
  "Workshops & Lektionen": "Workshops & lessons",
  "Diese Lernangebote werden vorbereitet. Die Lektionen sind noch nicht verfügbar.": "These learning resources are being prepared. Lessons are not yet available.",
  "Zoll verstehen": "Understanding customs",
  "Grundlagen für die Einordnung Ihrer Produkte und die Vorbereitung einer Zollanalyse.": "The basics of classifying your products and preparing a customs analysis.",
  "HS-Codes und nationale Tarifnummern": "HS codes and national tariff codes",
  "Produktmerkmale für die Klassifizierung": "Product characteristics for classification",
  "Zollwert, Zollsätze und Warenursprung": "Customs value, duty rates and product origin",
  "In Vorbereitung": "In preparation",
  "Geschäft in Lateinamerika": "Business in Latin America",
  "Märkte gezielt betrachten und die Zusammenarbeit mit lokalen Partnern vorbereiten.": "Assess markets and prepare to work with local partners.",
  "Zielmärkte vergleichen und auswählen": "Compare and select target markets",
  "Vertriebspartner finden und bewerten": "Find and evaluate distribution partners",
  "Kommunikation und Geschäftsbeziehungen": "Communication and business relationships",
  "Import & Export vorbereiten": "Preparing imports & exports",
  "Informationen, Dokumente und Zuständigkeiten für Ihre Warenbewegungen zusammenführen.": "Bring together information, documents and responsibilities for your shipments.",
  "Handelsrechnung und Packliste verstehen": "Understand commercial invoices and packing lists",
  "Lieferbedingungen und Verantwortlichkeiten": "Delivery terms and responsibilities",
  "Eine Import- und Export-Checkliste erstellen": "Create an import and export checklist",
  "Wissen von A bis Z": "Knowledge from A to Z",
  "Zoll & Außenhandel": "Customs & foreign trade",
  "Begriffe rund um Warenklassifizierung, Zölle und internationalen Handel. Suchen Sie nach einem Begriff oder entdecken Sie das Glossar nach Anfangsbuchstaben und Themen.": "Terms related to product classification, customs duties and international trade. Search for a term or browse by first letter and topic.",
  "Begriff suchen": "Search for a term",
  "Zum Beispiel: HS-Code, Zollwert oder Präferenz": "For example: HS code, customs value or preference",
  "Anfangsbuchstabe": "First letter",
  "Nach Anfangsbuchstaben filtern": "Filter by first letter",
  "Themenbereich": "Topic",
  "Nach Themenbereich filtern": "Filter by topic",
  "Filter zurücksetzen": "Reset filters",
  "Bitte aktivieren Sie JavaScript, um das Glossar zu verwenden.": "Please enable JavaScript to use the glossary.",
  "Tarifklassifizierung": "Tariff classification",
  "Laden Sie eine Produktliste als PDF hoch. Das System extrahiert automatisch die Produkte, ordnet sie den entsprechenden Zolltarifkategorien zu und zeigt die Ergebnisse strukturiert an.": "Upload a product list as a PDF. The system extracts products, assigns customs tariff categories and displays structured results.",
  "Unterstützt: PDF-Dateien bis 5 MB": "Supported: PDF files up to 5 MB",
  "PDF hochladen": "Upload PDF",
  "Daten extrahieren": "Extract data",
  "Tarifzuordnung": "Tariff classification",
  "Ergebnisse anzeigen": "View results",
  "Im Vollzugang nutzen Sie Zollanalysen ohne Demo-Begrenzung.": "Full access includes customs analyses without the demo limit.",
  "Vollzugang anfragen": "Request full access",
  "PDF-Datei hochladen": "Upload PDF file",
  "PDF hier ablegen oder klicken zum Auswählen": "Drop a PDF here or click to choose",
  "Produktlisten, Rechnungen, Kataloge – PDF bis 5 MB": "Product lists, invoices, catalogues – PDF up to 5 MB",
  "Datei auswählen": "Choose file",
  "PDF-Vorschau öffnen": "Open PDF preview",
  "Datei entfernen": "Remove file",
  "Zielland auswählen": "Choose destination country",
  "Bitte auswählen": "Please select",
  "Mexiko": "Mexico",
  "Argentinien": "Argentina",
  "Bolivien": "Bolivia",
  "Brasilien": "Brazil",
  "Kolumbien": "Colombia",
  "Die Tarifklassifizierung wird auf das ausgewählte Land ausgerichtet.": "Tariff classification will be based on the selected country.",
  "PDF-Vorschau": "PDF preview",
  "Vorschau schließen": "Close preview",
  "Keine PDF zur Vorschau verfügbar.": "No PDF available to preview.",
  "Analyse starten": "Start analysis",
  "Verarbeitung läuft…": "Processing…",
  "PDF wird analysiert und Tarife werden zugeordnet": "Analysing PDF and assigning tariff codes",
  "Speichern erneut versuchen": "Retry saving",
  "Produkte erkannt": "Products detected",
  "Kategorien": "Categories",
  "Zugeordnet": "Classified",
  "Prüfung nötig": "Review needed",
  "Klassifizierungsergebnisse": "Classification results",
  "Produkte und ihre Zolltarifnummern": "Products and their customs tariff codes",
  "Produktbezeichnung": "Product description",
  "HS-Code": "HS code",
  "Kategorie": "Category",
  "Zollsatz": "Duty rate",
  "Konfidenz": "Confidence",
  "Rohdaten (JSON)": "Raw data (JSON)",
  "Ein-/ausblenden": "Show/hide",
  "Neue Analyse starten": "Start a new analysis",
  "Fehler bei der Analyse": "Analysis failed",
  "Erneut versuchen": "Try again",
  "Vergangene Zollanalysen": "Previous customs analyses",
  "Ihre gespeicherten Produkte und Ergebnisse nach Zielland.": "Your saved products and results by destination country.",
  "Verlauf wird geladen …": "Loading history …",
  "Weitere laden": "Load more",
  "Derzeit nur auf Supabase": "Currently managed in Supabase",
  "Profil": "Profile",
  "Benutzer- und Unternehmensdaten": "User and company information",
  "Sicherheit": "Security",
  "Login, Passwort und Zugriff": "Sign-in, password and access",
  "© 2026 Iteras. Alle Rechte vorbehalten.": "© 2026 Iteras. All rights reserved.",
  "Datenschutz": "Privacy policy",
  "Impressum": "Legal notice",
  "Support kontaktieren": "Contact support",
  "Anmeldung erforderlich.": "Please sign in.",
  "Kontozugriff konnte nicht geprüft werden.": "Account access could not be verified.",
  "Ihre Demo-Zollanalyse wurde verwendet. Ihre gespeicherten Ergebnisse bleiben verfügbar.": "You have used your demo customs analysis. Your saved results remain available.",
  "Für Ihr Konto läuft bereits eine Zollanalyse. Bitte warten Sie auf das Ergebnis.": "A customs analysis is already running for your account. Please wait for the result.",
  "Demozugang: Eine erfolgreiche Zollanalyse enthalten. Fehlgeschlagene Analysen verbrauchen das Guthaben nicht.": "Demo access includes one successful customs analysis. Failed analyses do not use your allowance.",
  "Ihr Demo-Status konnte nicht geladen werden. Bitte laden Sie die Seite erneut.": "Your demo status could not be loaded. Please reload the page.",
  "In der Vollversion verfügbar.": "Available with full access.",
  "In der Vollversion verfügbar": "Available with full access",
  "Ihr Demozugang umfasst das Dashboard und die Zollanalyse.": "Your demo access includes the dashboard and customs analysis.",
  "Ihr Konto": "Your account",
  "Demozugang": "Demo access",
  "Vollzugang": "Full access",
  "Demozugang · Deutschland & Lateinamerika": "Demo access · Germany & Latin America",
  "Starten Sie eine Zollanalyse und finden Sie Ihre gespeicherten Ergebnisse direkt hier. Weitere Werkzeuge sind in der Vollversion verfügbar.": "Start a customs analysis and find your saved results here. Additional tools are available with full access.",
  "Bitte melden Sie sich erneut an.": "Please sign in again.",
  "Diagnoseergebnisse, Scores und Handlungsempfehlungen": "Assessment results, scores and recommended actions",
  "Fragebogen, Dimensionen und erste Bewertung": "Questionnaire, dimensions and initial assessment",
  "Workshops, Lektionen und Zollwissen für Ihr Lateinamerika-Geschäft": "Workshops, lessons and customs knowledge for your Latin American business activities",
  "Handelsdokumente scannen, Angaben prüfen und Daten exportieren": "Scan trade documents, review information and export data",
  "PDF hochladen · Produkte extrahieren · Tarifnummern zuordnen": "Upload PDF · Extract products · Assign tariff codes",
  "Profil, Sicherheit und Plattformpräferenzen": "Profile, security and platform preferences",
  "Diagnoseergebnis": "Assessment result",
  "Keine Einordnung verfügbar": "No assessment available",
  "Noch keine Empfehlung verfügbar.": "No recommendation available yet.",
  "Keine Lücken angegeben.": "No gaps specified.",
  "Noch keine gespeicherten Diagnosen gefunden.": "No saved assessments found yet.",
  "Ohne Unternehmensname": "Unnamed company",
  "Diagnosen konnten nicht geladen werden.": "Assessments could not be loaded.",
  "Unbekannter Fehler": "Unknown error",
  "Der Verlauf ist noch nicht eingerichtet. Bitte wenden Sie sich an die Administration.": "History has not been configured yet. Please contact the administrator.",
  "Der Verlauf ist derzeit nicht erreichbar. Bitte versuchen Sie es erneut.": "History is currently unavailable. Please try again.",
  "Die Sitzung hat sich geändert. Bitte melden Sie sich erneut an.": "Your session has changed. Please sign in again.",
  "Ohne Bezeichnung": "Untitled",
  "Noch keine gespeicherten Zollanalysen. Neue Analysen erscheinen nach erfolgreichem Speichern hier.": "No saved customs analyses yet. New analyses appear here once saved successfully.",
  "Der Verlauf konnte nicht geladen werden.": "History could not be loaded.",
  "Noch keine gespeicherte Diagnose vorhanden.": "No saved assessment yet.",
  "Unternehmen": "Company",
  "Keine Einordnung gespeichert": "No assessment level saved",
  "Keine Handlungsempfehlung gespeichert.": "No recommended action saved.",
  "Neueste gespeicherte Analysen (maximal drei).": "Latest saved analyses (up to three).",
  "Noch keine gespeicherte Zollanalyse vorhanden.": "No saved customs analysis yet.",
  "Dokument": "Document",
  "Keine Produkte erkannt": "No products detected",
  "Ergebnis öffnen": "Open result",
  "Der Zollanalyse-Verlauf konnte nicht geladen werden. Bitte erneut aktualisieren.": "Customs analysis history could not be loaded. Please refresh again.",
  "Die Diagnose konnte nicht geladen werden. Bitte erneut aktualisieren.": "The assessment could not be loaded. Please refresh again.",
  "Der Zollanalyse-Verlauf konnte nicht geladen werden. Bitte Einrichtung und Verbindung prüfen.": "Customs analysis history could not be loaded. Please check the setup and connection.",
  "Die Übersicht konnte nicht geladen werden.": "The overview could not be loaded.",
  "Der Verlauf ist derzeit nicht verfügbar.": "History is currently unavailable.",
  "Gespeicherte Analyse geöffnet.": "Saved analysis opened.",
  "Analyse wird gespeichert …": "Saving analysis …",
  "Analyse im Verlauf gespeichert.": "Analysis saved to history.",
  "PDF wird gelesen…": "Reading PDF…",
  "Dateiinhalt wird extrahiert": "Extracting file contents",
  "Bitte beachten Sie den Hinweis zu Ihrem Demozugang oberhalb des Uploads.": "Please read the demo access notice above the upload area.",
  "Bitte wählen Sie ein Zielland aus.": "Please select a destination country.",
  "Dieses Zielland wird derzeit nicht unterstützt.": "This destination country is not currently supported.",
  "Die Anmeldung wird noch geladen. Bitte versuchen Sie es gleich erneut.": "Sign-in is still loading. Please try again shortly.",
  "Produkte werden erkannt…": "Detecting products…",
  "KI analysiert den Inhalt": "AI is analysing the contents",
  "Tarifnummern werden zugeordnet…": "Assigning tariff codes…",
  "Klassifizierungslogik läuft": "Classification in progress",
  "API-Fehler vom Server": "Server API error",
  "Die KI-Antwort enthält keine gültige Produktliste. Bitte erneut versuchen.": "The AI response does not contain a valid product list. Please try again.",
  "Das Zielland der KI-Antwort stimmt nicht mit Ihrer Auswahl überein. Bitte erneut versuchen.": "The destination in the AI response does not match your selection. Please try again.",
  "Analyse abgeschlossen!": "Analysis complete!",
  "Ergebnisse werden geladen": "Loading results",
  "Hoch": "High",
  "Mittel": "Medium",
  "Niedrig": "Low",
  "Gering": "Low",
  "Prüfen": "Review",
  "Nicht angegeben": "Not specified",
  "Produkt": "Product",
  "Alle Themen": "All topics",
  "Keine passenden Begriffe gefunden. Ändern Sie Ihre Suche oder setzen Sie die Filter zurück.": "No matching terms found. Change your search or reset the filters.",
  "Dokumenttyp": "Document type",
  "Lieferant": "Supplier",
  "Käufer": "Buyer",
  "Dokument-/Rechnungsnummer": "Document/invoice number",
  "Datum": "Date",
  "Gesamtbetrag": "Total amount",
  "Währung": "Currency",
  "Manuell bearbeitet. Der Export enthält Ihre Änderungen.": "Manually edited. Your changes are included in the export.",
  "Extrahierte Angaben. Bitte mit dem Original abgleichen.": "Extracted information. Please compare it with the original.",
  "Nicht erkannt": "Not detected",
  "Bitte eine PDF-, JPG- oder PNG-Datei auswählen.": "Please choose a PDF, JPG or PNG file.",
  "Bitte eine Datei zwischen 1 Byte und 3 MB auswählen.": "Please choose a file between 1 byte and 3 MB.",
  "Die Datei konnte nicht gelesen werden.": "The file could not be read.",
  "Dokument wird gelesen und analysiert …": "Reading and analysing document …",
  "Die Anmeldung wird noch geladen. Bitte gleich erneut versuchen.": "Sign-in is still loading. Please try again shortly.",
  "Die Dokumentanalyse ist fehlgeschlagen.": "Document analysis failed.",
  "Extraktion abgeschlossen.": "Extraction complete.",
  "Unbekannter Fehler.": "Unknown error.",
  "Datei": "File",
  "KI-Einschätzung": "AI assessment",
  "Manuell bearbeitet": "Manually edited",
  "Ja": "Yes",
  "Nein": "No",
  "Diagnose – Iteras": "Assessment – Iteras",
  "Zurück": "Back",
  "Weiter": "Next",
  "Zugriffsprüfung fehlgeschlagen.": "Access verification failed.",
  "Ihre Antwort": "Your answer",
  "Aussage": "Statement",
  "1 = Stimme überhaupt nicht zu": "1 = Strongly disagree",
  "5 = Stimme voll zu": "5 = Strongly agree",
  "Gesamtergebnis": "Overall result",
  "Dimensionen": "Dimensions",
  "Lücken identifiziert": "Identified gaps",
  "Empfohlene Maßnahmen": "Recommended actions",
  "Top Prioritätsmaßnahmen": "Top priority actions",
  "Kernlücken": "Key gaps",
  "Noch keine Prioritäten gespeichert.": "No priorities saved yet.",
  "Für diese Diagnose sind noch keine Dimensionsdaten verfügbar.": "No dimension data is available for this assessment yet.",
  "Noch keine Einträge vorhanden": "No entries yet",
  "Führen Sie zuerst eine Diagnose durch. Danach erscheint der Verlauf automatisch hier.": "Complete an assessment first. Its history will then appear here.",
  "Fehler beim Laden": "Loading failed",
  "Zugriff konnte nicht geladen werden": "Access could not be loaded",
  "Bitte versuchen Sie es erneut oder kontaktieren Sie uns.": "Please try again or contact us.",
  "Zur Anmeldung": "Go to sign-in",
  "Zurück zum Dashboard": "Back to dashboard",
  "Diagnose absenden ✓": "Submit assessment ✓",
  "Wird analysiert…": "Analysing…",
  "Ungültige Server-Antwort": "Invalid server response",
  "Server-Fehler": "Server error",
  "Analyseergebnis unvollständig": "Incomplete analysis result",
  "Leistungen": "Services",
  "Plattform": "Platform",
  "Einblicke": "Insights",
  "Über uns": "About us",
  "Kontakt": "Contact",
  "Weltweite Standorte": "Global locations",
  "Stimme überhaupt nicht zu": "Strongly disagree",
  "Stimme nicht zu": "Disagree",
  "Teilweise zutreffend / unklar": "Partly true / unclear",
  "Stimme zu": "Agree",
  "Stimme voll zu": "Strongly agree",
  "Unternehmensprofil": "Company profile",
  "Grundlegende Informationen zu Ihrem Unternehmen und Ihrer Markteintrittsinitiative.": "Basic information about your company and market entry initiative.",
  "Wie lautet der Name Ihres Unternehmens?": "What is your company's name?",
  "Wo hat Ihr Unternehmen seinen Hauptsitz?": "Where is your company headquartered?",
  "Deutschland": "Germany",
  "Sonstiges": "Other",
  "In welchen Markt treten Sie ein bzw. mit welchem Markt arbeiten Sie zusammen?": "Which market are you entering or working with?",
  "Welche Branche beschreibt Ihr Unternehmen am besten?": "Which industry best describes your company?",
  "Produktion / industrielle Fertigung": "Production / industrial manufacturing",
  "Automobil / Mobilität": "Automotive / mobility",
  "Logistik / Lieferkette": "Logistics / supply chain",
  "Energie / Umwelt": "Energy / environment",
  "Technologie / Software / IT": "Technology / software / IT",
  "Gesundheitswesen / Medizin": "Healthcare / medicine",
  "Konsumgüter / Einzelhandel": "Consumer goods / retail",
  "Lebensmittel / Landwirtschaft": "Food / agriculture",
  "Beratung / professionelle Dienstleistungen": "Consulting / professional services",
  "Wie viele Mitarbeitende hat Ihr Unternehmen?": "How many employees does your company have?",
  "Wie viel Erfahrung hat Ihr Unternehmen bereits im internationalen Geschäft?": "How much international business experience does your company have?",
  "Keine": "None",
  "Begrenzte Erfahrung in einem ausländischen Markt": "Limited experience in one foreign market",
  "Mittlere Erfahrung in mehreren Märkten": "Moderate experience in several markets",
  "Umfangreiche internationale Erfahrung": "Extensive international experience",
  "Was beschreibt Ihre aktuelle Phase in diesem Markt am besten?": "Which option best describes your current stage in this market?",
  "Markt sondieren": "Exploring the market",
  "Markteintritt vorbereiten": "Preparing market entry",
  "Aktuell im Markteintritt": "Currently entering the market",
  "Bereits tätig, aber mit Schwierigkeiten": "Already operating, but facing difficulties",
  "Bestehende Aktivitäten ausbauen": "Expanding existing activities",
  "Was ist Ihre wichtigste geplante oder aktuelle Form der grenzüberschreitenden Zusammenarbeit?": "What is your main planned or current form of cross-border cooperation?",
  "Export / Vertrieb aus dem Heimatmarkt": "Export / sales from the home market",
  "Distributor / Vertriebspartner": "Distributor / sales partner",
  "Lieferant / operativer Partner": "Supplier / operational partner",
  "Joint Venture / strategische Allianz": "Joint venture / strategic alliance",
  "Lokale Tochtergesellschaft / Niederlassung": "Local subsidiary / branch",
  "Grenzüberschreitende Dienstleistung": "Cross-border services",
  "Noch nicht definiert": "Not yet defined",
  "Was sind Ihre wichtigsten Ziele im Zielmarkt?": "What are your main objectives in the target market?",
  "Kundengewinnung": "Acquiring customers",
  "Vertriebspartner finden": "Finding distribution partners",
  "Lieferkettenbeziehungen aufbauen": "Building supply chain relationships",
  "Beschaffung von Materialien oder Komponenten": "Sourcing materials or components",
  "Lokale Aktivitäten aufbauen": "Establishing local operations",
  "Lokale Mitarbeitende einstellen": "Hiring local employees",
  "Marktnachfrage testen": "Testing market demand",
  "Bestehende Partnerschaften ausbauen": "Expanding existing partnerships",
  "Was ist derzeit die größte Herausforderung beim Eintritt oder bei der Tätigkeit im Zielmarkt?": "What is currently your biggest challenge in entering or operating in the target market?",
  "Marktreife": "Market readiness",
  "Bewerten Sie jede Aussage auf einer Skala von 1 (Stimme überhaupt nicht zu) bis 5 (Stimme voll zu).": "Rate each statement from 1 (Strongly disagree) to 5 (Strongly agree).",
  "Wir haben unsere Ziele für den Markteintritt klar definiert.": "We have clearly defined our market entry objectives.",
  "Wir verstehen die Kundenbedürfnisse und Geschäftserwartungen im Zielmarkt.": "We understand customer needs and business expectations in the target market.",
  "Wir haben die wichtigsten Wettbewerber oder alternativen Anbieter im Zielmarkt identifiziert.": "We have identified the main competitors or alternative providers in the target market.",
  "Wir verstehen, wie Geschäfte in diesem Markt typischerweise initiiert und entwickelt werden.": "We understand how business relationships are typically initiated and developed in this market.",
  "Wir haben einen realistischen Markteintrittsplan mit konkreten Prioritäten und Meilensteinen.": "We have a realistic market entry plan with specific priorities and milestones.",
  "Wir wissen, welche lokalen Partner, Distributoren, Lieferanten oder Institutionen für den Erfolg wichtig sein könnten.": "We know which local partners, distributors, suppliers or institutions could be important for success.",
  "Wir haben die wichtigsten kommerziellen Risiken beim Eintritt in diesen Markt bewertet.": "We have assessed the main commercial risks of entering this market.",
  "Unser Produkt- oder Dienstleistungsangebot ist an die lokalen Marktbedingungen angepasst oder kann angepasst werden.": "Our products or services are adapted, or can be adapted, to local market conditions.",
  "Wie würden Sie Ihr aktuelles Wissen über den Zielmarkt beschreiben?": "How would you describe your current knowledge of the target market?",
  "Sehr begrenzt": "Very limited",
  "Grundlegend": "Basic",
  "Gut": "Good",
  "Sehr gut": "Very good",
  "Was müssen Sie über den Zielmarkt noch besser verstehen?": "What do you still need to understand better about the target market?",
  "Organisatorische Passung": "Organisational fit",
  "Wir haben klare interne Verantwortlichkeiten für diesen Markt oder diese Kooperationsinitiative festgelegt.": "We have defined clear internal responsibilities for this market or cooperation initiative.",
  "Die beteiligten Teams verstehen ihre Rollen im internationalen Kooperationsprozess.": "The teams involved understand their roles in international cooperation.",
  "Wir verfügen über ausreichende interne Ressourcen (Zeit, Personal, Budget), um diese Initiative angemessen zu unterstützen.": "We have sufficient internal resources (time, staff and budget) to support this initiative adequately.",
  "Unsere technischen, kommerziellen und Management-Teams sind hinsichtlich der Prioritäten abgestimmt.": "Our technical, commercial and management teams are aligned on priorities.",
  "Wir können bei internationalen Aktivitäten effizient abteilungsübergreifend koordinieren.": "We can coordinate international activities efficiently across departments.",
  "Wir können flexibel reagieren, wenn lokale Marktbedingungen Anpassungen erfordern.": "We can respond flexibly when local market conditions require adjustments.",
  "Wir verfügen über die internen Fähigkeiten, die für diesen Markteintritt oder diese Zusammenarbeit erforderlich sind.": "We have the internal capabilities needed for this market entry or cooperation.",
  "Die Initiative wird stark vom Top-Management unterstützt.": "The initiative has strong support from senior management.",
  "Welcher interne Bereich stellt derzeit die größte Herausforderung für die internationale Zusammenarbeit dar?": "Which internal area currently presents the greatest challenge for international cooperation?",
  "Vertrieb / Geschäftsentwicklung": "Sales / business development",
  "Betrieb / Lieferkette": "Operations / supply chain",
  "Abstimmung im Management": "Management alignment",
  "Recht / Compliance": "Legal / compliance",
  "Finanzen": "Finance",
  "HR / Personal": "HR / personnel",
  "Kommunikation zwischen Teams": "Communication between teams",
  "Keine wesentliche interne Herausforderung identifiziert": "No significant internal challenge identified",
  "Wo zeigen sich interne Fehlabstimmungen oder Engpässe derzeit am deutlichsten?": "Where are internal misalignment or bottlenecks currently most apparent?",
  "Entscheidungsstrukturen": "Decision-making structures",
  "Die Verantwortlichkeiten für Entscheidungen in dieser Initiative sind klar definiert.": "Decision-making responsibilities for this initiative are clearly defined.",
  "Operative Entscheidungen können schnell genug getroffen werden, um auf Marktanforderungen zu reagieren.": "Operational decisions can be made quickly enough to respond to market requirements.",
  "Es besteht ein gutes Gleichgewicht zwischen Kontrolle durch die Zentrale und lokaler Flexibilität.": "There is a good balance between headquarters' control and local flexibility.",
  "Eskalationswege sind klar, wenn Probleme oder Konflikte auftreten.": "Escalation procedures are clear when problems or conflicts arise.",
  "Die für die Umsetzung verantwortlichen Personen sind ausreichend in die Entscheidungsfindung eingebunden.": "The people responsible for implementation are sufficiently involved in decision-making.",
  "Strategische Entscheidungen und operative Realitäten sind in unserem Unternehmen gut miteinander verknüpft.": "Strategic decisions are well connected to operational realities in our company.",
  "Grenzüberschreitende Entscheidungen werden klar dokumentiert und kommuniziert.": "Cross-border decisions are clearly documented and communicated.",
  "Unser Unternehmen kann gegenüber Partnern ohne unnötige Verzögerung verbindliche Zusagen machen.": "Our company can make firm commitments to partners without unnecessary delays.",
  "Wie werden die wichtigsten Entscheidungen für diese Initiative derzeit getroffen?": "How are the main decisions for this initiative currently made?",
  "Hauptsächlich durch die Zentrale / das zentrale Management": "Mainly by headquarters / central management",
  "Hauptsächlich durch das lokale bzw. marktorientierte Team": "Mainly by the local or market-facing team",
  "Gemeinsam zwischen Zentrale und lokalem Team": "Jointly by headquarters and the local team",
  "Informell, je nach Situation": "Informally, depending on the situation",
  "Nicht klar definiert": "Not clearly defined",
  "Welche Art von Entscheidungsproblem hat bisher die größten Schwierigkeiten verursacht?": "What type of decision-making problem has caused the greatest difficulties so far?",
  "Regulierung & Compliance": "Regulation & compliance",
  "Wir verstehen die wichtigsten rechtlichen und regulatorischen Anforderungen, die für unsere Aktivitäten im Zielmarkt relevant sind.": "We understand the main legal and regulatory requirements relevant to our activities in the target market.",
  "Wir verstehen die steuerlichen, zollrechtlichen oder Import-/Export-Auswirkungen, die für unser Geschäftsmodell relevant sind.": "We understand the tax, customs and import/export implications relevant to our business model.",
  "Wir wissen, welche Zertifizierungen, Registrierungen oder formalen Genehmigungen erforderlich sein könnten.": "We know which certifications, registrations or formal approvals may be required.",
  "Wir haben Zugang zu rechtlicher oder Compliance-Expertise für diesen Markt.": "We have access to legal or compliance expertise for this market.",
  "Wir haben die wichtigsten regulatorischen Risiken identifiziert, die den Betrieb verzögern oder blockieren könnten.": "We have identified the main regulatory risks that could delay or block operations.",
  "Unsere internen Prozesse sind ausreichend dokumentiert, um externe Compliance-Anforderungen zu erfüllen.": "Our internal processes are sufficiently documented to meet external compliance requirements.",
  "Wir sind darauf vorbereitet, Verträge, Richtlinien oder Verfahren an lokale Anforderungen anzupassen.": "We are prepared to adapt contracts, policies or procedures to local requirements.",
  "Wir verstehen die Compliance-Erwartungen lokaler Kunden, Partner oder Behörden.": "We understand the compliance expectations of local customers, partners and authorities.",
  "Wie würden Sie Ihre aktuelle regulatorische Vorbereitung für den Zielmarkt bewerten?": "How would you rate your current regulatory preparedness for the target market?",
  "Sehr gering": "Very low",
  "Sehr hoch": "Very high",
  "Welches regulatorische oder Compliance-Thema verursacht in Ihrem Unternehmen die größte Unsicherheit?": "Which regulatory or compliance issue creates the most uncertainty in your company?",
  "Kultur & Kommunikation": "Culture & communication",
  "Wir verstehen, wie sich Kommunikationsstile zwischen unserem Unternehmen und dem Zielmarkt unterscheiden können.": "We understand how communication styles may differ between our company and the target market.",
  "Unser Team ist darauf vorbereitet, seinen Kommunikationsstil bei Bedarf anzupassen.": "Our team is prepared to adapt its communication style when needed.",
  "Wir verstehen, wie Vertrauen in diesem Markt typischerweise aufgebaut und gepflegt wird.": "We understand how trust is typically built and maintained in this market.",
  "Uns ist bewusst, dass sich Erwartungen hinsichtlich Hierarchie, Autorität und Entscheidungsfindung unterscheiden können.": "We recognise that expectations about hierarchy, authority and decision-making may differ.",
  "Unsere Teams sind in der Lage, Missverständnisse offen und konstruktiv zu besprechen.": "Our teams can discuss misunderstandings openly and constructively.",
  "Wir sind darauf vorbereitet, Unterschiede in Tempo, Nachverfolgung und Beziehungsaufbau im Geschäft zu managen.": "We are prepared to manage differences in business pace, follow-up and relationship building.",
  "Wir haben beteiligte Personen, die bei Bedarf Sprach- oder Kommunikationslücken überbrücken können.": "We have people involved who can bridge language or communication gaps when needed.",
  "Wir betrachten kulturelle Anpassung als operative Notwendigkeit und nicht nur als Soft-Skill-Thema.": "We consider cultural adaptation an operational necessity, rather than only a soft skill.",
  "Welches Thema stellt die größte Kommunikationsherausforderung in Ihrer grenzüberschreitenden Zusammenarbeit dar?": "Which issue presents the greatest communication challenge in your cross-border cooperation?",
  "Sprachbarrieren": "Language barriers",
  "Unterschiedliche Erwartungen hinsichtlich Geschwindigkeit und Nachverfolgung": "Different expectations about speed and follow-up",
  "Unterschiedliche Kommunikationsstile": "Different communication styles",
  "Unterschiedliche Führungs- oder Hierarchieerwartungen": "Different leadership or hierarchy expectations",
  "Missverständnisse zwischen technischen und geschäftlichen Teams": "Misunderstandings between technical and business teams",
  "Mangel an Vertrauen oder Beziehungstiefe": "Lack of trust or strong relationships",
  "Keine wesentliche Kommunikationsherausforderung identifiziert": "No significant communication challenge identified",
  "Beschreiben Sie ein wiederkehrendes Missverständnis oder eine Kommunikationsschwierigkeit, die die Zusammenarbeit beeinträchtigt.": "Describe a recurring misunderstanding or communication difficulty that affects cooperation.",
  "Wenn Sie ein Problem in dieser grenzüberschreitenden Initiative sofort lösen könnten, welches wäre es?": "If you could immediately solve one problem in this cross-border initiative, what would it be?",
  "Prioritäten & Abschluss": "Priorities & conclusion",
  "Abschließende Einschätzung Ihrer aktuellen Situation.": "Final assessment of your current situation.",
  "Welche der folgenden Optionen ist derzeit Ihre kritischste Sorge?": "Which of the following is currently your most critical concern?",
  "Den Markt verstehen": "Understanding the market",
  "Interne Teams abstimmen": "Aligning internal teams",
  "Entscheidungsprozesse verbessern": "Improving decision-making processes",
  "Regulatorische Anforderungen managen": "Managing regulatory requirements",
  "Kommunikation und Zusammenarbeit verbessern": "Improving communication and cooperation",
  "Die richtigen externen Partner finden": "Finding the right external partners",
  "Wie dringend ist Ihr Handlungsbedarf?": "How urgently do you need to act?",
  "Niedrig: wir befinden uns noch in der Sondierungsphase": "Low: we are still exploring",
  "Mittel: wir benötigen bald Vorbereitung": "Medium: we need to prepare soon",
  "Hoch: wir stehen bereits unter operativem Druck": "High: we are already under operational pressure",
  "Kritisch: aktuelle Probleme beeinträchtigen die Geschäftsleistung": "Critical: current problems are affecting business performance",
  "Ad-valorem-Zoll": "Ad valorem duty",
  "Zölle": "Duties",
  "Wertzoll Prozentsatz": "Value-based duty percentage",
  "Zoll, der als Prozentsatz des Zollwerts berechnet wird. Seine Höhe hängt damit sowohl vom anwendbaren Zollsatz als auch vom Zollwert ab.": "A duty calculated as a percentage of the customs value. Its amount depends on both the applicable duty rate and the customs value.",
  "Einreihung": "Tariff classification",
  "Klassifizierung": "Classification",
  "Tarifierung Warenklassifizierung": "Tariff classification product classification",
  "Zuordnung einer Ware zu einer Position oder Unterposition des Zolltarifs anhand ihrer Merkmale und der geltenden Einreihungsregeln.": "Assigning goods to a tariff heading or subheading based on their characteristics and the applicable classification rules.",
  "Harmonisiertes System Harmonized System": "Harmonized System HS",
  "Internationaler Warencode des Harmonisierten Systems. Die international einheitliche Unterteilung reicht bis zu sechs Stellen. Nationale oder regionale Tarife können zusätzliche Stellen ergänzen.": "An international goods code under the Harmonized System. The internationally harmonised classification extends to six digits. National or regional tariffs may add further digits.",
  "Präferenznachweis": "Proof of preferential origin",
  "Dokumente": "Documents",
  "Ursprungsnachweis Präferenzbeleg": "Proof of origin preferential origin evidence",
  "Nachweis, der im Rahmen einer Präferenzregelung zur Beantragung einer Zollbegünstigung dient. Welche Form zulässig ist, richtet sich nach der jeweiligen Regelung.": "Evidence used to claim preferential duty treatment under a preference arrangement. The permitted form depends on the applicable arrangement.",
  "Spezifischer Zoll": "Specific duty",
  "Mengenzoll Gewicht Stückzahl": "Quantity-based duty weight units",
  "Zoll, der als fester Betrag je Mengeneinheit berechnet wird, beispielsweise je Kilogramm oder Stück.": "A duty calculated as a fixed amount per unit of quantity, for example per kilogram or item.",
  "Transaktionswert": "Transaction value",
  "Bewertung": "Valuation",
  "Kaufpreis Verkaufspreis": "Purchase price selling price",
  "Der tatsächlich gezahlte oder zu zahlende Preis bei einem maßgeblichen Verkauf zur Ausfuhr. Er kann unter den geltenden Voraussetzungen und mit erforderlichen Anpassungen die Grundlage des Zollwerts bilden.": "The price actually paid or payable in a relevant sale for export. Subject to the applicable conditions and necessary adjustments, it may form the basis of the customs value.",
  "Ursprungsregeln": "Rules of origin",
  "Ursprung": "Origin",
  "Herstellung Verarbeitung Herkunft": "Manufacture processing origin",
  "Regeln zur Bestimmung des Warenursprungs. Welche Herstellung oder Verarbeitung erforderlich ist, hängt von der anwendbaren Ursprungsregelung ab.": "Rules for determining the origin of goods. The manufacturing or processing required depends on the applicable origin rules.",
  "Warenursprung": "Origin of goods",
  "Ursprungsland Herkunftsland": "Country of origin origin country",
  "Die nach den anwendbaren Ursprungsregeln bestimmte Herkunft einer Ware. Das Land, aus dem eine Ware versendet wird, ist nicht automatisch ihr Ursprungsland.": "The origin of goods determined under the applicable rules of origin. The country from which goods are dispatched is not automatically their country of origin.",
  "Zollpräferenz": "Tariff preference",
  "Präferenzzollsatz Zollermäßigung Zollfreiheit": "Preferential duty rate duty reduction duty exemption",
  "Begünstigte Zollbehandlung, etwa Zollermäßigung oder Zollfreiheit. Sie setzt voraus, dass die Bedingungen der jeweiligen Präferenzregelung erfüllt sind.": "Favourable customs treatment, such as a reduced duty rate or exemption. The conditions of the applicable preference arrangement must be met.",
  "Tarif Abgabensatz": "Tariff duty rate",
  "Satz zur Berechnung des Zolls. Er kann als Prozentsatz des Zollwerts, als Betrag je Mengeneinheit oder als Kombination ausgestaltet sein.": "The rate used to calculate customs duty. It may be a percentage of the customs value, an amount per unit of quantity or a combination of both.",
  "Zolltarifnummer": "Customs tariff code",
  "Warennummer Tarifcode Tariff Code": "Commodity code tariff code",
  "Code einer Ware im anwendbaren Zolltarif. Für eine konkrete Einfuhr kann eine genauere Unterteilung als der sechsstellige HS-Code erforderlich sein.": "A goods code in the applicable customs tariff. An actual import may require a more detailed classification than the six-digit HS code.",
  "Zollwert": "Customs value",
  "Customs Value Warenwert": "Customs value value of goods",
  "Nach den geltenden Zollwertregeln ermittelter Warenwert, der insbesondere als Grundlage für wertabhängige Zölle dient. Er muss nicht mit dem Rechnungspreis identisch sein.": "The value of goods determined under the applicable customs valuation rules, used particularly as a basis for ad valorem duties. It need not equal the invoice price.",
  "Die Analyse hat zu lange gedauert. Bitte erneut versuchen.": "The analysis timed out. Please try again.",
  "Die Analyse ist derzeit nicht verfügbar.": "Analysis is currently unavailable.",
  "Die Analyse war unvollständig. Bitte erneut versuchen.": "The analysis was incomplete. Please try again.",
  "Die KI-Anfrage ist fehlgeschlagen.": "The AI request failed.",
  "Es wurden keine vollständig strukturierten Produkte erkannt. Bitte prüfen Sie die Datei und versuchen Sie es erneut.": "No fully structured products were detected. Please check the file and try again.",
  "Ihre Demo-Zollanalyse wurde bereits verwendet. Ihre gespeicherten Ergebnisse bleiben verfügbar.": "You have already used your demo customs analysis. Your saved results remain available.",
  "Der Demozugang konnte nicht geprüft werden.": "Demo access could not be verified.",
  "Nur POST-Anfragen sind erlaubt.": "Only POST requests are allowed.",
  "Ungültige Anfrage.": "Invalid request.",
  "Bitte PDF, JPG oder PNG verwenden.": "Please use PDF, JPG or PNG.",
  "Die Datei fehlt.": "The file is missing.",
  "Die Datei darf höchstens 3 MB groß sein.": "The file must not exceed 3 MB.",
  "Die Dateidaten sind ungültig.": "The file data is invalid.",
  "Bitte eine Datei zwischen 1 Byte und 3 MB verwenden.": "Please use a file between 1 byte and 3 MB.",
  "Dateiformat und Dateiinhalt stimmen nicht überein.": "The file format does not match its contents.",
  "Das KI-Limit wurde erreicht. Bitte später erneut versuchen.": "The AI usage limit was reached. Please try again later.",
  "Die KI-Anfrage ist fehlgeschlagen. Bitte API-Konfiguration prüfen oder erneut versuchen.": "The AI request failed. Please check the API configuration or try again.",
  "Die Extraktion war unvollständig oder wurde blockiert. Bitte ein kleineres, lesbares Dokument verwenden.": "Extraction was incomplete or blocked. Please use a smaller, readable document.",
  "Die KI hat keine gültigen Dokumentdaten zurückgegeben.": "The AI did not return valid document data.",
  "Die extrahierten Daten sind unvollständig strukturiert.": "The extracted data is not fully structured.",
  "Der Analysedienst ist derzeit nicht erreichbar.": "The analysis service is currently unavailable.",
  "Die KI-Antwort war unvollständig oder ungültig. Bitte erneut versuchen.": "The AI response was incomplete or invalid. Please try again.",
  "Nicht bestimmt": "Not determined",
  "Gescannte Produkte anzeigen": "Show scanned products",
  "Zugriff konnte nicht geprüft werden": "Access could not be verified",
  "Bitte melden Sie sich an.": "Please sign in.",
  "Die Anmeldung konnte nicht bestätigt werden. Bitte erneut anmelden.": "Sign-in could not be verified. Please sign in again.",
  "Der Zugriff konnte nicht geprüft werden.": "Access could not be verified.",
  "Für dieses Konto ist kein Zugang eingerichtet.": "No access has been configured for this account.",
  "Die Zugriffsprüfung ist derzeit nicht erreichbar.": "Access verification is currently unavailable.",
  "1 von 3 Demo-Zollanalysen verfügbar. Fehlgeschlagene Analysen verbrauchen das Guthaben nicht.": "1 of 3 demo customs analyses available. Failed analyses do not use your allowance.",
  "2 von 3 Demo-Zollanalysen verfügbar. Fehlgeschlagene Analysen verbrauchen das Guthaben nicht.": "2 of 3 demo customs analyses available. Failed analyses do not use your allowance.",
  "3 von 3 Demo-Zollanalysen verfügbar. Fehlgeschlagene Analysen verbrauchen das Guthaben nicht.": "3 of 3 demo customs analyses available. Failed analyses do not use your allowance.",
  "Ihre drei Demo-Zollanalysen wurden verwendet. Ihre gespeicherten Ergebnisse bleiben verfügbar.": "Your three demo customs analyses have been used. Your saved results remain available.",
  "Ihre drei Demo-Zollanalysen wurden bereits verwendet. Ihre gespeicherten Ergebnisse bleiben verfügbar.": "Your three demo customs analyses have already been used. Your saved results remain available."
};
  for (const [de,en] of Object.entries(translations)) { dictionary.set(normalise(de),en); dictionary.set(normalise(de).toLocaleLowerCase("de"),en); }
  let language = 'de';
  try { if (localStorage.getItem('iteras.platform.language') === 'en') language = 'en'; } catch {}
  const records = new WeakMap();
  const dates = new Map();
  const excluded = 'script,style,pre,code,textarea,[data-i18n-ignore],[translate="no"],.material-symbols-outlined,.account-identity p:first-of-type';
  const patterns = [
    [/^Schritt (\d+) von (\d+)$/, (_, a, b) => `Step ${a} of ${b}`],
    [/^Abschnitt (\d+) \/ (\d+)$/, (_, a, b) => `Section ${a} / ${b}`],
    [/^(\d+) Diagnosen? geladen$/, (_, n) => `${n} assessment${n === '1' ? '' : 's'} loaded`],
    [/^(\d+) von (\d+) Begriffen angezeigt$/, (_, n, total) => `${n} of ${total} terms shown`],
    [/^(\d+) Positionen extrahiert$/, (_, n) => `${n} line item${n === '1' ? '' : 's'} extracted`],
    [/^(\d+) Produkte? · (\d+) ohne hohe KI-Konfidenz$/, (_, n, m) => `${n} products · ${m} without high AI confidence`],
    [/^KI-Einschätzung: (.*)$/, (_, v) => `AI assessment: ${t(v)}`],
    [/^(.*?) · (\d+) Produkte?$/, (_, country, n) => `${t(country)} · ${n} product${n === '1' ? '' : 's'}`],
    [/^⚠ Fehler bei der Analyse: (.*)$/, (_, v) => `⚠ Analysis failed: ${t(v)}`],
    [/^Analyse abgeschlossen, aber nicht gespeichert\. (.*)$/, (_, v) => `Analysis complete, but not saved. ${t(v)}`],
    [/^(hoch|mittel|niedrig) Risiko$/, (_, v) => `${t(v)} risk`],
    [/^(.*?)[,] Position (\d+)$/, (_, v, n) => `${t(v)}, item ${n}`]
  ];
  function t(value) {
    const source = String(value ?? '');
    if (language === 'de') {
      let restored = source;
      for (const pair of dates.values()) restored = restored.split(pair.en).join(pair.de);
      return restored;
    }
    const core = normalise(source);
    let translated = dictionary.get(core);
    if (translated === undefined) {
      const lower = dictionary.get(core.toLocaleLowerCase('de'));
      if (lower !== undefined && core === core.toUpperCase()) translated = lower.toUpperCase();
      else if (lower !== undefined && core === core.toLowerCase()) translated = lower.toLowerCase();
    }
    if (translated === undefined) {
      for (const [pattern, replacement] of patterns) {
        if (pattern.test(core)) { translated = core.replace(pattern, replacement); break; }
      }
    }
    if (translated === undefined) translated = core;
    for (const [original, pair] of dates) translated = translated.split(original).join(pair.en);
    return source.match(/^\s*/)[0] + translated + source.match(/\s*$/)[0];
  }
  function translateValue(node, key, read, write) {
    const current = read();
    if (!current) return;
    let state = records.get(node);
    if (!state) { state = new Map(); records.set(node, state); }
    let item = state.get(key);
    if (!item || current !== item.last) item = { source: current, last: current };
    const next = t(item.source);
    if (next !== current) write(next);
    item.last = next;
    state.set(key, item);
  }
  function apply() {
    if (!document.body) return;
    observer.disconnect();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.parentElement || node.parentElement.closest(excluded)) continue;
      if (node.parentElement.tagName === 'OPTION' && !node.parentElement.hasAttribute('value')) {
        node.parentElement.setAttribute('value', node.parentElement.textContent);
      }
      translateValue(node, 'text', () => node.nodeValue, value => { node.nodeValue = value; });
    }
    for (const element of document.body.querySelectorAll('[placeholder],[aria-label],[title],[alt]')) {
      if (element.closest(excluded)) continue;
      for (const attr of ['placeholder', 'aria-label', 'title', 'alt']) {
        if (element.hasAttribute(attr)) translateValue(element, attr,
          () => element.getAttribute(attr), value => element.setAttribute(attr, value));
      }
    }
    document.documentElement.lang = language;
    document.title = location.pathname.endsWith('diagnose.html')
      ? (language === 'en' ? 'Assessment – ITERAS' : 'Diagnose – ITERAS')
      : 'ITERAS | Dashboard';
    document.querySelectorAll('[data-iteras-language]').forEach(wrapper => {
      wrapper.querySelector('[data-language-flag]').src = `assets/flags/${language === 'en' ? 'gb' : 'de'}.svg`;
      wrapper.querySelector('[data-language-code]').textContent = language.toUpperCase();
      wrapper.querySelectorAll('[data-language-choice]').forEach(choice => {
        choice.hidden = choice.dataset.languageChoice === language;
      });
    });
    observer.observe(document.body, {subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ['placeholder', 'aria-label', 'title', 'alt']});
  }
  let queued = false;
  const observer = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    queueMicrotask(() => { queued = false; apply(); });
  });
  function setLanguage(next) {
    if (!['de','en'].includes(next)) return;
    language = next;
    try { localStorage.setItem('iteras.platform.language', language); } catch {}
    document.documentElement.lang = language;
    document.dispatchEvent(new CustomEvent('iteras:languagechange', {detail: {language}}));
    apply();
  }
  function makeSelector() {
    const wrapper = document.createElement('div');
    wrapper.className = 'relative group language-switcher flex-shrink-0';
    wrapper.dataset.iterasLanguage = '';
    wrapper.dataset.i18nIgnore = '';
    wrapper.innerHTML = `
      <button type="button" class="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 hover:border-[#0F4C5C]/30 transition-all bg-white" aria-label="Deutsch / English / Español" aria-expanded="false" aria-controls="iteras-language-menu">
        <img data-language-flag src="assets/flags/de.svg" alt="" class="w-5 h-5 rounded-sm object-cover shrink-0" width="20" height="20">
        <span data-language-code class="text-[10px] font-bold text-slate-700 uppercase tracking-wider">DE</span>
        <span aria-hidden="true" class="material-symbols-outlined text-sm text-slate-400 group-hover:text-[#0F4C5C] transition-colors">expand_more</span>
      </button>
      <div id="iteras-language-menu" class="absolute right-0 mt-2 w-40 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-[60] hidden language-menu"><div class="p-1"></div></div>`;
    const trigger = wrapper.querySelector('button');
    const menu = wrapper.querySelector('.language-menu');
    const close = () => {
      menu.classList.add('hidden');
      trigger.setAttribute('aria-expanded', 'false');
    };
    const open = () => {
      menu.classList.remove('hidden');
      trigger.setAttribute('aria-expanded', 'true');
    };
    for (const [value, label, flag] of [['de','Deutsch','de'],['en','English','gb'],['es','Español','es']]) {
      const choice = document.createElement(value === 'es' ? 'a' : 'button');
      choice.dataset.languageChoice = value;
      choice.className = 'w-full text-left';
      choice.innerHTML = `<span class="flex items-center gap-3 px-3 py-2 rounded-full hover:bg-slate-50 transition-colors"><img src="assets/flags/${flag}.svg" alt="" class="w-5 h-5 rounded-sm object-cover shrink-0" width="20" height="20"><span class="text-xs font-semibold text-slate-600">${label}</span></span>`;
      if (value === 'es') {
        const params = new URLSearchParams({lang:'es', back:location.pathname.split('/').pop() + location.hash});
        choice.href = 'sprache-in-bearbeitung.html?' + params;
      } else {
        choice.type = 'button';
        choice.addEventListener('click', () => { close(); setLanguage(value); trigger.focus(); });
      }
      menu.firstElementChild.append(choice);
    }
    trigger.addEventListener('click', () => menu.classList.contains('hidden') ? open() : close());
    wrapper.addEventListener('keydown', event => {
      if (event.key === 'Escape') { close(); trigger.focus(); event.preventDefault(); }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault(); open();
        const choices = [...menu.querySelectorAll('[data-language-choice]')].filter(choice => !choice.hidden);
        const index = choices.indexOf(document.activeElement);
        const next = index < 0 ? (event.key === 'ArrowDown' ? 0 : choices.length - 1)
          : (index + (event.key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length;
        choices[next].focus();
      }
    });
    document.addEventListener('click', event => { if (!wrapper.contains(event.target)) close(); });
    wrapper.addEventListener('focusout', event => { if (!wrapper.contains(event.relatedTarget)) close(); });
    return wrapper;
  }
  window.IterasI18n = {
    t, setLanguage, apply,
    get language() { return language; },
    get locale() { return language === 'en' ? 'en-GB' : 'de-DE'; },
    original(element) {
      if (!element) return '';
      return [...element.childNodes].map(n => records.get(n)?.get('text')?.source ?? n.textContent).join('');
    },
    formatDate(value, options) {
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return '—';
      const de = new Intl.DateTimeFormat('de-DE', options).format(date);
      const en = new Intl.DateTimeFormat('en-GB', options).format(date);
      dates.set(de, {de, en});
      return language === 'en' ? en : de;
    }
  };
  function start() {
    const wrappers = document.querySelectorAll('.language-switcher');
    wrappers.forEach(wrapper => wrapper.replaceWith(makeSelector()));
    if (!wrappers.length) document.querySelector('header')?.append(makeSelector());
    apply();
  }
  document.documentElement.lang = language;
  document.addEventListener('DOMContentLoaded', start, {once:true});
})();
