# Pahuna Hi-fi Builder (local Figma plugin)

Builds the 28 remaining hi-fi pages in the **🎨 Hi-fi Redesign** section of the Pahuna file, using the
Pahuna design system that is already in the file (colour variables, `Pahuna/*` text styles, and the components
in **🧩 Pahuna Design System**). It also fixes the clipped section headings on the Home page.

It runs inside Figma, so it does **not** use the Figma MCP / AI tool-call allowance.

## Run it (Figma desktop app, once)

1. Open the **Pahuna** file in the Figma **desktop app** (development plugins need the desktop app).
2. Menu → **Plugins → Development → Import plugin from manifest…**
3. Pick `manifest.json` in this folder.
4. Menu → **Plugins → Development → Pahuna Hi-fi Builder**.
5. Wait about 1–2 minutes. A toast says `✅ Built 28 Pahuna hi-fi pages` when it is done.

If any page fails, the toast lists it. Open **Plugins → Development → Show/Hide console** to see the error,
and re-run the plugin: it replaces the pages it already built, so re-running is safe.

## Pages it builds

Explore Surkhet · Stays · Stays Map · Stay Details · Food · Food Details · Destinations · Destination Guide ·
Experiences · Itineraries · Trip Planner · AI Trip Planner · Routes & Cost · Consulting · Consultant Detail ·
Training · Course Detail · Blog · Blog Post · About · Partner · Contact · FAQ · Privacy · Terms · Login ·
Dashboard · 404 (Home is already built).

## Notes

- It only works in this file: it looks up the Web page, the Hi-fi section and the components by their node IDs.
  Don't delete the **🧩 Pahuna Design System** section before running.
- The `batches/` folder holds the same code split into three parts for the Figma MCP connector, to use
  if the connector's limit resets. You don't need it for the plugin.
