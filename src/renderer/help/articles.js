// Hjelpeartiklene. Teksten er på engelsk, som resten av appen. Se Help.jsx for formatet:
// ## heading, ### subheading, - bullets, numbered steps, ![caption](file), **bold**, {{key:id}}, [[run:id|label]], [[article:id|label]].
import { WORKFLOWS } from './workflows.js';
import { CATALOG_ARTICLES } from './catalog.js';
export const SECTIONS = ['Getting Started', 'Recording', 'Media', 'Editing', 'Audio', 'Look', 'AI and Plugins', 'Export', 'Design', 'Reference'];

export const ARTICLES = [
  {
    id: 'ai-models', section: 'AI and Plugins', title: 'Local AI Models and Recommendations',
    summary: 'Choose local models for captions, backgrounds and voices, with recommendations based on this computer.',
    keywords: 'recommended recommendation hardware weak powerful slow fast computer memory ram cpu gpu whisper tiny base small medium turbo background piper kokoro voxcpm roto models download',
    body: `Open [[run:ai:models|AI Models]] from View or Quick Search, or go to **Settings → AI**. Each model explains what it does and how large the download is. **Recommended** marks a starting point for this computer, with a short reason. These are local estimates from RAM, available logical CPUs and, for background removal, WebGPU compatibility. No benchmark, model download or generation runs to make the recommendations.

## Captions and transcripts

The AI Models window, **Settings → AI → Local Subtitle Models → Manage Models**, and the Auto captions model list use the same recommendation. On machines with little RAM or very few available CPU threads, start with Whisper Tiny. Base is the lighter general choice; Small is suggested with about 16 GB RAM and at least eight logical CPUs, and Medium with about 32 GB and at least twelve. Unsupported models are never recommended. Large V3 Turbo remains an optional quality choice, rather than an automatic recommendation for CPU transcription.

CPU count is only a rough indication of available capacity. New Whisper downloads currently use single-threaded CPU inference, so more cores do not directly make transcription faster. Language, recording quality and processor speed also matter. Larger models may recognize difficult speech better but can take much longer. The badges do not change your active model. After downloading, choose **Use this model** if you want to switch.

## Background removal and Roto Brush

Fast (GPU) is recommended when WebGPU exposes the capabilities required by the background worker. Otherwise Standard (any computer) is recommended. This detects compatibility, not GPU speed or graphics memory. A GPU can still fail or run out of memory during processing.

In **Roto Brush → Models**, Small is suggested on machines with less memory or fewer available CPU threads, and Base+ on roomier machines. Large remains available for difficult subjects. Your current Roto Brush model is kept; actual GPU memory and tracking speed are not measured.

## Voice packages

Open **Voice Packages** from AI Models, Settings → AI or Voice Over Studio. Recommendations also take each package's languages and platform support into account. Piper is a smaller native-language choice; Kokoro is recommended for its supported languages when there is more capacity. On supported Apple Silicon Macs with about 16 GB RAM and at least eight logical CPUs, VoxCPM2 is suggested for expressive speech. Its shared model is about 3.55 GB. Other voices remain available, and you can listen to the bundled samples before downloading.

## Your choices stay yours

First-run checkboxes suggest suitable packages, but you can change or clear them. Nothing downloads until you press **Download** or **Download selected**. Opening AI Agent setup does not install the suggested models. No installed or active model is replaced by a recommendation. Hardware checks stay on your computer; asking the AI Agent which model to use lets it read these same recommendations with get_model_recommendations.
`,
    see: ['captions', 'design', 'effects', 'voiceover', 'ai-plugins'],
  },
  {
    id: 'third-party-licenses', section: 'Reference', title: 'Third-party Software and Licenses',
    summary: 'Find offline license texts, component credits and information about source-code and artwork rights.',
    keywords: 'about copyright attribution license licence open source GPL LGPL MPL ffmpeg mediabunny uiohook openmoji commercial credits',
    body: `Open **About Reccut → Third-party licenses** to read the local component list and license texts. On macOS, About Reccut is in the Reccut menu. On Windows and Linux, use the Help menu. The license reader works offline; project links open upstream websites in your browser.

Choose **Open license files and documentation** in the reader to open the local notices directory. DISTRIBUTION.md contains more detail about source-code and distribution requirements. The directory also contains original license texts and a component manifest with the versions recorded at build time.

## Separate component licenses

Reccut uses Electron, Preact, Signals, Immer, Lucide, Tabler, PDF.js, Mediabunny, FFmpeg, uiohook-napi, Transformers.js and ONNX Runtime, along with model weights and artwork. Each component retains its own license and copyright notices. The application license does not replace those terms.

FFmpeg is used as a separate command-line program under GPLv3 or later. Mediabunny is MPL 2.0. The MIT-licensed uiohook-napi wrapper contains the LGPL-licensed libuiohook native library. These licenses include source-code and distribution rights, beyond the notices shown in About.

Whisper and the BiRefNet models, which are downloaded when you ask for them, declare MIT licenses. OpenMoji graphics use CC BY-SA 4.0, and Unicode emoji data has its own license. When included, Blackmagic RAW libraries have separate proprietary SDK terms.

## Your recordings and artwork

Processing a recording with FFmpeg does not by itself make the recording GPL-licensed. Imported footage, fonts, stock images and artwork still have their own terms. Preserve attribution and license information for assets such as OpenMoji graphics and downloaded stock images. Copy Credits in Design's export options can help collect the source information stored with supported assets.

For complete terms, use the original texts in the license reader. For build-specific source delivery and native-library requirements, read DISTRIBUTION.md in the local license folder.`,
    see: ['welcome', 'design', 'export'],
  },
  {
    id: 'design', section: 'Design', title: 'Design Thumbnails and Images',
    summary: 'Make layered images from video frames, photos, text and shapes, then export or package them.',
    keywords: 'thumbnail image design canvas text layers picture photo png jpeg webp',
    body: `Open [[run:roomDesign|Design]] in the title bar. Choose New Design for a size preset or enter a custom size from 1 to 8192 pixels. You can keep several designs in a project. The bottom strip shows them as pages: click to open, double click to rename, or right click to duplicate, make a variant or delete. The + button adds a design, and Export opens the export choices.

The left rail opens Search, Templates, Video, Text, Add Content, Elements, Styles or Brand. Only one panel is open at a time. Click its rail icon again or Close panel to give the canvas more room. Expand panel widens it. The last panel and width are remembered. Layers is above Properties on the right. Dragging a layer opens an animated gap; move to another position before dropping. Groups move together. Escape or dropping outside cancels; only a completed drop adds an Undo step. The list scrolls near its edges.

## Add pictures

Open Add Content and choose Import Image. Its main action follows the import copy preference. The arrow menu offers Import Embedded, Import Linked and Open as New Design. Import Embedded copies a photo into Designs/Assets. For a layered PSD, PSB or SVG, choose Place as one image or Place layers. Select the layers to keep. Layer positions and order are preserved, and imported layers are grouped. Import Linked references the original file. The Design menu also keeps Place Embedded and Place Linked. Design pictures stay separate from the Edit media browser. Recent shows images imported into this project; From Project references images already imported in Edit.

The Video panel has its own preview and scrubber. Use This Frame saves a full quality PNG of the sequence or selected source video into Designs/Frames. The full frame is placed with its original aspect ratio, fitted inside the design without cropping. Move and resize the layer to compose the thumbnail. Changing the timeline afterwards does not change this image. Click the timecode to type HH:MM:SS:FF, HH:MM:SS, MM:SS or seconds, then press Enter or click away to seek. Escape cancels; invalid entries keep the previous position. After Enter, arrow keys are ready to step frames in the Video panel. Play/Pause and Space control this preview independently of Edit. The side buttons skip five seconds; hold Shift to skip ten. Arrow keys step one frame while the Video panel has focus; Shift and arrows step one second. Typing, scrubbing or stepping pauses playback. While typing a timecode, arrow keys move the text caret. Navigation stops at the first and last visible frame. Use This Frame can also create the first design. An empty or audio only timeline cannot supply a video frame.

Drop files to place them using the import copy preference. Hold Alt while dropping to reverse the choice. Cmd/Ctrl V pastes an image from the system clipboard. Cmd/Ctrl C and X copy and cut selected layers, and V pastes them into another design or project. Referenced images travel with the layers; embedded files are copied into the receiving project. Plain text becomes a text layer. Paste keeps relative centers when the design size changes. Shift Cmd/Ctrl V pastes in place. Linked images have a link icon. A missing image has a warning in Layers: click Relink to find the file before exporting.

## Edit layers

V selects the Move Tool, T the Type Tool, U the Shape Tool, H the Hand Tool and C the Crop Tool. Shift U cycles rectangle, ellipse, polygon, star, line and arrow. The shape menu also offers each tool. Double click text to edit it directly; Escape finishes editing. For text, Character appears first in Properties with searchable installed fonts, font refresh, weight, size, Tracking, Leading, All Caps and Text Color. Download and install a Google Font on your computer to use it here; Browse Google Fonts opens the font site. Select words in Content or while editing on the canvas to change just their font, size, weight, tracking, case or color. The selected-text notice identifies the words being formatted; Whole layer clears that selection. Position, paragraph alignment, masks and other layer controls continue to affect the layer. Rich text is retained when saving, exporting and copying layers. Fit text in box shrinks long titles, down to 6 pixels. At the minimum size, extremely long text can still be clipped.

Click or Shift click to select layers, or drag on empty canvas to make a selection box. Drag the selection to move it; guides snap to edges and centers. Hold Cmd/Ctrl to turn snapping off. With Rulers on, drag from the top or left ruler to pull out a guide. Layers snap to it, the Move Tool drags it, and dragging it back to a ruler removes it. Guides are never exported and hide with the rulers. Arrow keys move one pixel; Shift and arrows move ten. Backspace deletes; Cmd/Ctrl J duplicates a layer. Cmd/Ctrl D or Escape deselects. Cmd/Ctrl T selects Free Transform.

Drag handles to resize and use the handle above the box to rotate. Images keep their aspect ratio by default; Shift frees it. For other layers Shift locks aspect. Alt resizes from the center. Shift snaps rotation to 15 degrees. Space and drag, or scrolling, pans. Cmd/Ctrl and scrolling zooms, Cmd/Ctrl 0 fits on screen. Use the 100% command for actual size. Cmd/Ctrl 1 still opens Record, so 100% has no shortcut.

Layers are shown top first. Drag the divider above Properties to change the Layers height; the app remembers it. Double click the divider to return to the compact automatic height. The divider also supports Up/Down, Home and End keys. Drag rows to change their order; use eye and lock buttons to hide or protect a layer. Double click a layer name to rename it. Right click for more layer actions. Selecting a locked layer lets you unlock it, but does not allow transforms.

## Styles and text

Properties has Fill controls for solid colors and linear, radial or freeform gradients. The gradient spans the layer box and follows its rotation. Stroke offers Size, Position (Inside, Center, Outside), solid/dashed/dotted styles and joins. Text starts with an Outside stroke. A Size of zero hides the stroke.

Layer Styles adds Soft Drop Shadow, Hard Shadow, Outer Glow or Long Shadow. You can add several shadows, reorder them and adjust Color, Opacity, Angle, Distance, Spread and Size. Spread also follows the transparency of images. Blend Mode controls how a layer combines with the layers below it. Images also have Brightness, Contrast, Saturation, Hue, Blur and Grayscale, with Reset Adjustments.

Use paired asterisks, *words*, to give words the Highlight fill. Type \\* to keep a literal asterisk. Consecutive or unmatched asterisks remain literal. Text Effects can add a padded, rounded background box behind each line. Missing local fonts fall back to the system font and show Font not installed in Properties and Layers.

## Groups, alignment and crop

Cmd/Ctrl G groups selected layers and Shift Cmd/Ctrl G ungroups them. A click selects the group; double click selects a member. In Layers, Alt click also selects one member. Collapse a group with its arrow and double click its name to rename it. Locked group members must be unlocked before moving, regrouping or changing group order. Group resize preserves each member's rotation and does not add skew.

Align and Distribute in Properties aligns selected bounds. With one layer, alignment uses the canvas. Distribution needs at least three layers and makes the gaps equal. Rotated layers use their visible rectangular bounds.

Double click an image or choose Crop… in Properties to show the full source dimmed around the crop. This also works on locked image layers. Drag the image to reposition it and drag handles to change the crop. Hold Shift to keep the crop's shape, or Alt to scale it from the center, also with Free. Choose Free, Design, 1:1, 16:9, 9:16 or 4:5. Enter or Apply Crop applies it in one undo step; Escape or Cancel discards it. Reset Crop restores the full source within the current layer box.

## Design shortcuts

- {{key:design:select}} Move Tool, {{key:design:text}} Type Tool, {{key:design:shape}} Shape Tool.
- {{key:design:cycleShape}} Next Shape Tool, {{key:design:hand}} Hand Tool, {{key:design:crop}} Crop Tool.
- {{key:design:group}} Group Layers, {{key:design:ungroup}} Ungroup Layers.
- {{key:design:duplicate}} Duplicate Layer, {{key:design:clear}} Deselect, {{key:design:transform}} Free Transform.
- {{key:design:pasteInPlace}} Paste in Place.
- {{key:design:up}} Bring Forward, {{key:design:down}} Send Backward, {{key:design:front}} Bring to Front, {{key:design:back}} Send to Back.
- {{key:design:moveLeft1}} / {{key:design:moveRight1}} / {{key:design:moveUp1}} / {{key:design:moveDown1}} move one pixel. Shift moves ten pixels.
- {{key:design:zoomIn}} Zoom In, {{key:design:zoomOut}} Zoom Out, {{key:design:zoomFit}} Fit on Screen.
- {{key:design:export}} Export As.

Settings has a separate Design keyboard group. Shortcut conflicts are checked within the current room and against shared commands such as Save. Quick Search lists every Design command, including alignment and distribution.

## Save and export

Canvas Size changes the canvas without scaling layers. Use its nine-point content anchor to choose where existing content stays. Resize scales content for new sizes.

Design changes save with the project and have their own Undo and Redo. Undo in Design keeps the timeline intact, and Undo in Edit keeps designs intact. Opening a project clears both histories.

Export As saves PNG, JPEG or WebP using the same drawing as the canvas. PNG and WebP can omit the canvas background for transparency. JPEG uses an opaque background. Choose a width or scale and an optional file size limit in MB. Zero disables the limit. If a file cannot fit, reduce its width or raise the limit. Existing files get numbered names. Quick Export as PNG uses the current design size and canvas background, retaining transparency when the canvas has no background.

Package Project includes design assets and image media used by designs, even when Remove unused media is enabled. Fonts are listed in the package report and must be installed on the destination computer.

## Color correction

Select images, text, shapes or a mixture of layers and expand Color Correction in Properties. Light offers Exposure in stops, Brightness, Contrast, Highlights and Shadows. Color offers Hue, Saturation, Temperature and Tint. Curves has RGB, Red, Green and Blue channels: click to add points, drag to adjust, use arrow keys to fine-tune and Delete to remove a selected interior point. Effects has Blur and Grayscale. These panels collapse independently. Enable compares with the original appearance; Reset All clears the corrections. Multi-selection changes only the setting being edited, preserving each layer's other corrections. Edits can be undone, stay editable after saving, and use the same rendering for the canvas and export. Saved layer styles include color corrections.

## Cutouts and masks

Select an image and choose Remove Background in Properties. The model runs locally with the app, including without internet. Tasks shows progress and Cancel. The original image stays intact; the result is a separate mask. Feather softens the edge and Shift Edge expands or contracts it. Edit Layer Mask opens Erase and Restore brushes with Size and Hardness. Each stroke can be undone and redone. Done leaves brush mode. Sticker Outline follows the final visible edge; shadows follow it too.

Layer Mask adds a rectangle, ellipse or polygon. Edit Mask shows that shape on the canvas with draggable handles, including the ellipse outline. Edit Mask moves its handles; Feather and Invert adjust its edge. Clip to Layer Below keeps a layer inside the visible layer below. Select one text layer and one image, then Fill Text With Image to make a clipping group. The Video panel offers Cut Out Camera when the selected recording has a camera stream. Cut Out This Frame captures the selected full frame and removes its background locally, keeping the original source and a separate editable mask.

Export Design is the blue button at the top right. Copy Credits in Export As copies attribution for third-party images. Settings → Design controls online sources, sign-in and the optional online template catalog. Search terms go only to enabled sources; downloaded images stay in the project. The **Stock** panel in Design searches photos, illustrations, vectors and icons from every connected service at once; pick the media type at the top, and **All services** or one service below it. The window button opens Stock as a large window in the middle of the screen; drag its title bar to move it and its corner to resize it, and use Put Back in Panel to dock it again. Your search, media type and service follow along. In Edit, the **Stock** tab of the browser does the same for videos, music, sound effects and images, and adds what you pick to Media or the timeline with its credit. Click a video thumbnail to download a local preview, then move the pointer left or right across it to skim. Click again to play or pause; previews are muted and cached, and adding a video still uses the original quality. Openverse works without an account and also has music and sound effects. If no service offers the type you want, **Add Service…** opens Stock Services: sign in to Magnific, or add Pixabay with your own API key (get it on its website, save it locally and use Test Connection). Magnific's stock tools use your account credits; Reccut asks once and remembers your choice until you sign out. If Magnific says **Signed in · activation needed**, click **Enable Magnific…**, then **Enable Stock Tools**. You can do this directly from the Magnific service filter. Signing in and allowing stock tools are separate steps. Source exports and projects never include keys. Pexels still needs app approval; Unsplash is not offered as a personal-key plugin.

## Reusable styles and templates

The Text panel offers Add Title, Add Subtitle and Add Badge, sized for the canvas and filled with the project name. Brand Fonts supplies the title and body fonts and changes matching existing text when edited. Brand also stores color roles, an emoji style and named Brand Kits; new generic elements use these defaults. Apply Brand restyles existing editable elements. Explicit library styles retain their example palette. Font Pairs applies separate title and subtitle fonts together; pairs with missing local fonts are hidden. It also offers 111 built-in text styles and My Styles. Save Style in the section header stores the selected layer's appearance. Text size adapts to the design height. Right click a saved style to rename, update from the selection, or delete it. You can store up to 500 styles.

Text styles with a second text color automatically emphasize the longest word using the same colors as their example. Equal-length words use the first one. Existing words marked with paired asterisks keep their emphasis instead. Applying a style replaces prior character overrides for that style's appearance settings. Your text and layer placement stay intact, and Undo restores the previous formatting. You can select another word in Properties to customize its color afterward.

Library sections show a horizontal row of cards. See All opens the whole section as a grid; Back returns to the sections. Search filters the current panel. Hover or focus previews a card on the canvas without saving or adding undo steps. A single click applies the card and selects it; Enter also applies it. Double clicking inserts only once. Drag an image to place it at that point. Drag a style or color onto a compatible unlocked layer to affect only that layer. Right click offers Apply and the actions available for that item.

Templates offers 22 built-in layouts for wide, tall and square designs, plus My Templates. Click a template or press Enter to create a new design using its size or the current canvas size. It uses the current frame, cutout, project title and My Logo when available. By Style groups templates by tags such as Bold, Minimal, Tutorial and News. Save as Template lets you assign picture and text placeholders, comma-separated tags and a color role for each text or shape layer. Import and export use .reccut-design-template files, without links to original project files.

**More Templates** in Design → Templates loads Reccut's online catalog, with 22 layouts and picture previews. It is set up automatically for new profiles and needs no account or model download. Click a card to create an editable design. Loading the catalog or a template needs internet access; previews and the list are cached for 24 hours. Designs you have already created remain editable offline. If the service is unavailable, the built-in templates still work. In Settings → Plugins → Design → Online Template Catalog, you can change the address or clear it and choose Save Catalog to turn it off. Existing saved addresses, including an empty address, are preserved. To connect an older profile, paste https://sirbull.github.io/reccut/design-catalog/index.json and choose Save Catalog.

Brand has the reusable Logo, Brand Colors, title/body Brand Fonts and a Brand Palette. Click a color to apply it to selected text or shapes, or to the background when nothing is selected. My Colors also stores up to 20 colors beside color controls. Save Color in Brand adds the chosen color; right click a swatch to remove it. My Logo is copied into each new design that uses it, so replacing the saved logo keeps existing projects intact.

Brand Elements keeps layers you styled yourself, such as a title with its box, a badge or a logo with a shape. Select them and choose Save Selection to Brand (the + button by Brand Elements, or Design › Save Selection to Brand). Click an element to add it to the open design, or drag it to a place on the canvas; it is scaled to the canvas size. My Styles is shown in Brand as well. See [[article:brand|Brand]].

## Elements, palettes and search

Elements offers editable shapes and badges, hand-drawn arrows, circles and underlines, system emoji, stickers, solid/gradient backgrounds and textures. Click or press Enter to add an item; drag places it at that canvas point. Badges remain text layers, including the sequence duration badge. Backgrounds, including gradients, create separate editable layers. New backgrounds are placed above older background layers and below normal content. Dots and grids have Pattern controls for background and foreground colors, symbol size or line width, and independent X/Y spacing. Symbols include circles, squares, diamonds, triangles, stars and hexagons. Size Variation randomizes their sizes; Random Seed selects a repeatable arrangement. Size Distribution makes symbols or grid lines larger in the center, at the edges, or toward the left, right, top or bottom. Distribution Strength controls how strongly sizes change. Older raster textures offer Make Pattern Editable, which can be undone. Right click an element to save it to My Elements. Emoji offers 3,781 choices, English search, categories and paged grids. Brand selects System, Flat or Outline as its default; the library follows this choice and Properties can change one emoji. Flat/Outline use bundled OpenMoji graphics with CC BY-SA 4.0 credits; their appearance depends on the installed system fonts.

Styles has Recommended, Colors and Fonts. Recommended combines a five-color palette with a font pair. Colors applies palettes alone; From This Frame samples colors locally from the frame selected in Video, or a suggested sequence frame if none was selected. Brand Palette uses your saved colors. Font pairs use installed fonts only. Right click to save palettes or font pairs for reuse, or delete saved items.

Palettes map to background, title, highlight, accent and stroke roles. For layers without roles, the first title uses the title color, other text uses accent and shapes use highlight. Applying a palette preserves photos, hidden layers and locked layers or groups. Dropping a palette on compatible text or a shape changes only that layer and keeps the background intact. Hover previews the result before applying it; Undo restores the previous appearance.

Search in the rail finds built-in and saved templates, text styles, elements, palettes, font pairs, project images, brand colors and your logo. Results are grouped by type. Exact names come first, followed by names starting with the search words. See All opens a group's grid. Search works offline.

## Design suggestions

Templates shows For This Video as cards after local analysis. Video shows Best Frames from the same analysis. Hover previews a suggestion; click or Enter captures the full-quality original. Templates creates an editable layout; Best Frames places a background image, preserving the complete frame and its aspect ratio. Either can create the first design. Changing the timeline discards stale frame suggestions. Title and Shuffle in Templates let you adjust the inline suggestions. More Suggestions opens the dialog with additional sizes, title ideas and optional AI title suggestions.

Choose Suggestions from the Design empty state, the Templates panel or the Design menu. Reccut analyzes the current sequence locally and offers up to six frames with four layouts for each. It favors clear, well-exposed frames, avoids fades and transitions, and spreads choices across the video. Camera visibility adds priority. Analysis is limited to about 14 seconds; slow or unavailable frames can be skipped.

Choose a canvas size and title, or type your own title. Offline title ideas come from the project and sequence names, timeline titles and captions, including Norwegian captions. Shuffle changes the layouts and title. Click a card to capture that frame at full quality and create a new editable design in one undo step. The entire source frame is retained without automatic cropping. The timeline and its playhead stay unchanged.

When an AI provider is configured, Suggest Titles with AI is available for sequences with captions. The first use in a Suggestions window names the provider and asks before sending up to 12,000 transcript characters. No image, audio or video file is sent by this action. AI never runs automatically, and offline suggestions remain available if the provider fails.

Closing Suggestions cancels the analysis or pending frame capture. Switching projects, rooms or changing the sequence also discards stale results.

## Preview and readability

Preview in the toolbar shows generic video-list layouts at 360, 246 and 168 pixels wide and in a phone layout. Switch light/dark backgrounds and the progress bar. The duration badge uses the current sequence duration. The whole design is fitted inside each preview.

Safe Zones highlights generic overlay areas for the selected size on the editing canvas. It also draws a safe frame that follows the shape of the canvas: action safe at 90%, title safe at 80%, a center cross and lines for a 4:3 center crop on wide or tall designs. These areas are guides, not platform requirements, and are never exported. Readability in the toolbar automatically checks for small text, low text-fill contrast and text overlapping an overlay area after edits. A warning dot appears when there are issues. Open it to review the warnings or run Check Readability again. Select jumps to the affected text layer. Checks use the layers behind the text and a white backdrop for transparency. Outlines and shadows may improve actual legibility.

## Variants and sizes

Canvas offers Make Variant. Export in the bottom strip offers Compare Variants. Each variant is independently editable. Keep this one marks a favorite without deleting any design. Favorites appear in the designs strip.

Resize in the toolbar creates designs for one or more selected sizes, scaling and positioning layers using anchors or relative centers. Resize current design requires exactly one target size. Export All Sizes saves the selected designs to a folder as PNG, JPEG or WebP, with dimensions in their file names. Existing files get unique names.

The Export room and Easy Export offer Also save thumbnail when the project has designs. Choose a design to save a JPEG next to the completed video with the same base name. Its appearance is prepared before video export starts, so later edits do not change it. An existing JPEG is kept and an error is shown rather than overwriting it, unless you chose to replace the video, in which case its thumbnail is replaced too.

## Open Image and canvas tools

Open as New Design in the Import Image menu, or the Open Image command, creates a separate design at the image's displayed pixel size, with just that image and a transparent canvas. Dropping images on the empty Design room does the same. The import-copy preference controls embedded or linked sources. JPEG orientation is honored. Open Image supports up to 8192 pixels per side; larger images can be placed into an existing design.

Canvas offers Crop Canvas, Rotate Canvas Left/Right and Flip Canvas Horizontally/Vertically. The Crop Tool ({{key:design:crop}}) is the same as Crop Canvas and works whatever layer is selected or locked. It has aspect presets and draggable handles; drag a handle past the canvas edge to make the design wider or taller, up to 8192 pixels per side, and drag inside to move the crop. Shift keeps the crop's shape and Alt scales it from the center. Enter or Apply Canvas Crop applies it; Escape or Cancel discards it. Cropping moves every layer and changes the canvas size. Image sources and masks stay intact, so they can still be repositioned. The canvas background adapts to the new size. All canvas operations can be undone.`,
    see: ['projects', 'package', 'export-frame'],
  },

  {
    id: 'welcome',
    section: 'Getting Started',
    title: 'Welcome to Reccut',
    summary: 'Your illustrated, searchable guide to recording, editing, AI tools and delivery. Available offline inside Reccut.',
    keywords: 'overview rooms start',
    body: `
Reccut has four rooms, shown at the top of the window. Switch between them with {{key:roomRecord}}, {{key:roomEdit}} and {{key:roomExport}}.

- **Record** captures your screen, camera and microphone, with cursor zoom.
- **Edit** is a magnetic timeline editor with the tools and shortcuts from Final Cut Pro.
- **Export** turns the project, or any file, into the format you need.
- **Design** makes thumbnails and images with separate layers.

![The Into the Wild nature project: media on the left, viewer in the centre, inspector on the right and the timeline below.](overview.jpg)

Everything belongs to a project. A project is a folder that holds the project file, your recordings, copied media, optimized media and exports.

## Start with a task

- [[article:first-edit|Make your first video]] — a complete recording, edit and export example.
- [[article:ai-setup|Connect a cloud AI Agent]] or [[article:ai-local|use a local model]].
- [[article:tools|Learn the editing tools]] and [[article:creative-reference|browse creative presets]].
- [[article:troubleshooting|Solve a picture, sound or export problem]].
- [[article:command-reference|Find every command]] or [[article:glossary|look up an unfamiliar term]].

## Finding things fast

This handbook opens in its own window, so you can keep it beside your project. Search covers article text, headings, examples and commands. Try “connect local AI”, “no sound”, “roll trim” or “export captions”. Use the chapter filter to narrow results. Click an image to enlarge it. Back and Forward return to earlier guides or search results. Cmd/Ctrl F focuses search; Option/Alt Left and Right navigate history. Escape clears search or closes an enlarged image.

Press {{key:findCommand}} and type what you want to do, for example "blade", "sync" or "color". Press Enter and the command runs, or the tool or panel opens. Both searches are at the top of the Help menu: Quick Search for commands and [[run:searchHelp|Search Help]] for this handbook. On a Mac the Help menu also has its own search field, like in other Mac apps. Every command shows its shortcut in the menus and in the search.

[[run:findCommand|Search commands]] [[run:shortcuts|Show all shortcuts]]
`,
    see: ['projects', 'search', 'shortcuts'],
  },
  {
    id: 'history',
    section: 'Getting Started',
    title: 'Project History and Autosave',
    summary: 'Autosave after changes, plus a history of earlier project versions you can restore.',
    keywords: 'autosave auto save history versions backup restore revert crash undo earlier older',
    body: `
Reccut saves the project automatically a moment after every change. Atomic writes reduce the risk of a partial project file, and the project is saved once more when you quit. Keep separate backups of important projects and media; history does not back up your source files.

In addition, a copy of the project is kept every few minutes while you work, and when you close Reccut. The copies are in the **Auto-Save** folder next to the project file, compressed. Older copies are thinned out: everything from the last two hours, one per hour for two days, one per day for a month, one per week for a year, and one per month after that.

Choose **Project History** ({{key:history}}) in the File menu to see the copies by date and time, and click **Restore** to go back to one. A copy of how the project looks right now is made first, and the restore can be undone with {{key:undo}}.

[[run:history|Project History]]
`,
    see: ['projects', 'package'],
  },
  {
    id: 'updates',
    section: 'Getting Started',
    title: 'Updates',
    summary: 'Reccut works offline and can tell you about new versions on GitHub.',
    keywords: 'update new version download github release offline',
    body: `
Reccut works fully offline. When the computer is online, Reccut checks once a day whether a new version has been released on GitHub, including while the app stays open. A small update dialog shows the new version and release notes. Choose **Download** to save the installer for your computer in Downloads, or **GitHub** to visit the release page. You can continue working while it downloads, choose **Later**, or **Skip This Version**. Nothing is installed until you quit Reccut and open the file yourself. Your projects and settings are kept.

Choose **Check for Updates** in the Help menu to check right away. Turn off the automatic check under Settings, General.

[[run:checkUpdates|Check for Updates]]
`,
    see: ['projects'],
  },
  {
    id: 'package',
    section: 'Getting Started',
    title: 'Packaging a Project for Archiving',
    summary: 'Copy the project and every file it uses into one folder, like Collect Files in After Effects.',
    keywords: 'package collect files archive reduce consolidate backup hand over move project media folder',
    body: `
**Package Project** ({{key:package}}) in the File menu copies the project file and all the files it uses into one new folder. The folder then holds everything needed to open the project later, on any computer, which is good for archiving and for handing a project over to someone else. Your open project is not changed.

Before packaging, you can tidy up, like Reduce Project in After Effects:

- **Remove unused media**: media in the browser that is not used on the timeline is left out.
- **Remove disabled clips**: clips that are switched off are removed. In the storyline they become gaps, so the edit does not move.
- **Remove switched off audio**: synced audio that is switched off in every clip is left out.
- **Remove clips on hidden tracks**.
- **Include optimized media**: larger, but smooth to edit right away.
- **Trim media to the parts that are used**: re-encode used portions of video and audio, with extra time on each side. Recording folders and still images are copied whole. Size is an estimate; re-encoding can increase it.

The window shows how many files and how much space the package needs, and warns about files that are missing. The packaging runs in the background with progress at the top of the window, and it checks that there is enough free space and that every copy is complete.

The package folder contains:

- the project file (.reccut)
- **Footage**, with every video, audio and image file
- **Recordings**, with your screen and camera recordings
- **Package Report.txt**, listing what was copied, what was removed and anything that was missing

Thumbnails, waveforms and proxies are not included. They are made again automatically when the package is opened. The paths in the package are relative, so the folder can be moved or renamed.

[[run:package|Package Project]]
`,
    see: ['projects', 'offline'],
  },
  {
    id: 'projects',
    section: 'Getting Started',
    title: 'Projects and Folders',
    summary: 'Every project gets its own folder with all its files.',
    keywords: 'new open save location folder trash sequence sequences timeline duplicate info',
    body: `
When you create a project, you give it a name and choose where it should be saved. Reccut creates a folder with that name, containing:

- **the project file** (.reccut), saved automatically after every change
- **Media**, for files you import with "Copy to project folder"
- **Recordings**, for everything you record while the project is open
- **Optimized Media**, for clips converted to an edit friendly format
- **Exports**, the default place for finished videos

![New Project: name, location and format.](newproject.jpg)

The open project is shown at the top of the window. Click it to see facts about the project (location, format, duration, sequences and media) and to open another project. The Projects window lists recent projects; use Open Other to open a project file from anywhere, and the ⋯ button to reveal a project, remove it from the list or move it to the Trash. You can also double click a .reccut file in Finder or Explorer to open it.

## Sequences

A project can hold several sequences, which are separate timelines that share the same media. Use them for a long and a short cut, or a vertical version of the same video.

- **New Sequence** ({{key:newSequence}}), the sequence button in the Media browser, or right click an empty spot in the browser. Choose a name, format and frame rate, then click **Create Sequence**. The settings start with the format of the open sequence. Cancel closes the window without creating a sequence.
- **Duplicate Sequence** copies the open sequence, or right click any sequence and choose Duplicate.

When a project has more than one sequence, they are listed at the top of the Media browser. Double click one to open it in the timeline. Right click to rename, duplicate or delete it. Format, frame rate and captions style belong to each sequence, so changing them in the Inspector only changes the open one. Export exports the open sequence.

Choose **Current Display** in the Format menu to match the pixel resolution of the screen containing the Reccut window, including Retina scaling. This is available when creating a sequence and when changing its format later. Moving Reccut to another screen updates the option; existing sequences keep their chosen size until you change it.

In a project made with the Automatic template, the first video you add sets the size and frame rate of the sequence, and Sequence Settings opens so you can keep that or choose another format. Turn off **Ask when adding the first clip** to skip the window; turn it back on in Settings › General. Change the format at any time with File › Sequence Settings (Cmd J), or in the Inspector when no clip is selected. Clips with another size are scaled to fit, and clips with another frame rate or codec play at their normal speed. If a clip's frame rate does not divide evenly into the export frame rate (25 fps in 30, for example), motion stutters slightly; the export window warns about this and suggests a better frame rate. Speed counts: a 60 fps clip at 50% fits a 30 fps sequence and gives smooth slow motion.

## Save As

**Save As** ({{key:saveAs}}) saves the project under a new name and location, in a new project folder. The media files stay where they are, and you continue working in the new project.

## Moving a project

The project file remembers where each file is, both as a full path and relative to the project file. If you move or copy the whole project folder, for example to another disk or computer, Reccut finds the files again. Thumbnails, waveforms and proxies are made again if they are missing.

To collect everything into one folder for archiving, use Package Project.

[[run:newProject|New Project]] [[run:openProject|Open Project]] [[run:saveAs|Save As]] [[run:package|Package Project]] [[run:revealProject|Reveal Project Folder]]
`,
    see: ['history', 'package', 'import', 'recording'],
  },
  {
    id: 'search',
    section: 'Getting Started',
    title: 'Quick Search',
    summary: 'Press Control Space, type the name of anything, and it is applied or opened.',
    keywords: 'command palette find help menu console fx console effects tools settings options preferences copy paste undo quit full screen menu items',
    body: `
Press {{key:findCommand}} when you are not typing in a field. A search window opens in the middle of the screen. Type a few letters of what you want and press Enter:

- **Effects** are applied to the selected clips (or the clip under the playhead), and the effect is shown and highlighted in the inspector so you can adjust it right away. Everything in the Effects browser can be found: color correction, color fills, Stylize effects such as Light leaks and Blinking Lights, Ken Burns, audio effects and audio templates. A Stylize effect with nothing selected becomes an adjustment layer. Adjustment Layer, Highlight Area, the Whole Frame effects and the Redact modes are added at the playhead.
- **Transitions** are added at the selected edit, or the edit nearest the playhead. With the playhead at the end of the last clip, the clip fades out.
- **Titles** are added at the playhead.
- **Looks** and **animations** are applied to the selected clips.
- **Settings** such as Exposure, Scale or Volume open the right tab in the inspector, and the setting is highlighted with its number field ready to type in.
- **Tools** are switched on and the tool button flashes.
- **Commands** run, exactly as from the menu. Everything in the menus is here, also About, Quit, Full Screen and Minimize. Type **copy** and press Enter to copy the selected clips, **undo** to undo.
- **Options** in Settings, such as Snapping, Loop playback or the AI provider, open Settings on the right page with the option highlighted, ready to change.
- **Media** is found and highlighted in the browser.
- **Help** articles open in the help window.

![Quick Search. The label on the left shows what kind of result it is, and commands show their shortcut.](palette.jpg)

With nothing typed, scroll down to see everything you can search for, grouped by type, with the shortcut next to each command.

The top right corner shows how many clips are selected, so you know what an effect will be applied to. Press {{key:findCommand}} again or Escape to close it. You can also open it with Cmd K (Ctrl K on Windows) or the question mark at the top right.

**On a Mac with more than one keyboard language,** macOS uses Control Space to switch language, and the key never reaches Reccut. Reccut checks this when it starts and asks you once: choose **Use ⌘K**, choose your own key in **Settings › Keyboard**, or turn the macOS shortcut off with **Open macOS Keyboard Settings** (Keyboard Shortcuts › Input Sources). Settings › Keyboard also marks every shortcut macOS takes, and does not let you pick one.

To search what is said in your footage instead, use [[article:transcript-search|Transcript Search]] ({{key:transcriptSearch}}).

On a Mac the Help menu also has a search field. Type a word and macOS points to the menu item, just like in other Mac apps. The help window ({{key:help}}) has its own search with articles and pictures.
`,
    see: ['shortcuts', 'effects'],
  },
  {
    id: 'transcript-search',
    section: 'Getting Started',
    title: 'Transcript Search',
    summary: 'Search what is said in all your footage, and open the clip at the moment it is said.',
    keywords: 'transcript transcribe transcription speech spoken said words dialogue interview find footage raw media search whisper option space alt space logging',
    body: `
Transcript Search finds words in what people say in your media, across every clip in the project. Press {{key:transcriptSearch}} in the editor, or choose [[run:transcriptSearch|Help → Transcript Search]].

![Transcript Search with the word sunrise typed in. Each result shows the timecode, the sentence with the word highlighted, and the clip it is in.](transcript-search.jpg)

## Transcribe your media

Before you can search, the speech has to be written down. This happens once per clip:

1. Open Transcript Search. The top right corner shows how many of the clips with sound are transcribed, for example **0 of 5 transcribed**.
2. Choose the spoken language. **Detect automatically** works for most clips, but choosing the language is faster and more accurate.
3. Click **Transcribe 5 clips**.

The clips are transcribed one at a time by the speech model on your computer, the same model as for [[article:captions|captions]]. Nothing is sent from your computer. The bar shows which clip is being transcribed. You can close the window and keep working; the transcription continues in the background, and **Stop** ends it after the current clip.

Every clip with sound is included: video with sound, audio files and the camera sound of Reccut recordings (the screen sound when the recording has no camera sound). Clips that are offline are left out until they are found again.

If no speech model is installed, the window for AI models opens so you can download one. You can also install and switch models in **Settings → AI**, or with **Manage Models** in the Captions tab. Smaller models are faster, larger ones more accurate.

## Search

Type a word or a few words. Results appear as you type: every sentence where all the words are said, with the timecode and the name of the clip. The words are highlighted. Upper and lower case do not matter, and part of a word is enough, so **sun** also finds sunrise and sunset.

Use the arrow keys to move through the results, and press Enter or click a result to open the clip in the viewer at that moment. From there, mark a range and add it to the timeline as usual. Press Escape or {{key:transcriptSearch}} again to close the window.

## Good to know

- **The transcript is saved in the project.** You only transcribe a clip once, and it is searchable the next time you open the project. Transcribing does not add an undo step.
- **Times are in the clip's own time**, so trimming or moving the clip on the timeline does not change where a result points.
- **New clips** are not transcribed automatically. When you add media, the window shows how many are left, for example **Transcribe 2 clips**.
- **Transcribe all again** transcribes every clip again, for example in another language or with a larger model. The old transcript is replaced.
- **The AI Agent** shares the transcripts. Clips the agent has transcribed for an edit can be searched here.
- **Words that span two sentences** are not found together, because each sentence is searched on its own. Search for a shorter part instead.
- **Music** has sound too, so it is counted among the clips. Its transcript is usually empty, which does no harm.
- On Windows, Alt Space can also open the window menu of some apps. If it does not open Transcript Search, choose another shortcut in [[article:shortcuts|Keyboard Shortcuts]].
`,
    see: ['search', 'captions', 'ai-plugins'],
  },
  /* Opptak */
  {
    id: 'recording',
    section: 'Recording',
    title: 'Recording Screen and Camera',
    summary: 'Screen, camera and microphone are recorded separately, so everything can be changed afterwards.',
    keywords: 'record capture webcam switch cameras multicam pip layout keystrokes keystroke add-on gaming wasd mouse clicks controller gamepad input overlay cursor zoom system audio area region crop part of screen countdown shortcut hotkey global pause resume window tray menu bar control bar crash recover microphone test level',
    body: `
Choose a screen, a camera and a microphone in the Record room. Turn on system audio to record the sound from your computer.

Under **Recording → Video format**, choose MP4 (H.264), MOV (H.264), MKV (H.264), or WebM (VP9 or VP8). **Audio format** offers codecs supported by that container when recording system audio or camera with microphone; Automatic chooses a matching codec. Microphone audio without a camera is saved as a separate audio file. With no camera and system audio off, choose M4A (AAC), Ogg (Opus), WAV (16-bit PCM), FLAC or MP3, also while recording the screen. To record only audio, choose **No screen** and **No camera**. Your choices are remembered. Formats cannot be changed during countdown, recording or saving.

Recordings are written to disk continuously for crash recovery, then finalized in the selected format when you stop. Finalizing may take a moment. PCM and FLAC use uncompressed audio capture. If finalizing fails, Reccut keeps the original recording and shows a message.

## Start recording from any app

Press the record shortcut to start and stop recording: by default **Control Option 0** on a Mac and **Ctrl Shift 0** on Windows (the keys can be changed under Shortcuts in the Record room). The same keys with **9** pause and resume. By default these shortcuts also work from other apps while the Record room is open. They can override those combinations in other apps. Turn off **Allow shortcuts in other apps** under **Record → Shortcuts** to limit them to Reccut outside a recording. During recording, all recording shortcuts always work in the background so you can stop, pause and switch layouts. Input fields and dialogs in Reccut keep their keys. The floating recording controls and tray menu also let you pause and stop.

While you record, you can always see that the screen is being recorded, without it ending up in the video:

- a small **control bar** floats over your other apps, with the time, the microphone level, **Pause** and **Stop**. It is hidden from the recording on macOS and Windows.
- the **Reccut icon** in the menu bar on macOS shows a red dot and the time. On Windows the icon in the taskbar tray turns red; click it for Start, Pause, Stop and Show Reccut.
- **Hide Reccut while recording** puts the Reccut window away when you start, and brings it back when the recording is saved.

Paused parts are left out of the video, and cursor zoom and layouts follow along.

## Record one window

Choose a window instead of a screen under **Screen**. Only that window is recorded, even if it is moved or covered. Click Refresh list of windows if a new window is missing. Cursor zoom is off for window recordings.

## Check the microphone

Under the microphone meter, Reccut tells you if the microphone is silent, very quiet, good or too loud. Click **Test** to record four seconds and hear them played back.

**Input gain** starts at **0 dB**. Drag the slider or type a value to raise or lower the microphone level. Open **Microphone mixer** for input and output meters in dBFS, a peak hold, average level, a frequency spectrum, three-band EQ, an 80 Hz low cut and a compressor. Aim for speech peaks between −18 and −6 dBFS. If the input clips before gain, lower the input level on the microphone or in your system settings.

Choose **Flat**, **Clear speech**, **Warm voice** or **Bright voice** as a starting point. Changes apply to both Test and new recordings, and are saved automatically when the mixer closes and between app launches. **Reset to Flat** restores 0 dB gain and neutral processing. Processing is baked into the recorded microphone audio; system audio stays separate.

## Use an audio interface or an external camera

Audio interfaces, USB microphones and HDMI capture devices such as Elgato Cam Link appear in the **Camera** and **Microphone** menus as soon as they are connected. If you unplug the one you chose, Reccut uses another device and goes back to yours when it returns.

Open **Settings → Audio & Video** for more:

- **Input channel**: a microphone in input 1 of an audio interface is recorded on the left side only. Choose **Left only (input 1)** or **Right only (input 2)** to hear it on both sides. **Mono** mixes both inputs into one signal.
- **Output**: where Reccut plays sound. **System default** follows your computer.
- **Resolution** and **Frame rate**: what Reccut asks the camera for. The line below shows what it really sends. Over HDMI the format is set on the camera.
- **Delay microphone**: an HDMI camera shows the picture slightly after the sound. If your lips are out of sync in the recording, increase this in small steps.

## Switch between cameras

With more than one camera connected, the other cameras are listed under **Camera** in the Record room. Turn on the ones you want to switch to, then press **Control Option C** on a Mac or **Ctrl Shift C** on Windows to go to the next camera, before or during the recording. The cameras you turned on stay ready, so the switch happens at once.

The recording keeps one camera file that shows the camera that was active at each moment. It is made at the size of the camera that was active when you started; a camera with another shape is cropped to fill the picture. **Mirror** and **Delay microphone** apply to all cameras, so an HDMI camera and a webcam can need different values.

## If Reccut or the computer crashes

The recording is written to disk while you record. If Reccut is closed by a crash or a power cut, it offers to **recover** the recording the next time it starts, with layouts and cursor movements up to the last few seconds.

## Record only part of the screen

Under **Record**, choose **Area** instead of Full Screen. The screen is covered with a dark layer: drag to select the area, drag the box or its corners to adjust it, and click **Use Area** (or press Return). The buttons at the bottom lock the shape to 16:9, 9:16, 1:1 or 4:3.

- **Adjust in Preview** shows the whole screen in the preview, so you can move and resize the area there instead.
- A thin frame on the screen shows the area while you are in the Record room. It turns red while you record. It is drawn just outside the area, so it never ends up in the video.
- Only the area is saved, so the rest of the screen never ends up in the file. The cursor zoom follows the area.

## Countdown

Choose a countdown of 3, 5 or 10 seconds under Recording. The numbers are shown in the preview and in the middle of the area on the screen. Press the record button again to cancel it.

![The Record room. The layouts at the bottom switch between camera, screen and picture in picture.](record.jpg)

- The layout buttons, or the shortcuts shown on them (1–8), switch between camera full screen, screen only, the camera in a corner and camera and screen side by side (7 and 8). They work from other apps by default while the Record room is open, and always during recording. You can disable background shortcuts outside a recording with **Allow shortcuts in other apps** under **Record → Shortcuts**.
- Choose the camera shape (circle, square or 16:9), size and mirroring.
- Turn on **Show PiP on screen** under Camera to see the camera over the app you are demonstrating. It follows the recording's position, size and shape, including when recording a screen area. Clicks pass through to the app underneath. It appears while Reccut is in the background and hides when you return. Use the layout shortcuts with **3–6** to switch corners. This is available for display and area capture. On macOS and Linux, the on-screen camera can also appear in the screen file; leave it off if you need a clean screen file for later editing.
- **Show keystrokes** needs the optional **Keystroke Add-on**. Reccut itself never reads the keyboard outside its own window. Click **Get Add-on**, or choose it under **Plugins** in Record, to read what the add-on does before it is downloaded: it reads the keyboard for the whole computer while you record, only shortcuts with Cmd, Ctrl, Alt or Win (plus Esc and the F keys) leave it, and they are saved in the recording so you can change them in Edit. It runs only while you record, and **Keys** in the recording controls shows when it is active. Reccut's own shortcuts are never shown. Remove the add-on under Overlays.
- With the add-on installed and **Show keystrokes** on, choose what to read: **Shortcuts**, **Keyboard** (Off, Left half or Whole), **Mouse buttons** and **Controller**. Then choose how to show it: **Keys as you press them**, a **Live overlay** of the keyboard, mouse and controller, or both. **Overlay X** and **Overlay Y** place the overlay, and you can move it per clip in Edit. Each keyboard mode asks first, because it saves those keys in the recording, also when you type. Whole saves nearly everything you type, including passwords outside macOS. Turn it off before you record normal work. A controller shows up after you press a button on it.
- A recording with keystrokes gets its own **KEYS** layer above the screen and PiP in Edit. It follows the screen when you move, trim or cut, and you can select it to change it, or delete it without touching the recording.
- **Cursor zoom** zooms in on the mouse pointer. Press the recording shortcut with **M** to turn it on and off.
- The recording is saved in the Recordings folder of the open project and added to its media. If the timeline is empty, it is also placed on the timeline.

Everything is saved as separate files, so in the editor you can still change the layout, camera shape, overlays and the level of the microphone and system audio.

Screen recordings with a camera are added as two clips: the screen on **V1** and **PiP** on **V2** (or the next available video track). They are linked, so moving, trimming, cutting or changing the speed keeps them in sync. Click PiP to select only the camera. Microphone and system audio stay on the screen clip.

To place the camera freely, select **PiP** and open **Recording** or **Video**. Drag it in the viewer, use the handles to scale and rotate it, or type values under **Transform**. The anchor point starts in the middle of the PiP, and follows it when the layout changes.

To move yourself inside the frame, use **Offset X** and **Offset Y** under **Camera**. Offset works where the frame crops the picture, so a 9:16 frame on a 16:9 camera moves sideways. Both can be keyframed.

Every recording file carries its own recording data: which part it is, how the two files line up, the layout, size and cursor events. Importing either file brings in the whole recording, with screen and camera in sync and placed as you recorded them, even if the files were moved or renamed. Keep both files in the same folder. WAV and Ogg files cannot carry this data, so keep their names if you move them.

If your camera image is too dark, select the **PiP** clip and open **Color → Camera Color** (also in **Recording**). Raise **Exposure** to brighten it, or adjust **Contrast**, **Saturation** and **Temperature**. All color and effect controls on this clip affect only the camera, including when it fills the screen. Changes are saved in the project and included in the export. **Reset Camera Color** restores the four simple controls, including their keyframes.

Choose **Detach PiP** in the Recording tab or the clip's right click menu to edit its timing independently. In **Recording → PiP Connection**, choose a screen recording to link it again; this synchronizes PiP to that screen clip. For an older recording that is still one combined timeline clip, choose **Show PiP on Separate Track** in Recording or the right click menu.
`,
    see: ['projects', 'editing', 'redact'],
  },

  /* Media */
  {
    id: 'import',
    section: 'Media',
    title: 'Importing Media',
    summary: 'Copy files into the project, or leave them where they are.',
    keywords: 'import copy leave in place formats drag',
    body: `
Choose Import Media ({{key:import}}) and select files, or drag files from Finder or File Explorer into the main window. The import window opens with the dropped files selected, so you can choose whether to copy and optimize them. Importing adds them to the media browser; dropping directly onto the timeline also places them there after confirmation. The Export room has its own drop area for batch conversion. Reccut reads about as many formats as VLC, so you should not need to convert anything first:

- **Video:** MP4, MOV, MKV, WebM, AVI, MXF, MPEG 1 and 2, MPEG-TS, M2TS and AVCHD (.mts) from cameras, DV, FLV, WMV, 3GP, OGV, Y4M and raw H.264 or HEVC streams. Codecs include H.264 and HEVC (also 10-bit and 4:2:2), ProRes (also 4444 with alpha), DNxHD and DNxHR, AV1, VP8, VP9, FFV1, MJPEG and Theora.
- **Audio:** WAV, AIFF, FLAC, MP3, AAC and M4A, ALAC, Ogg, Opus, WMA, AC-3, E-AC-3, DTS, AMR, CAF, WavPack, TTA, Speex, MP2 and more.
- **Images:** JPEG, PNG, GIF, WebP, HEIC, JPEG XL, AVIF, TIFF, BMP, TGA, EXR, HDR, DPX, JPEG 2000, QOI and camera RAW photos, plus layered PSD and SVG files. Animated GIF and WebP become video clips.
- **Image sequences:** numbered frames (render_0001.png, render_0002.png …) from animation and 3D programs. Turn on **Import numbered images as one video** in the import window and choose the frame rate. One frame is enough: the whole numbered sequence becomes one video clip. Frames with transparency keep it, and EXR, DPX and 16-bit frames keep their extra precision.

Interlaced video (from TV and older cameras) is deinterlaced, video with transparency keeps its alpha, and damaged files are read as far as possible.

![Import options.](import.jpg)

The import window works like the Finder. Pick a place or a drive on the left, double click a folder to open it (or select it and press Enter), and see the clips as a list, as small, medium or large icons, or with details such as duration, size and date. Click a clip to preview it on the right. Check the box on each clip you want, or double click it. Space checks the clip you are previewing, and **Select All** checks every file in the folder. You can check clips from several folders, and drag files in from the Finder. The window then opens the folder the dropped files came from. Then choose how they are imported:

- **Copy to project folder** copies the files into the Media folder of the project. The project keeps working if the originals are moved or a drive is disconnected.
- **Leave files in place** refers to the files where they are, which saves disk space.
- **Create optimized media** converts the clips to an edit friendly format in the background.
- **Synchronize audio files with video** matches audio files to the video clips and merges them, ready for editing.

Your choices are remembered and used when you drag files in. Files that cannot be played directly are converted in the background, and files that cannot be read are listed in a message.

[[run:import|Import Media]]
`,
    see: ['optimize', 'sync', 'hdr'],
  },
  {
    id: 'browser',
    section: 'Media',
    title: 'The Browser',
    summary: 'Filmstrips you can skim, mark with I and O, and add with a key or by dragging.',
    keywords: 'browser filmstrip list icon grid view select multiple range skim in out mark i o append insert connect overwrite drag row height zoom viewer scrub',
    body: `
The browser shows every clip as a filmstrip with its waveform, like in Final Cut Pro. Hold the pointer over a clip to skim it; the viewer shows the frame under the pointer.

![Nature footage in the Media browser. Each filmstrip previews a source clip.](browser.jpg)

## Mark a range

- Skim to where the range should start and press {{key:setIn}}. Skim to the end and press {{key:setOut}}. A yellow frame shows the range, and the name bar shows its start, end and length.
- You can also drag across the filmstrip to select a range, and drag the yellow edges to adjust it.
- {{key:rangeClip}} marks the whole clip, and {{key:clearRange}} removes the range.
- A click in the filmstrip selects the whole clip and places the white browser playhead. I and O use the playhead when the pointer is not over a clip.

## Put it in the timeline

- {{key:append}} appends the range to the end of the storyline.
- {{key:insert}} inserts it at the playhead, {{key:connect}} connects it above the storyline and {{key:overwrite}} overwrites from the playhead.
- Or drag the yellow range down to the timeline. To use the whole clip, click it and drag it, no In or Out needed.

## List and icon view

The three buttons at the top of the browser switch between **filmstrips** (the default), **icons** and a **list** with the name, length and format of each file. In icon and list view you work in the viewer instead:

1. Click a clip. It opens in the viewer, with a bar under the picture that runs from the start to the end of the clip.
2. Click or drag in the bar to scrub through the clip, or play it.
3. Press {{key:setIn}} where the part you want starts and {{key:setOut}} where it ends, or click **In** and **Out**. The yellow frame in the bar shows the range, and you can drag its edges. The list shows how long the range is.
4. Drag the picture from the viewer down to the timeline, or press {{key:append}}, {{key:insert}}, {{key:connect}} or {{key:overwrite}}.

![List view. The clip opens in the viewer, and the yellow frame in the bar under the picture marks the part that goes on the timeline.](browser-list.jpg)

## Row length and height

Use **Row** above the filmstrips to choose how much time each row shows, from the whole clip down to 5 seconds. Long clips then wrap over several rows, so you can find the exact moment. **Height** makes the frames bigger or smaller. Both are remembered.

## More

- Click to select a clip, {{key:selectAll}} to select all media while you work in the browser, Cmd or Ctrl click to add a clip, and Shift click to select a row of clips.
- Right click for more: Synchronize Audio, Optimize Media, Reveal in Finder and Remove from Project.
- Drag several selected clips to the timeline to place them one after another.

The browser tabs hold titles, transitions, effects, captions, stock media and Brand, your own saved titles, lower thirds and effect presets. Show them with {{key:browser:media}}, {{key:browser:titles}}, {{key:browser:transitions}}, {{key:browser:effects}} and {{key:browser:captions}}.
`,
    see: ['adding', 'skimming', 'sync'],
  },
  {
    id: 'optimize',
    section: 'Media',
    title: 'Optimized Media',
    summary: 'Convert clips to a high quality format that is smooth to edit.',
    keywords: 'optimize transcode proxy prores convert background',
    body: `
Camera files are often hard to decode, which makes skimming and playback heavy. Optimize Media ({{key:optimize}}) converts the selected clips in the background:

- 8-bit clips become H.264 with a keyframe every half second, at very high quality.
- 10-bit and HDR clips become 10-bit VP9, so the extra precision is kept for color correction.

The files are saved in the Optimized Media folder of the project and used for playback from then on. Progress is shown at the top of the window, where you can also cancel it. The original files are never changed.

You can also choose Create optimized media when you import.

**Proxies and export.** Formats the preview cannot play directly, such as ProRes, DNxHD, MPEG-2, interlaced and HDR video, get a proxy when you import them: a copy of at most 1920 pixels that is light to edit. H.264, HEVC, VP9 and AV1 play directly. By default the export reads the original files, also ProRes, so the proxy never limits the quality. Projects containing HDR use a shared linear-light export for both HDR and SDR when their edits support it; SDR highlight conversion happens after composition. The editing preview uses an approximate, separate SDR conversion. Choose **Source media › Optimized media** for a faster SDR export from the copies you edit with; proxy-only files are then at most 1920 pixels and use the preview conversion. If an original is missing, SDR export can use a copy. **HDR PQ** always requires the original. See HDR, 10-bit and RAW for mixed-color behavior and current limits.

[[run:optimize|Optimize Selected Media]]
`,
    see: ['import', 'hdr'],
  },
  {
    id: 'hdr',
    section: 'Media',
    title: 'HDR, 10-bit and RAW',
    summary: 'How Reccut handles HDR video, 10-bit clips and camera RAW photos.',
    keywords: 'hdr pq hlg 10 bit raw dng cr2 nef arw tone mapping log lut cube apple log slog s-log3 vlog flog logc braw r3d prores raw',
    body: `
**HDR video** (PQ and HLG, for example from iPhones and mirrorless cameras) is detected on import and marked HDR in the browser. Editing and the Export preview remain tone-mapped SDR. SDR is still the default output.

## Mix HDR and SDR; choose either output

Place PQ, HLG and SDR clips on the same timeline, including layers, transitions, images, titles and captions. You do not need to convert the source files or maintain separate projects. In **Export → Output color**, choose **SDR (standard)** or **HDR PQ — Early Access**. Quick Search and the AI Agent can open **Prepare SDR Export** or **Prepare HDR PQ Export**; review the settings and start Export. No extra download is required.

With **Originals**, supported projects containing HDR share one floating-point, linear-light composition for either output. Effects, grading, opacity and transitions happen before the output conversion. In HDR, SDR reference white is 203 nits while original HDR highlights remain brighter. In SDR, the final picture becomes Rec.709: midtones retain their linear brightness, a smooth fixed shoulder reserves space for bright highlights, and wide colors are reduced toward neutral to fit the SDR gamut. SDR white becomes slightly softer to leave highlight room. This does not add HDR detail to an SDR source or make SDR as bright as HDR.

The improved SDR conversion supports the same edits as HDR export, with SDR H.264, HEVC, AV1, VP9, ProRes and GIF output. If the project uses an unsupported edit, unavailable originals or **Optimized media**, SDR export instead uses the editing preview's source conversion; the Output color notice explains why. SDR-only projects keep their existing renderer. The editing preview and scopes remain approximate SDR and may differ from the final mixed-color export. Check a short exported section before a long render. SDR is useful for ordinary displays; HDR delivery requires an HDR-capable player and display.

## Export HDR PQ (Early Access)

Open **Export → Preset → HDR PQ (Early Access)**, or search for **Prepare HDR PQ Export** in Quick Search. You can also choose **Output color → HDR PQ — Early Access**. This selects HEVC and Originals. Choose the size, frame rate, range and destination, then export. The AI Agent can prepare the same preset with the registered command.

The output is 10-bit HEVC with BT.2020 primaries and PQ transfer in MP4, MOV or MKV. Original PQ highlights are preserved. HLG input is converted to PQ using a nominal 1000-nit display, system gamma 1.2 and zero black. HLG output is not available yet. There is no additional model or codec download. The graphics device must support WebGL 2 and floating-point color buffers.

HDR export supports video cuts and trims, speed changes, position, scale, rotation, crop, anchor, opacity and fades, plus SDR images, titles, captions and the existing audio mix. Video exposure and layer compositing operate in linear light. SDR graphics use a 203-nit reference white; placing SDR video in a PQ file does not create additional highlight detail. Untagged video is treated as limited-range BT.709.

### Transitions, effects and grading

Add effects, transitions and color corrections with their normal controls in **Edit**, then choose HDR PQ in Export. Quick Search and the AI Agent use the same effect and transition controls; no separate HDR effects need to be downloaded or enabled.

All ten timeline transitions are supported: Cross Dissolve, Fade to Black, Fade to White, Push Left, Push Right, Push Up, Wipe, Circle Reveal, Zoom and Blur. They also work as entrances/exits on upper video tracks. Moving transitions support their Motion Blur option. Transitions combine HDR images in linear light; Fade to White uses the 203-nit reference white.

All source effects in the Effects browser have an HDR path: blur, glow, color fills, gradients, noise, film grain, glitch, VHS, RGB split, chromatic aberration, scanlines, light leaks, blinking lights, lens flare, color/luma/reference keys, Advanced Hue / Saturation, saturation, contrast, opacity, Motion Blur and Natural Motion Blur. Stack order, keyframes and effect masks are respected. Rounded corners, borders and drop shadows are supported on video clips. Clip visibility masks and adjustment layers work with HDR; source-dependent effects such as Natural Motion Blur and the reference key require a video source.

Exposure, white balance, highlights/shadows, color wheels, contrast and saturation operate on floating-point HDR values. Exposure follows the existing editor scale: +50 is one stop and +100 is two stops. Film looks preserve the highlight scale while applying their creative color transform; they are separate from camera LOG conversion. Generated colors and light fields use SDR reference white and can be blended with HDR footage without reducing the footage to SDR. Effects can intentionally replace, darken or brighten highlights according to their settings.

Natural Motion Blur reconstructs neighboring original frames in linear light. The reference key compares an SDR analysis image with the captured viewer reference to compute transparency, while retaining original HDR colors in the foreground. These analysis images are local and do not replace the HDR export image.

**Current limits:** tracking links, slideshows, stabilization, non-Normal clip blend modes, camera LOG/LUTs, recording clips and source-video alpha are not supported by HDR export yet. The export stops and identifies unsupported edits instead of dropping them. Originals must be available; SDR proxies cannot replace them. HDR still-image formats are not developed as HDR sources. Existing image/title styling is rasterized as SDR before linear layer compositing.

PQ signals encode up to 10,000 nits. Export writes the actual PQ/BT.2020 signal tags but does not invent mastering-display or content-light metadata. This is early-access PQ export, not a certified HDR10 mastering workflow. Export is currently software-encoded and can be slow, especially at 4K. The preview and scopes do not show the delivered HDR luminance. Check the resulting file on an HDR-capable display and player; Mac/Linux and physical HDR playback still need validation.

**10-bit clips** keep their precision: optimized media stays 10-bit, and color correction is calculated in 16-bit floating point.

**Camera RAW photos** (CR2, CR3, NEF, ARW, DNG, RAF, ORF, RW2 and more) are imported using the full size JPEG the camera stores inside the file, with the camera's white balance and the right orientation. The RAW data itself is not developed.

**RAW video** is decoded with the camera maker's own software. When it is installed, Reccut converts the clip to ProRes 4444 when you import it, next to the original file, and uses that file from then on:
- **Blackmagic RAW:** Blackmagic RAW from Blackmagic Design (or DaVinci Resolve).
- **RED R3D and Nikon N-RAW:** REDCINE-X PRO from RED.
- **ARRIRAW:** ARRI Reference Tool (command line) from ARRI. The clip becomes Rec. 709.
- **ProRes RAW** on a Mac: Apple's own decoder (Pro Video Formats, or Final Cut Pro).

If the software is missing, Reccut shows a link to the maker's page, and **Locate** if it is installed somewhere else. Canon Cinema RAW Light has no decoder other apps can use, so export those clips to ProRes in Canon's Cinema RAW Development first.

**LOG footage** (Apple Log, S-Log3, V-Log, F-Log, LogC3) looks flat until it is converted to normal colors. Choose the camera in **Camera LUT** in the Info tab, or choose a .cube LUT file from the camera maker. It applies to every clip from the file, in the viewer and the export, before the color correction.

The Info tab in the inspector shows the bit depth, HDR format and which file is used for playback.

![Info tab.](info.jpg)
`,
    see: ['color', 'optimize'],
  },
  {
    id: 'layers',
    section: 'Media',
    title: 'Photoshop and Illustrator Layers',
    summary: 'Import a PSD or SVG and choose which layers to use.',
    keywords: 'photoshop psd psb illustrator ai svg layers layered graphics logo',
    body: `
Import a Photoshop file (.psd or .psb) or an SVG with layers, and Reccut shows its layers with small previews. Tick the layers you want; hidden layers start unticked.

![Choosing layers from the nature project’s SVG title artwork. The same dialog is used for Photoshop layers.](layers.jpg)

- **Separate layers**: each layer becomes an image with transparency, in the size of the document, so the layers line up exactly. With Add to the timeline, they are stacked above the storyline, the bottom layer lowest, and grouped so they move together. Animate each layer in the Video tab, for example to slide a logo in.
- **One merged image**: the ticked layers are combined into one image.

The images are saved in the project's Media folder.

Photoshop files in RGB, grayscale and CMYK, 8, 16 and 32 bit, are supported, with layer groups, names and opacity. Blend modes, masks, adjustment layers and layer styles are not applied.

**Illustrator:** save the artwork as SVG (File > Save As > SVG, or Export As SVG). Each top level layer in Illustrator becomes a layer in Reccut, drawn sharp at a large size. Illustrator files (.ai) cannot be read directly; you can also export them from Illustrator as a Photoshop file with layers.
`,
    see: ['import'],
  },
  {
    id: 'offline',
    section: 'Media',
    title: 'Media Offline and Relinking',
    summary: 'Missing files are shown as a test card with the file name.',
    keywords: 'offline missing relink moved disconnected drive test card',
    body: `
If a file the project uses has been moved, renamed or is on a drive that is not connected, Reccut shows a test card instead of the picture, in the style of the classic television test card. The name of the missing file is at the top and MEDIA OFFLINE at the bottom. The card is drawn for the format of the project, so the circle stays round in 16:9, 4:3, square and vertical projects. Exports show the same card, so nothing is silently left out.

![The Media Offline test card.](offline.jpg)

- Missing media gets a red OFFLINE badge in the browser, and its clips are striped red on the timeline.
- Reccut checks again when the project opens and every time you come back to the window, so a drive that is connected again is found automatically.
- If optimized media or a playable copy still exists, the clip keeps playing from that.
- To find a file yourself, right click the clip in the browser and choose Relink File ({{key:relink}}), then pick the file. The clips on the timeline keep all their edits.
- Copy to project folder when you import, and the project keeps working even if the originals are moved.

[[run:relink|Relink File]]
`,
    see: ['import', 'projects'],
  },
  {
    id: 'sync',
    section: 'Media',
    title: 'Synchronizing Audio',
    summary: 'Line up sound from an external recorder with your video automatically.',
    keywords: 'sync synchronize audio external recorder microphone merge auto sync waveform',
    body: `
Reccut compares the sound in your video clips with audio files from an external recorder or microphone, and finds where they match. It works on the loudness of the sound, so different microphones and levels do not matter.

## In the browser: merge before you edit

Select the video clips and the audio files that belong to them (for example everything with {{key:selectAll}}), then choose Synchronize Audio ({{key:syncAudio}}) or right click and choose it there.

- Each audio file is added to the matching video clips as an extra audio track. One long recording can match many video clips, and one clip can get audio from several recorders.
- The camera audio is switched off, but kept. When you drag the clip to the timeline it brings both tracks, with the camera audio switched off. Switch between them whenever you like.
- Remove Synchronized Audio ({{key:removeSync}}) takes the merged audio away again.

## On the timeline: place audio under the video

Put an audio clip below the timeline, select it and choose Auto Sync Audio ({{key:autoSync}}), or right click it.

- If the audio is longer than the video, it is trimmed to the video. If it is shorter, it is just moved to the right place.
- Every video clip is compared with the whole recording, so each piece is placed where its sound matches, even when the clips are in a different order than they were recorded.
- If the audio matches several clips, you choose Sync to First Clip or Split and Place, which puts a piece under each clip.
- The synced audio can be grouped with the video, and the camera audio switched off (but kept). These choices are remembered, and are also in Preferences.
- Select several audio clips to sync them all at once, or select video clips too to sync only to those.
`,
    see: ['audio', 'grouping', 'enable'],
  },

  /* Redigering */
  {
    id: 'editing',
    section: 'Editing',
    title: 'The Timeline',
    summary: 'A magnetic storyline with connected clips above and audio below.',
    keywords: 'timeline storyline magnetic lanes tracks connected override connections tab grave',
    body: `
The main row is the **storyline**. Clips in it always sit next to each other, so there are never accidental gaps. Video, images and titles can be connected above the storyline, and audio is placed below. Connected clips move with the storyline clip they sit on.

**Override Connections:** hold **Tab** while you drag to move a storyline clip without its connected clips. Titles, images, audio and grouped clips stay where they are. **Example:** reorder two shots while the music and the title stay in place. Tab is on every keyboard, unlike the grave key that Final Cut Pro uses. You can press or release Tab in the middle of a drag; the timeline updates at once. Over the timeline, Tab is used for this instead of moving keyboard focus.

![The timeline with track headers on the left.](timeline.jpg)

- The track headers hide a track, mute it or lock it. To add a track, drop a clip on the empty row at the top or bottom.
- Lift from Storyline ({{key:lift}}) moves a clip up so you can place it freely; Overwrite to Storyline ({{key:overwriteDown}}) brings it back.
- Insert Gap ({{key:insertGap}}) adds an empty space at the playhead.
- Zoom with {{key:zoomIn}} and {{key:zoomOut}}, or {{key:zoomFit}} to fit everything. Zoom far enough in and the ruler shows each frame as its own cell.
- Every edit lands on a whole frame: moving, trimming, snapping and cutting, also when you cut while the video plays.

## Trackpad and mouse

- **Two fingers sideways** move along the timeline, **two fingers up and down** scroll between the tracks, like in Final Cut Pro. This also works over the track headers on the left.
- **Pinch** to zoom in and out. The point under the pointer stays where it is, so you zoom straight into the part you are looking at.
- With a mouse, the wheel scrolls up and down, Shift and the wheel scrolls sideways, and Ctrl or Cmd and the wheel zooms one step at a time. {{key:zoomFit}} fits the whole project.
- Snapping ({{key:snapping}}) makes clips and the playhead snap to edits and markers.
`,
    see: ['tools', 'adding', 'grouping'],
  },
  {
    id: 'timeline',
    section: 'Editing',
    title: 'Moving and Deleting Clips',
    summary: 'Delete closes the gap; Shift Delete leaves it. Make tracks taller or shorter.',
    keywords: 'delete move gap lift overwrite storyline track height taller shorter resize',
    body: `
Drag a clip in the storyline to move it; the other clips make room. Drag connected clips freely in time and between tracks. Hold Tab while dragging to leave the connected clips where they are (Override Connections).

- Delete ({{key:delete}}) removes the selection and closes the gap.
- Delete and Leave Gap ({{key:deleteGap}}) leaves an empty space.
- Cut, copy and paste work as usual ({{key:cut}}, {{key:copy}}, {{key:paste}}). Pasted clips are placed at the playhead.
- Comma and period nudge a clip one frame ({{key:nudgeLeft}} {{key:nudgeRight}}).
- Audio stays on the audio track you drop it on. Audio clips it overlaps there move down to the nearest free audio track.

## Track height

Drag the bottom edge of a track header (to the far left of the timeline) to make the track taller or shorter, like in Premiere Pro. Hold Shift to change all video or all audio tracks at once, and double click the edge to go back to the standard height. Option (Alt) and scrolling over a track header does the same. A taller track shows bigger thumbnails and waveforms.
`,
    see: ['editing', 'tools'],
  },
  {
    id: 'tools',
    section: 'Editing',
    title: 'Tools',
    summary: 'Select, Trim, Position, Range, Blade, Zoom and Hand.',
    keywords: 'tools select trim position range blade zoom hand cursor',
    body: `
The tools are in the toolbar above the timeline. The pointer changes to show what will happen.

![The timeline toolbar with tools, snapping, skimming and audio skimming.](toolbar.jpg)

- **Select** ({{key:tool:select}}) selects, moves and trims clips.
- **Trim** ({{key:tool:trim}}) rolls the edit between two clips, slips the content inside a clip, or slides a clip with Option (Alt).
- **Position** ({{key:tool:position}}) moves clips freely and leaves gaps behind.
- **Range** ({{key:tool:range}}) selects a part of the timeline.
- **Blade** ({{key:tool:blade}}) cuts where you click.
- **Zoom** ({{key:tool:zoom}}) zooms in where you click; Option (Alt) click zooms out.
- **Hand** ({{key:tool:hand}}) drags the timeline around.

## Select: ordinary editing

Press A, click a clip, and drag it to reorder it or change its lane. Drag an edge to trim. **Example:** move the second demonstration shot before the third, then shorten its ending. The magnetic storyline closes up around the edit.

## Trim: roll, slip and slide

Press T. Drag the shared edge between two adjacent clips on the same track to **roll** it: one clip grows while the other shrinks, keeping their combined duration and outer edges. This works on every video and audio track, including voice-over and the captions track. The clips must touch; an edge next to a gap trims only that clip. **Example:** move a cut later because the first shot ends too soon, or move the boundary between two captions without changing when the pair starts and ends.

Drag inside a clip to **slip** its source content while its timeline position and duration stay fixed. Over the middle of a video or audio clip, the pointer shows two brackets back to back with arrows pointing out. Images, titles and captions have no source to slip. **Example:** show a later part of a screen recording without changing the surrounding narration. Hold Option/Alt while dragging for a **slide**, which moves the clip and adjusts its neighbours. Available source material limits these edits.

## Position: preserve the empty time

Press P when a clip needs a fixed timeline position and gaps are intentional. **Example:** move a shot later to leave room for a title card. Unlike the magnetic Select move, this can leave a gap and overwrite content at the destination; inspect the result and use Undo if needed.

## Range: work on a time interval

Press R and drag over the timeline to mark an interval. The marked interval can define an export range or the duration of a new effect/redaction. **Example:** mark just the five seconds containing a private email address, then add a redaction. I and O also set range start and end.

## Blade: split before removing

Press B and click the point where you want two clips instead of one. Then press A, select the unwanted piece, and delete it. **Example:** cut on both sides of a failed sentence and remove only that piece. The keyboard Blade command cuts at the playhead instead of the mouse position.

## Zoom and Hand: navigate a long edit

Press Z and click around a cut to inspect it more closely; Option/Alt-click to zoom out. Press H and drag to pan across the timeline without moving clips. Use Zoom to Fit ({{key:zoomFit}}) to see the whole edit, then return to A for clip selection.
`,
    see: ['trimming', 'cutting', 'range', 'creative-reference'],
  },
  {
    id: 'adding',
    section: 'Editing',
    title: 'Adding Clips to the Timeline',
    summary: 'Append, insert, connect or overwrite.',
    keywords: 'append insert connect overwrite e w q d drag',
    body: `
Select a clip or a range in the browser, then:

- **Append** ({{key:append}}) adds it to the end of the storyline.
- **Insert** ({{key:insert}}) puts it at the playhead and pushes the rest to the right.
- **Connect** ({{key:connect}}) places it above the storyline at the playhead.
- **Overwrite** ({{key:overwrite}}) replaces what is in the storyline from the playhead.

You can also drag clips from the browser to the timeline, or drop files straight from the Finder or Explorer.
`,
    see: ['browser', 'editing', 'slideshow'],
  },
  {
    id: 'slideshow', section: 'Editing', title: 'Photo Slideshows and Ken Burns',
    summary: 'Create an editable slideshow from selected images, with transitions, motion and blurred backgrounds.',
    keywords: 'slideshow photo photos images still ken burns pan zoom fill height width stretch blur background bildeserie lysbilder',
    body: `Select still images in the Media browser with Shift or Cmd/Ctrl-click. Right-click one of the selected images and choose **Add as Slideshow…**, or use **Edit → Add Selected Photos as Slideshow…**.

Set **Photo duration** and choose browser order, file-name order or a shuffled order. The slideshow appends after existing timeline content. Photo duration is the spacing between cuts; transitions are centered on those cuts, so they do not shorten the total slideshow.

## Transitions

Choose **None** for straight cuts, **Cross Dissolve only**, or **Random from selected types**. With Random, check the types you want. Choices are made once when the slideshow is created and saved with the clips; they do not change during playback. Transition length is limited to less than half a photo so neighboring transitions do not overlap. You can edit each transition later on the timeline.

## Framing and motion

- **Fit entire image** keeps the complete photo visible.
- **Fill frame** crops enough to cover the sequence.
- **Fill height** and **Fill width** preserve proportions and match that dimension; the other dimension can be cropped or leave empty space.
- **Stretch** fills both dimensions and changes proportions.

Choose **None**, **Ken Burns · pan & zoom**, or **Slow pan** for movement. Motion amount controls the zoom. Directions vary across images, and movement eases at the endpoints. An image’s motion remains continuous when the clip is split.

For a single image, apply **Ken Burns** from Effects → Photo motion, or enable it in **Video → Image framing & motion**. Choose zoom in/out or a pan direction and adjust Zoom / travel. Image fit, cropping and ordinary Transform controls remain editable.

## Dark blurred photo background

Enable **Dark, blurred copy of each photo** to create a separate image clip underneath the foreground. Each copy fills the frame, is enlarged slightly to hide blur edges, darkened and blurred. The foreground stays clear. Adjust Background blur and Darkening in the dialog, or edit the background clip’s effects and color afterward.

The image and its background share timing and transition as a single picture, including portrait-to-landscape changes. Clicking either clip lets you edit its appearance independently; timing edits, splits, copies and deletion keep the pair together.

Preview the first three photos, pause or scrub to inspect motion and transitions, then choose **Add Photos**. **Remember these settings** saves defaults for next time. Cancel leaves the timeline unchanged. Creation is one Undo step. Preview and export use the same renderer.
`, see: ['adding', 'transitions', 'keyframes', 'effects'],
  },
  {
    id: 'cutting',
    section: 'Editing',
    title: 'Cutting Clips',
    summary: 'Blade at the playhead or with the Blade tool.',
    keywords: 'blade cut split razor',
    body: `
Blade ({{key:blade}}) cuts the selected clips, or the storyline clip, at the playhead. Blade All ({{key:bladeAll}}) cuts every clip under the playhead. With the Blade tool ({{key:tool:blade}}) you cut where you click, and a line shows where the cut will be.

When you cut through every clip in a group, the right hand pieces become a new group.

Detect Edits ({{key:detectEdits}}, or right click a video clip) finds every place where the camera angle changes, for example in a video downloaded from the web, and cuts the clip there. Undo to go back.
`,
    see: ['trimming', 'grouping'],
  },
  {
    id: 'trimming',
    section: 'Editing',
    title: 'Trimming',
    summary: 'Drag edges, roll, slip and slide.',
    keywords: 'trim roll slip slide edge playhead override connections tab',
    body: `
Drag the start or end of a clip to trim it. In the storyline, the following clips move along.

- Trim Start ({{key:trimStart}}) and Trim End ({{key:trimEnd}}) trim the selected clip to the playhead.
- With the Trim tool, drag a shared edge to roll it on any video or audio track, including voice-over and captions. The outer edges stay fixed. Drag inside a media clip to slip it, and hold Option (Alt) to slide it on the main storyline.
- Hold Tab while trimming, rolling or sliding in the storyline to keep connected clips in place (Override Connections).
- With expanded audio you can drag the audio edges past the video, for J and L cuts.
`,
    see: ['tools', 'audio'],
  },
  {
    id: 'enable',
    section: 'Editing',
    title: 'Switching Clips Off',
    summary: 'V switches a clip off and on. It stays on the timeline, greyed out.',
    keywords: 'disable enable v toggle grey component mute',
    body: `
Enable or Disable ({{key:toggleEnabled}}) switches the selected clips off and on. A clip that is off stays on the timeline, but greyed out, and is not seen or heard.

Disable All Other Clips ({{key:disableOthers}}) does the opposite: every clip except the selected ones is switched off, and the selected ones are switched on. Press it again to switch the others back on.

It works the same for audio components: expand the audio ({{key:expandAudio}}), click one of the audio tracks in the clip, and press {{key:toggleEnabled}} to switch only that track off or on.
`,
    see: ['audio', 'sync'],
  },
  {
    id: 'colors',
    section: 'Editing',
    title: 'Color Coding Clips',
    summary: 'Give clips a color to keep track of them, and see which clips are being analyzed.',
    keywords: 'color label tag code mark clips busy analyzing working turquoise',
    body: `
Select one or more clips, video or audio, right click and choose a color under **Color**: Red, Orange, Yellow, Green, Blue, Purple, Pink, Brown or Gray. No Color removes it. The clip and its name bar take the color, so you can see at a glance which clips belong together, for example interviews in one color and B-roll in another. Audio clips get the color too, and so does the audio part of a video clip when it is expanded.

![Clips with color codes.](clip-colors.jpg)

Each color also has a shortcut, {{key:color:red}} to {{key:color:gray}} in the order above, and {{key:color:none}} removes the color. They are in the Clip menu under Color too.

## Clips that are being analyzed

While Reccut works on a clip in the background, for example analyzing motion for stabilization, creating optimized media or a reversed copy, the clip gets moving **turquoise stripes** and a progress bar along the bottom. Hold the pointer over it to see what is happening. Turquoise is never used as a color code, so a working clip always stands out. The stripes disappear when the work is done.

![A clip being analyzed for stabilization.](clip-busy.jpg)
`,
    see: ['stabilize', 'optimize'],
  },
  {
    id: 'grouping',
    section: 'Editing',
    title: 'Grouping Clips',
    summary: 'Keep any clips together: video, audio, titles, captions and redactions.',
    keywords: 'group ungroup link attach follow title caption',
    body: `
Select clips and choose Group Clips ({{key:group}}). Any kind of clip can be grouped: video, audio, images, titles, lower thirds, captions and redactions. Grouped clips have a link badge. If one of the clips is already in a group, the groups are joined into one.

- Moving the video moves the rest of the group too, for example the audio, a lower third and a caption, even if a clip starts before the video.
- A click selects the whole group; Option (Alt) click or double click selects one clip, as if you were inside the group.
- Deleting the video in the storyline deletes the grouped audio.
- Copy and paste makes a new group.

Ungroup ({{key:ungroup}}) separates them again.
`,
    see: ['sync', 'cutting'],
  },
  {
    id: 'multicam',
    section: 'Editing',
    title: 'Multicam Clips',
    summary: 'Create and synchronize camera angles, choose the program live or one section at a time, adjust sound, recover drafts and continue editing on the timeline.',
    keywords: 'multicam multi camera angle angles cameras switch live cut podcast interview sync auto sync angle viewer fallback external audio recorder channel left right level keyframe reorder tracks empty program black preview paused manual I O range autosave draft resume recover missing camera no sound',
    body: `
A multicam clip holds the clips from several cameras that recorded the same thing at the same time, for example an interview filmed from the front and from the side. Reccut lines them up by their sound. You watch all the cameras at once and press a number to choose which one is shown. Reccut cuts the clips for you, so only one camera shows at a time, and the sound comes from the best microphone the whole way.

![The multicam window. Files on the left, all cameras in Angles, the result in Program, Properties on the right and the multicam timeline at the bottom.](multicam-window.jpg)

## Quick start

1. Import the video from each camera into the project. Add a separate audio recording too, if you have one.
2. Select the files in the media browser and choose **File › New Multicam Clip…**. Give the clip a name at the top left.
3. If the files recorded the same event with shared sound, press **Auto Sync**. Check the result and line up any remaining files by hand.
4. Put the playhead where the edit should start and choose a camera in **Angles**, or press its number. Program begins at that position.
5. Press **Space** and use **1–9** to switch cameras as you watch. Press Space again when you reach the end you want.
6. Choose the sound source and make any level adjustments. Review the Program track, then press **Add to Timeline** at the top right.

The city footage in these pictures demonstrates camera choices and the editing controls. These are different city shots rather than cameras recording one event, and their audio tracks contain silence. The separate audio example is extracted from camera 4. Use recordings with shared, audible sound when following the audio synchronization steps with your own footage.

## Make a multicam clip

There are two ways to start:

- **From clips on the timeline.** Put the clips from each camera on top of each other, select them and right click one of them. Choose **Create Multicam Clip…**. Their positions are kept. Program starts empty so you can choose the cameras yourself.
- **From files.** Choose File › **New Multicam Clip…**, or right click an empty part of the timeline. Files you selected in the browser are added straight away. You add more in the window.

Starting from timeline clips keeps the originals in place while the multicam window is open. **Add to Timeline** replaces those selected clips when you apply the result.

Angles accept video files and separate audio files. Still images and Reccut screen-and-camera recordings cannot be used as angles. An already-added file has a check mark in Files. Use **Ctrl click** on Windows or **Cmd click** on Mac to select several files, and **Shift click** to select a range, then use **Add Files**. Double clicking adds one file immediately.

![Three cameras stacked on the timeline, selected and ready to become a multicam clip.](multicam-stacked.jpg)

## The multicam window

The window has five parts:

1. **Files** on the left. All video and audio in the project. Double click a file, or drag it to Angles or the timeline, to add it. Switch between list, icon and filmstrip view at the top. The + button imports new files into the project.
2. **Angles**. All cameras at once, in small views numbered **1, 2, 3** in the order they were added. The views always form an even grid, so three cameras get four views and the empty one is black with the Reccut R. No video is stretched.
3. **Program**. What goes on the timeline. A **green frame** marks the active camera in Angles. The camera numbers keep their own colors.
4. **Properties** on the right. Which camera to use when a camera has no picture, and the sound settings.
5. **The multicam timeline** at the bottom, with the sound, the program and one track for each camera.

The blue **Add to Timeline** button at the top right puts the result on the timeline.

The camera tracks contain the available source footage. **Program** contains the choices you have made. A new multicam clip starts with a blank Program even though its camera tracks already show video. Playing or skimming before the first camera choice keeps Program empty.

![A new multicam clip has four cameras and a separate audio source, while Program waits for the first camera choice.](multicam-empty.jpg)

### Make room for the pictures

The two buttons at the top right of the window hide and show **Files** and **Properties**, the same buttons as in Edit. With both hidden, Angles and Program get the whole width. Drag the dividers between the parts to change their size, and the divider above the timeline to change its height. The window remembers the layout.

![Files and Properties hidden, so the cameras and the program get more room.](multicam-panels-hidden.jpg)

## Synchronize the cameras

Press **Auto Sync** at the top. Reccut compares the sound in every file and lines them up, so the same moment is at the same place on the timeline. Everything with sound can be synchronized, also a separate audio recorder.

If a file cannot be synchronized, a message at the top says which one and why. For example, the file has no sound, the sound is still being analyzed, or no matching sound was found because it was recorded at another time. Files that match are synchronized even when others fail. A silent audio track also has no useful sound to compare. Wait for background analysis to finish before trying again.

![Auto Sync reports which city files have no audio or no matching sound. These sample shots need to be positioned by hand.](multicam-sync.jpg)

To line up one file by hand, drag its clip sideways in its track. Snapping (N) helps you hit the start or end of the other clips. To synchronize only one file, for example one you just added, right click its clip and choose **Synchronize to Audio**. The other files stay where they are.

After synchronization, check a shared event such as a clap, a word or an object touching a surface. Review the beginning and end of a long recording. Synchronization adjusts where files start, so visible timing differences later in a recording still need to be reviewed.

## Switch cameras

New multicam clips start with an empty Program. Choose a camera to begin, then switch cameras manually or during playback. Only the sections you have reviewed and chosen are added to the result; unreviewed gaps and the remaining tail stay empty. Opening an existing multicam clip keeps its previous choices and lets you continue beyond its old endpoint.

- Press **1** to **9** to cut to that camera at the playhead. This works while the video plays, so you can switch cameras live, like a director.
- When paused, the choice applies from the playhead to the next existing cut or the end of the chosen section. A first choice in an empty section starts with one frame. You can try different cameras at the same position without changing the choices before or after that section.
- Click a camera in Angles to do the same.
- Hold **Shift** with the number, or Shift click, to change the camera of the piece you are in without making a new cut.
- Each cut shows in the **Program** track with the number and color of the camera.

The number keys address the first nine video angles, including the numeric keypad. Click an angle to choose a camera beyond number 9. Separate audio sources use **A1, A2** and do not take a video shortcut.

Camera choices always use the **playhead**. Skimming previews the frame under the pointer. Move the playhead to that position before choosing a camera there.

![Angles and Program. The active camera is marked in Angles.](multicam-angles.jpg)

### Choose sections while paused

1. Put the playhead at the first frame you want and press **1**, or click camera 1. The first choice in an empty part of Program covers one frame.
2. Move forward to the next change and choose camera 2. Camera 1 fills the interval between the previous choice and this change.
3. Keep moving forward and choosing cameras. At the last frame you want to include, choose the current camera again to extend the reviewed section through that frame.
4. To correct an existing section, move the playhead inside it and choose another camera. That changes the picture from the playhead to its next cut or existing end. Earlier and later sections keep their choices.
5. To replace the whole current section, hold **Shift** while choosing the camera. The existing section boundaries are kept.

Moving the playhead through an empty part alone does not add video. A later choice can leave an unreviewed gap between separate sections. Review the Program track before applying the edit.

### Switch during playback

Choose the first camera and press **Space**. The chosen camera extends as playback passes through new footage. Press another number at each change. Pause to inspect or correct a section, then resume to continue. Playback can also extend a choice while reviewing backward with **J**. Existing later cuts still bound the sections being extended.

Older saved multicam clips can already have camera choices across their full length. Opening one keeps those saved choices. New multicam clips use the empty-Program workflow described here.

### When a camera has no picture

Cameras often start and stop at different times. If the camera you cut to has no picture at that moment, Reccut shows another camera instead, so the video never goes black. Those pieces are striped in the Program track. Under **Properties**, choose which camera to use instead in **When a camera has no picture**:

- **Use the first camera with a picture** (the default).
- **Use camera 2**, or any other camera, as the fallback. If that camera has no picture either, the first camera with a picture is used.
- **Leave a gap**, for an empty space instead.

You can also right click a camera's clip and choose **Use as Fallback Camera**.

### Change the angle by hand

Right click anywhere in the multicam timeline and choose **Active Video Angle** to show another camera in the piece you clicked, without making a new cut. **Active Audio Angle** chooses where the sound comes from: one of the cameras, a separate audio file or **Follow the Picture**. The current choice has a check mark.

The same menus are on the multicam clip in the Edit timeline. Right click a clip from the multicam clip and choose **Active Video Angle** or **Active Audio Angle**. The clip changes camera, or the sound changes, without opening the multicam window. The clip keeps its trim, effects, keyframes and transitions; only the camera changes. If the camera has no picture for the whole clip, Reccut says so and leaves the clip as it is.

## The multicam timeline

![The multicam timeline contains a short chosen Program above the longer camera sources. The remaining Program tail is empty. Sound is at the top and separate audio is below the camera tracks.](multicam-timeline.jpg)

From the top:

- **Sound**: the sound that is used, with its level.
- **Program**: the cuts, which go on the timeline.
- **One track per camera**, named **1, 2, 3** with the keyboard shortcut next to the name. The headphones use the sound from that file, and the sliders button opens its settings.
- **New camera**: an empty track. Drag a video here from Files to add another camera.
- **Separate sound**: audio recorded separately, named **A1, A2**.

Sound, Program and the ruler stay at the top when you scroll down through many cameras.

### Track height

Program is a little taller than the other tracks. To make any track taller or lower, drag the bottom edge of its header on the left. Hold **Shift** while you drag a camera or sound track to change all of them at once. Double click the edge to go back to the standard height.

The timeline works like the one in Edit:

- Zoom with **Cmd +** and **Cmd -** (Ctrl on Windows), pinch, or the slider. **Shift Z** or **Fit** shows everything.
- Scroll sideways with the trackpad, Shift and the mouse wheel, or the Hand tool (H).
- **Skimming** (S) shows the frame under the pointer in Angles and Program. **Snapping** (N) makes cuts and clips snap to each other and to the playhead.
- **Select** (A) and **Trim** (T): drag a cut sideways to fine tune it. **Blade** (B): click the Program track to add a cut.
- **Backspace** or **Delete** removes the selected cut, or the one under the playhead. If the previous section touches it, the previous camera continues through that section. Removing the first or an isolated choice can leave Program empty there.
- **Up** and **Down Arrow** jump between cuts. **Left** and **Right Arrow** step one frame.
- **I** and **O** set which part goes on the timeline. The rest is darker. **Alt X** clears it.
- **Space** plays and pauses, and **J**, **K** and **L** play backward, pause and forward.
- The window has its own **Undo** ({{key:undo}}) and **Redo** ({{key:redo}}).

Dragging a cut changes the boundary between adjacent choices. It stops at the neighboring cuts and at the existing end of the reviewed section. Zoom in for frame-level adjustments. Removing a cut or a camera in this window changes the multicam definition. Source files remain available in the project browser.

### Choose an output range

Put the playhead at the desired start and press **I**, then move to the desired end and press **O**. The region outside the range is shaded. **Alt X** on Windows or **Option X** on Mac clears the range.

I/O marks limit which part of the chosen Program is sent to the timeline. They do not choose cameras in empty areas. Without explicit I/O marks, the output starts at the first chosen section and ends at the last chosen section. Empty space before and after those sections is excluded. Gaps between chosen sections keep their timing in the output. A fixed audio source can continue through these internal video gaps.

![I and O limit the output to the marked interval. The surrounding source footage is shaded, and the Program retains its individual camera choices.](multicam-range.jpg)

### Change the order of the tracks

Drag a track by its header on the left, up or down. The numbers and the keyboard shortcuts follow the new order, so the camera you drag to the top becomes camera 1. Separate sound tracks can be reordered among themselves in the same way.

![A camera track is being dragged by its header. The blue line shows its new position. Camera numbers and shortcuts follow the resulting order.](multicam-reorder.jpg)

### Add a camera afterwards

You can add cameras at any time, also to a multicam clip that is already on the timeline. Open it with **Edit Multicam Clip**, then drag a video from Files to the **New camera** track, or to the place in time where it belongs. Then right click it and choose **Synchronize to Audio**.

![A fifth camera has been added to the existing edit. Its new track and numbered view appear while the previous Program choices are kept.](multicam-new-camera.jpg)

You can also double click a file in Files to add it. Right click a camera track and choose **Remove from Multicam Clip**, or use the X in its header, to remove an angle. Review Program afterwards because choices that used the removed angle need another available camera. Undo restores the previous setup.

### Remove source media from the project

In the main media browser, select a file and press **Backspace** or **Delete** to open its removal dialog. The dialog lists affected multicam clips and any timeline use. Removing a source also removes multicam clips that depend on it, across the project's sequences.

**Remove from Project** keeps the files on disk and supports Undo. The red **Delete from Disk** button also moves the source files to the Windows Recycle Bin or Mac Trash. Undo restores project entries, so restore trashed files too before continuing to use them. **Don’t show this again** applies to project-removal warnings. Disk deletion still uses the dialog.

![The removal dialog identifies the affected multicam clip and offers Remove from Project or the red Delete from Disk button.](multicam-media-removal.jpg)

## Sound

### Sound recorded separately

Sound from an external recorder or a lavalier microphone is usually better than the sound in the cameras. Add the audio file like a camera: double click it in Files, or drag it to the **Separate sound** part of the timeline. It is named **A1** and is used for the sound straight away. Press **Auto Sync**, or right click it and choose **Synchronize to Audio**, to line it up.

### Choose where the sound comes from

Choose the sound at the top of the window, in **Properties**, with the headphones in a track, or by right clicking a clip and choosing **Use Sound from This File**:

- One of the cameras.
- One of the separate audio files.
- **Sound follows the picture**: the sound switches together with the camera.

### The Sound track

The sound that is used lies at the top of the timeline, so it is easy to see and adjust:

- Drag the **yellow line** up or down to change the level. The level shows on the left.
- **Alt (Option) click** the line to add a keyframe. Drag a keyframe up or down to change the level there, or sideways to move it.
- Drag the line between two keyframes to move both.
- Right click a keyframe to delete it, or right click the track to remove all keyframes.

![The yellow line and its keyframes reduce A1 from −3 dB to −12 dB between five and seven seconds. The city sample has a silent audio track, so it shows the level controls without an audible waveform.](multicam-sound-track.jpg)

### Adjust the sound

Under **Properties**, choose the file in **Adjust** and set:

- **Level**: the volume. With keyframes, Level moves the whole line up or down.
- **Channels**: **Both channels**, **Left channel only**, **Right channel only**, **Swap left and right** or **Mix to mono**. Use one side when a microphone was only recorded on the left or right channel, which is common with external recorders and cameras with two microphone inputs.
- **Gain**: turns the sound up or down before the other settings.
- **EQ**: a starting point such as **Voice Boost** or **Podcast**, and **Bass**, **Mid** and **Treble** to adjust it.
- **Remove rumble**: removes low noise from wind, traffic and handling.
- **Reduce noise**: removes steady hiss and fan noise.
- **AI Clean Voice**: removes background noise such as fans, traffic, hum and room sound from speech, with a **Strength** slider. The first time, Reccut cleans the sound in the background; you hear the original until it is done. It is the same AI Clean Voice as in the Audio tab in Edit, it runs on this computer and nothing is sent anywhere.
- **Reset Sound** sets everything back.

![Sound controls in Properties include gain, EQ, rumble and noise reduction, and the local AI Clean Voice switch. Scroll Properties to reach the lower controls.](multicam-panels.jpg)

Nothing is changed automatically. You hear the settings while you play in the multicam window, and they follow the sound to the timeline as the clip level, keyframes, AI Clean Voice and ordinary audio effects. You can fine tune them later in the Audio tab in Edit.

## Add it to the timeline

Press the blue **Add to Timeline** button at the top right, or **Cmd Return** (Ctrl Enter on Windows). The result is a group of clips with an **MC** badge: one video clip for each cut, and the sound below.

- Made from clips on the timeline, the multicam clip replaces them in the same place.
- Made from files, it is added at the end of the storyline.

The first selected source frame becomes the start of the new timeline result. The output ends at the last selected frame within the I/O range, even when the available camera files are much longer. Sound is cropped to that output span. With **Sound follows the picture**, the selected camera supplies the sound for its section.

Program needs at least one camera choice before it can be added. If the window says to choose a camera, return to the intended start frame and select an angle.

![The multicam clip on the timeline: one clip per cut, and the sound from the separate recorder below.](multicam-result.jpg)

## Change it later

- **Double click** the multicam clip to edit the clips inside like any other clips, for example to add effects, color or titles. Press Esc when you are done.
- **Cmd double click** (Ctrl double click on Windows), right click and choose **Edit Multicam Clip**, or press **Edit Multicam Clip** in the inspector, to open the multicam window again. Switch cameras, add cameras or change the sound, then press **Update Timeline**.

Work you did on the timeline is kept. When the window opens, it reads the clips as they are: cuts you moved or trimmed, clips you split with the blade, a trimmed start or end, and the level and keyframes of the sound. When you update, every piece gets back its effects, keyframes, color, transitions and on or off state, and a trimmed audio clip keeps its length.

To continue after the old end, move the playhead to the next position you want, choose a camera and keep reviewing. New picture and automatically generated sound can extend past the old output endpoint. An I/O range you set yourself still limits the output until you change or clear it. Audio trims made deliberately on the Edit timeline are kept.

There is one exception. If you deleted a piece in the middle of the multicam clip, or changed the speed of one of its clips, that cannot be described as cuts. The window then tells you, and asks before **Update Timeline** puts the removed part back. Switching a camera with **Active Video Angle** on the timeline always keeps everything.

## Save and recover an unfinished edit

Changes are saved automatically as a local draft while you work. The header changes from **Saving draft…** to **Draft saved locally**. Saving a draft also happens when you close with **Esc** or the X. The Edit timeline receives the result when you use **Add to Timeline** or **Update Timeline**.

1. Open the same project and sequence.
2. Choose **File › Resume Multicam Draft…**, or use the recovery notification. If several drafts are available, select the one you want.
3. Continue from the restored camera choices and playhead position.
4. Apply the result to the timeline when it is ready. This clears the completed draft.

Drafts belong to each project and sequence and stay in this computer's Reccut profile. They are not included in the project file or transferred with it. For a project you plan to move or share, apply the multicam result and save the project first. An unexpected shutdown can lose changes since the most recent draft save.

![The resumed draft restores Program and the playhead. The banner identifies the recovery, and the header reports that the draft is saved locally.](multicam-draft.jpg)

Use the trash button beside **Add to Timeline** or **Update Timeline** to discard the current draft. Reccut asks before removing those unfinished changes.

If the timeline changed after a draft was started, Reccut warns before applying it replaces the current multicam clips.

If the header says **Draft could not be saved**, keep the window open and check available storage. Applying a finished result to the timeline and saving the project also preserves that edit.

## Keyboard reference

These keys apply while the multicam window is active and you are not typing in a field. On Mac, use **Cmd** for the Ctrl combinations below and **Option** for Alt.

- **1–9** or the numeric keypad choose a camera at the playhead. **Shift 1–9** switches the current section without adding a cut.
- **Space** plays or pauses. **J** plays backward, **K** pauses and **L** plays forward. Repeated J or L increases the speed up to 8×.
- **Left/Right Arrow** steps one frame. **Shift Left/Right Arrow** moves one second. **Up/Down Arrow** jumps between cuts. **Home/End** goes to the current range boundaries.
- **I/O** marks the output range. **Alt X** clears it.
- **A** selects, **T** trims, **B** selects the Blade tool and **H** selects the Hand tool.
- **S** toggles skimming. **N** toggles snapping.
- **Ctrl +/−** zooms. **Shift Z** fits the whole source duration.
- **Backspace/Delete** removes a selected cut or the cut under the playhead.
- **Ctrl Z** undoes within multicam. **Ctrl Shift Z** or **Ctrl Y** redoes.
- **Ctrl Enter** adds or updates the timeline. **Esc** closes and saves the draft.

## Troubleshooting

### Program is black or Add to Timeline asks for a camera

A new Program is empty until you choose an angle. A gap after the last reviewed section is also empty. Place the playhead on a chosen section to review it, or choose a camera where the new section should start. If the selected source itself has ended, check the fallback setting in Properties.

### The camera choice happens somewhere other than the preview

With skimming on, the pointer can preview another time while the playhead stays in place. Camera shortcuts use the playhead. Click the ruler to move it, or toggle skimming off with S, then choose the camera.

### Auto Sync cannot find a match

Read the reason for each file at the top. Finish media analysis first. Confirm that both files contain audible recordings of the same event. Silent tracks, unrelated clips and files without sound need manual alignment. After adding a new angle, **Synchronize to Audio** adjusts that file alone.

### There is no sound, or it comes from the wrong camera

Choose **Sound comes from** at the top or in Properties. Check that the source actually contains audible audio and overlaps the output interval. In **Sound follows the picture**, choosing a silent camera also chooses its silence. Use one continuous microphone source when the sound should stay consistent. Check Level, Gain and Channels, and try Reset Sound if needed.

### A different camera appears after a source ends

Check **When a camera has no picture** in Properties. The default uses another camera with available picture and marks that Program section with stripes. Choose a specific fallback camera, choose a camera that covers the interval, or use Leave a gap.

### New choices are missing after Update Timeline

Check the I/O marks. Clear a deliberate range with **Alt X** or **Option X**, or set a later Out point. Confirm that the new section appears in Program and that you used Update Timeline after making the choices.

### A draft seems to be missing

Return to the project and sequence where it was started, using the same Reccut profile on the same computer. Open **File › Resume Multicam Draft…**. Applying or explicitly discarding a draft removes it from this list. Once applied, reopen it through Edit Multicam Clip on the timeline.

## Tips

- Start every camera before the action begins and clap once in front of all of them. A clear sound makes Auto Sync more reliable.
- Keep the camera sound on even when you use an external recorder. Auto Sync needs it to find the right place.
- Reccut recordings already switch between screen and camera, so they cannot be used as cameras in a multicam clip.
`,
    see: ['grouping', 'sync', 'audio', 'cutting', 'browser'],
  },
  {
    id: 'range',
    section: 'Editing',
    title: 'Ranges',
    summary: 'Mark a part of the timeline with I and O.',
    keywords: 'range in out mark selection',
    body: `
Set the start of a range with {{key:setIn}} and the end with {{key:setOut}}, or drag with the Range tool ({{key:tool:range}}). {{key:rangeClip}} marks the clip under the playhead. The range shows what will be exported; playback still runs before and past it. With Loop playback turned on, playback started inside the range loops over the range. Clear it with {{key:clearRange}}, or press {{key:setIn}} and {{key:setOut}} at the same spot.

When you work in the browser, the same keys mark a range in the clip under the pointer instead. See The Browser.
`,
    see: ['export'],
  },
  {
    id: 'markers',
    section: 'Editing',
    title: 'Markers',
    summary: 'Mark moments to come back to.',
    keywords: 'marker mark note',
    body: `
Add a marker at the playhead with {{key:addMarker}}. Markers are shown above the timeline; click one to jump to it, or right click to delete it. Delete Marker ({{key:deleteMarker}}) removes the marker closest to the playhead. The playhead and clips snap to markers.
`,
    see: ['playback'],
  },
  {
    id: 'playback',
    section: 'Editing',
    title: 'Playback and Navigation',
    summary: 'Space, J K L, arrows, preview zoom and full screen.',
    keywords: 'play pause reverse jkl frame step full screen home end preview zoom pinch pan trackpad fit',
    body: `
![The viewer with the transport controls.](viewer.jpg)

- {{key:play}} plays and pauses. {{key:playReverse}} plays backwards.
- {{key:shuttleBack}} {{key:stop}} {{key:shuttleForward}}: play backward, stop, play forward. Press J or L again to go faster.
- {{key:prevFrame}} and {{key:nextFrame}} step one frame, with Shift ten frames.
- {{key:prevEdit}} and {{key:nextEdit}} jump to the previous and next edit.
- {{key:goStart}} and {{key:goEnd}} go to the start and end.
- {{key:viewerFullscreen}} plays full screen.

Reversed clips and backwards playback use a reversed copy made in the background, so they play smoothly with sound.

### Preview on another screen
When an extended display is connected, Edit offers to put a large, clean preview on it. Choose **Use This Screen**, or **Not Now** to keep your current layout. With several displays, select the one you want. The **Preview screen** menu above the preview is always available for changing screens or choosing **Preview: Editor**.

With preview on another screen, the media browser and Properties use the space in the editor, and the timeline and playback controls stay here. **Show Preview Here** also shows the picture in the editor for dragging, drawing masks and adjusting handles. Two-up trimming shows its comparison in the editor automatically. Sound continues through your selected audio output.

On the preview screen, Space plays or pauses, Left and Right step frames, and Esc or **Return Preview to Editor** brings the picture back. Disconnecting that display or leaving Edit returns preview to the editor automatically. To stop automatic offers, select **Don’t ask automatically**; enable them again in **Settings → General → External Preview**. Mirrored screens need to be changed to an extended desktop in your system display settings first.

### Zoom and pan in the viewer
Pinch on your trackpad over the picture to zoom smoothly around the pointer, up to 16×. You can also hold Ctrl or Command while scrolling. When zoomed in, scroll with two fingers to move around the picture horizontally and vertically. The button beside the preview resolution shows the zoom percentage; click it to return to **Fit**. This changes only your view, leaving clip transforms and exports unchanged.

### Pre-render for smoother playback
Select one or more timeline clips and press {{key:preRender}}, or choose **Playback → Pre-render Selected Clips**. Control R works on every platform; Command R also works on Mac. To pre-render everything, click the timeline, choose {{key:selectAll}} and then {{key:preRender}}.

Reccut renders the selected areas locally, including overlapping layers, effects, captions and transitions, into temporary preview videos at up to 1080p and the sequence frame rate. Follow progress or cancel in **Background tasks**. Green bars under the timeline ruler show areas ready for playback. Audio continues from the timeline. Editing the sequence clears its rendered previews; render again when ready. Final exports use the project and source media at the export settings you choose.
`,
    see: ['skimming', 'speed'],
  },
  {
    id: 'skimming',
    section: 'Editing',
    title: 'Skimming',
    summary: 'Preview by moving the pointer, with sound.',
    keywords: 'skim skimming audio scrub preview',
    body: `
With skimming on ({{key:skimming}}), the viewer shows the frame under the pointer when you move over the timeline or a clip in the browser. Audio skimming ({{key:audioSkimming}}) plays short pieces of sound while you skim.

Playback starts at the frame under the pointer in the timeline. In Settings → Playback, turn off **Start playback at the mouse position** to always start at the playhead instead.
`,
    see: ['browser', 'playback'],
  },
  {
    id: 'speed',
    section: 'Editing',
    title: 'Speed, Reverse and Freeze',
    summary: 'Slow motion, fast forward, speed ramps, reverse and freeze frames.',
    keywords: 'speed retime slow fast ramp reverse backwards freeze hold',
    body: `
Show Speed Controls ({{key:retime}}) opens the Speed tab for the selected clip.

![The Speed tab.](speed.jpg)

- Choose a preset speed or type your own. Slow 50% is {{key:speedSlow}}, Fast 2x is {{key:speedFast}} and Normal is {{key:speedNormal}}.
- **Reverse** ({{key:reverse}}) plays the clip backwards, with sound.
- **Speed ramps** change the speed smoothly across the clip. The presets have shortcuts from {{key:ramp:to0}} upwards, and Remove Ramp is {{key:ramp:none}}.
- **Freeze Frame** ({{key:freeze}}) holds the frame at the playhead.
- Preserve pitch keeps voices sounding natural when the speed changes.
`,
    see: ['playback'],
  },
  {
    id: 'stabilize',
    section: 'Editing',
    title: 'Stabilization',
    summary: 'Smooth out shaky handheld video, like in Final Cut Pro.',
    keywords: 'stabilize stabilization shaky handheld smooth tripod steady camera shake',
    body: `
Select a video clip and choose Stabilize Clip ({{key:stabilize}}), or turn on Stabilize in the Video tab. Reccut analyzes the camera motion in the background (progress is shown at the top), and the clip is stabilized as soon as the analysis is done. The analysis is saved, so it only runs once per file. To have it ready before you edit, turn on Analyze video for stabilization in Settings > Import.

![Stabilization in the Video tab.](stabilize.jpg)

- **Automatic** chooses for you: if the camera hardly moves it is locked like on a tripod, otherwise the movement is smoothed.
- **Smooth** keeps the camera movement, but takes out the shake. **Smooth X**, **Smooth Y** and **Smooth rotation** set how much each direction is smoothed. At 0 a direction is left as it is.
- **Tripod** removes all camera movement in the clip.
- **Zoom**: the picture is zoomed in just enough to hide the edges that moving it would show. Automatic shows how much. Choose Manual to set the zoom yourself; with less zoom, edges can show when the correction is large.

The same correction is used in the viewer and in exports. How it works: Reccut follows hundreds of points from frame to frame, finds the camera movement (sideways, up and down, and rotation) while ignoring things that move in the picture, smooths the path and moves each frame from the shaky path to the smooth one.
`,
    see: ['inspector'],
  },
  {
    id: 'tracking',
    section: 'Editing',
    title: 'Tracking: Attach Clips to Moving Objects',
    summary: 'Follow a face, a sign or a product in the video, and pin a redaction, title or image to it.',
    keywords: 'track tracking tracker motion follow attach pin stick object face license plate redact blur pixelate live keyframes parent sporing',
    body: `
Tracking follows something that moves in a video or screen recording, and lets other clips follow it. Use it to keep a redaction on a moving face or license plate, or to pin a title, an arrow or an image to an object. It works in two steps, so you can track first and decide later what should follow.

## 1. Track the object

1. Select the video clip and move the playhead to where the object is clearly visible.
2. In the **Video** tab, under **Tracking**, turn on **Show area**. Drag the dashed box over the object and resize it so it fits tightly.
3. Press **Track Forward**. Reccut follows the object from the playhead to the end of the clip (progress is shown on the button and at the top).

![Show area over a face in the Video tab, and the finished Track 1 under Tracking.](tracking-area.jpg)

The result is saved on the clip as **Track 1**, **Track 2** and so on, with its length. Delete a track with the trash button. If the object disappears for more than half a second, tracking stops there and tells you when.

Choose an area with detail, such as a face, text or a logo. Plain surfaces, motion blur and things that are covered are hard to follow. If tracking stops early, move the playhead to where it stopped and track again from there.

## 2. Attach a clip

1. Put the clip that should follow on a track above the video, for example a redaction, a title or an image, and place it where it should be relative to the object.
2. Select it. Under **Follow Track** choose the track and the mode, and press **Attach**.

![A pixelate redaction following the face live. The redaction and the video are grouped (link badge).](tracking-follow.jpg)

The clip keeps the place it has at the playhead relative to the object, also when it is beside it. It is grouped with the video, so they move together on the timeline. Double click a clip in the group to select only that clip.

- **Live** (default): the clip always follows the track as it is now. Track again, or move, scale or stabilize the video, and the clip follows without attaching it again. Drag the clip in the viewer to change where it sits relative to the object.
- **Keyframes**: writes position, rotation and size keyframes you can adjust one by one. **Tracking keyframes: Remove** deletes only the keyframes tracking wrote; your own keyframes outside the tracked part stay.
- **Rotation** makes the clip turn with the object.
- **Scale (experimental)** makes the clip grow and shrink as the object comes closer or moves away. Real perspective, like a sign seen from the side, is not followed.

**Detach** stops a live link. The clip stays grouped with the video; ungroup it with {{key:ungroup}} if you want.

## Redactions in one step

For a redaction, put it over what it should hide and press **Track Forward** under Follow Track. Reccut tracks what the redaction covers in the video below and attaches the redaction to it.

## With the AI Agent

Ask the agent, for example "Blur the face of the woman in the pink shirt" or "Put a label that follows the car". It finds the object in the frames, adds the redaction or title, tracks the object and attaches the clip. You can adjust the result as usual.

How it works: Reccut finds corners inside the area, follows them from frame to frame and works out how the area moves, turns and changes size, ignoring points that do not move with the rest. Tracking and following work the same in the viewer and in exports.
`,
    see: ['redact', 'grouping', 'keyframes', 'stabilize'],
  },
  {
    id: 'transitions',
    section: 'Editing',
    title: 'Transitions',
    summary: 'Dissolves, wipes, pushes and audio crossfades.',
    keywords: 'transition dissolve crossfade wipe push fade motion blur',
    body: `
Add Cross Dissolve ({{key:addTransition}}) adds a dissolve at the selected edit. More transitions are in the Transitions browser ({{key:browser:transitions}}); hold the pointer over one to preview it, and drag it to an edit.

Clips above the storyline can have a transition at the start and the end, and so can effects like Pixelate and Blur. Drag a transition to the start of an effect to fade, wipe or slide the effect in.

A transition covers only the picture part of the clips, so you can still drag the audio fade handles below it. By default it also crossfades the audio. Turn that off for one transition in the inspector (Crossfade audio), or for new transitions in Preferences > Editing; the audio then cuts at the edit.

Push, Wipe, Circle Reveal and Zoom can have motion blur. Turn on Motion blur in the inspector to soften moving edges. The faster the transition, the stronger the blur. Effects like Pixelate and Blur do not have this option.

Select two audio clips that touch and press {{key:addTransition}} to add an audio crossfade. The default length is set in Preferences.
`,
    see: ['audio', 'preferences'],
  },
  {
    id: 'titles',
    section: 'Editing',
    title: 'Titles',
    summary: 'Titles from templates, with animation, any font, color, position and size.',
    keywords: 'title text font chapter end card',
    body: `
Add Title ({{key:addTitle}}) adds a title at the playhead. The Titles browser ({{key:browser:titles}}) has lower thirds, titles and your own templates, each with a live preview: hold the pointer over one to see the animation, click to add it at the playhead, or drag it to the timeline.

![The Titles browser.](titles.jpg)

Select the title to change it in the inspector: the text in the Text tab, and position, size, rotation and opacity in the Video tab. You can also drag the title in the viewer.

When a title looks the way you want, right click it and choose Save to Brand. It is then in the Brand tab of the browser in every project.
`,
    see: ['lower-thirds', 'templates', 'brand'],
  },
  {
    id: 'lower-thirds',
    section: 'Editing',
    title: 'Lower Thirds',
    summary: 'Type a name and title, set the length, and the animation in and out takes care of itself.',
    keywords: 'lower third supring name super chyron animation in out',
    body: `
Add Lower Third ({{key:addLowerThird}}) puts an animated lower third at the playhead, or pick one of the designs under Lower Thirds in the Titles browser: Bar, Line, Box, Split, News Band, Minimal, Tag and Right Corner.

![A lower third on the timeline, with the Text tab on the right.](lowerthird-full.jpg)

- Type the **name** and the **title** in the Text tab. The box grows with the text.
- The lower third **animates in at the start of the clip and out at the end**. Drag the end of the clip on the timeline to keep it on screen longer; the animations stay the same.
- Change how long the animations take under Animation, if you like. "On screen" shows how long it stands still.
- Change the **colors** and the **font**, or switch to another design with Template. Your text is kept.
- Move it and change its size in the Video tab, or drag it in the viewer.
- In vertical and square projects the lower third stays in its corner.
- Right click it and choose **Save to Brand** to reuse your styled lower third in other projects. It appears under Lower Thirds in the Brand tab.

![The Text tab for a lower third.](lowerthird.jpg)
`,
    see: ['templates', 'titles', 'brand'],
  },
  {
    id: 'templates',
    section: 'Editing',
    title: 'Your Own Templates (After Effects)',
    summary: 'Design lower thirds in After Effects and use them in Reccut.',
    keywords: 'template after effects jsx script reccut-title custom design kit export',
    body: `
Reccut titles are made from templates in an open format, .reccut-title. You can make your own in After Effects with the Template Kit ({{key:templateKit}}), or by hand.

The kit has:

- **Reccut Lower Third Starter.jsx**, which builds a ready made lower third composition in After Effects.
- **Export to Reccut.jsx**, which saves the open composition as a .reccut-title file.
- An example template and **FORMAT.md**, which describes the format.

## In After Effects

- Run the starter script with File > Scripts > Run Script File, and change the design.
- Write **{{name}}** and **{{title}}** where the user's text goes. Other words in braces, such as {{company}}, become extra fields.
- Keep the composition markers **in** and **out**. The animation before "in" plays at the start of the clip, the animation after "out" at the end, and the part between them lasts as long as the clip.
- Use text layers, shape layers with a rectangle and solids. Position, scale, rotation and opacity can be animated.
- Layer comments decide how Reccut uses a layer: **color=accent** makes the color changeable, **w=width(name) + 64** lets a box follow the text.
- Run Export to Reccut.jsx and save the file.

## In Reccut

Import the template ({{key:importTemplate}}), drop the .reccut-title file on Reccut, or click Import Template under Custom in the Titles browser. It is saved in the project, shows a live preview, and works like the built in lower thirds.

[[run:templateKit|Get the Template Kit]] [[run:importTemplate|Import Template]]
`,
    see: ['lower-thirds'],
  },
  {
    id: 'brand',
    section: 'Editing',
    title: 'Brand: Your Saved Titles, Lower Thirds and Effects',
    summary: 'Save titles, lower thirds, effect presets and Design elements you styled, and reuse them in any project.',
    keywords: 'brand kit profile client channel style my titles my lower thirds favorite preset effect preset saved look reuse every project design element thumbnail update export import share backup reccut-brand',
    body: `
Brand keeps the things you have styled yourself, so you can use the same look in every video. What you save is stored in Reccut, not in the project, so it is there in all your projects.

## Save a title, lower third or effects

1. Style a title or lower third the way you want it: text, font, colors, animation and length. Or give a clip the effects, color correction or audio effects you want to reuse.
2. Select the clip and choose [[run:saveToBrand|Save to Brand]]. It is also in the Edit menu, when you right click a clip, and at the top of the Brand tab.
3. Type a name. For a clip with effects, tick what the effect preset keeps: Effects, Color, Compositing, Masks and Audio Effects are ticked to begin with. Transform, Crop, Volume and the fades can be added too. A title can be saved as a title or as an effect preset.
4. Choose **Save**.

Titles go under **Titles**, lower thirds under **Lower Thirds** and effect presets under **Effects** in the Brand tab of the browser ([[run:browser:brand|Show Brand]]). A title made from your own template keeps a copy of the template, so it works in other projects too.

![The Brand tab with saved titles, lower thirds and effect presets for the Northwind Studio profile. The saved Host lower third is in the viewer.](brand.jpg)

## Use them

- **Titles and lower thirds**: click to add at the playhead, or drag to the timeline. Then type the new name and title in the Text tab. The length, animation and styling are as you saved them.
- **Effect presets**: hold the pointer over one to preview it on the selected clips, click to apply it to the selected clips, or drag it onto a clip. The preset replaces those parts of the clip, with their keyframes, like Paste Attributes.
- Type the name in Quick Search ({{key:findCommand}}) and press Enter to use it from anywhere.

## Change a saved item

Right click an item in the Brand tab:

- **Update from Selected Clip** replaces the saved item with the selected clip as it looks now. The name and the place in Brand stay the same, and an effect preset keeps the parts it had. Clips that already use the old version are not changed.
- **Rename…** and **Delete from Brand**. Deleting does not change clips that already use the item.
- **Move to Profile** moves the item to another Brand profile.

## Profiles for each channel or client

At the top of the Brand tab, and of Brand in Design, **Profile** chooses which brand you work with. Each profile has its own titles, lower thirds, effect presets and Design elements, and its own brand colors, color roles, fonts and logo in Design. Switch profile and everything in Brand changes with it.

The **…** button next to Profile has **New Profile…**, **Rename Profile…** and **Delete Profile…**. A new profile starts with Reccut's standard colors and fonts, or as a copy of the current colors, fonts and logo if you turn on **Start from current colors, fonts and logo**. These commands are also in View › Brand.

## Export and import

**Export Brand…** saves the active profile as a .reccut-brand file, with all its items, Design elements, colors, fonts, the logo and copies of the images. Use it to move your brand to another computer, keep a backup or share it with someone you work with.

**Import Brand…** adds a .reccut-brand file as a new profile and switches to it. An existing profile with the same name is kept, and the new one gets a number after its name. Both commands are in the **…** menu and in View › Brand.

## Design

In the Design room, **Brand** in the left rail has **Brand Elements** and **My Styles** next to your logo, colors and fonts.

- Select the layers you want to keep, for example a styled title with its box, a badge or your logo with a shape, and choose **Save Selection to Brand** (the + button by Brand Elements, or Design › Save Selection to Brand). Whole groups are included.
- The layers are saved with their text, fonts, colors, effects and images. Reccut keeps its own copies of the images, so the element still works if the project is moved or deleted.
- Click a Brand Element to add it to the open design, or drag it to a place on the canvas. It is scaled to the canvas, so a 16:9 element also fits a square or tall design. With no design open, a new one is made.
- Right click a Brand Element to **Update from Selection**, rename it, move it to another profile or delete it.
- My Styles shows the layer styles saved with Save Style, so text and shape styles are in the same place.

![Brand in Design, with the profile, Brand Elements and My Styles above the logo, colors and fonts.](brand-design.jpg)

The AI assistant can use Brand too: ask it to add your lower third, apply your color preset or switch to another client's profile, and it finds them by name.
`,
    see: ['titles', 'lower-thirds', 'paste-attributes', 'design'],
  },
  {
    id: 'captions',
    section: 'Editing',
    title: 'Captions',
    summary: 'Subtitles with full styling, import, export and automatic captions.',
    keywords: 'captions subtitles srt vtt transcribe whisper shorts reels tiktok short-form animated word by word karaoke highlight pop default style own style one caption single caption several captions restyle red bigger reset right click',
    body: `
Add Caption ({{key:addCaption}}) adds a caption at the playhead. Double click an empty spot on the caption track to add one that starts there. The Captions tab ({{key:browser:captions}}) generates captions automatically from speech, and imports and exports SRT and WebVTT. Captions can have one to three lines, any font, color, outline and background, and can be placed anywhere. When exporting, burn them in, embed them, or save them as a separate file.

Captions keep their own timing when video clips are moved, trimmed or deleted. You can add text without selecting a video clip. Type directly in the inspector, drag a caption along the caption track to change its time, or drag it in the viewer to change its position. Only explicit grouping makes a caption follow a video clip. While an input field has focus, editor shortcuts are disabled so you can type freely.

## Default style and a caption's own style

Every caption uses the **default style** of the sequence, so one change restyles them all. A caption can also have its **own style** on top of the default. Make one caption bigger or red, and the rest stay as they are.

Only what you change is kept for the caption. Everything else still follows the default. If a caption has its own red colour and you later make the default bigger, that caption becomes bigger too and stays red.

![One caption made bigger and red under Style for this caption. The other captions keep the default style.](captions-own-style.jpg)

### Change one caption

1. Select the caption on the timeline.
2. In the Caption tab of the inspector, open **Style for this caption**.
3. Change font, size, weight, text colour, outline, background, shadow, all caps, word animation or entrance.

**Reset to default style** removes the caption's own changes, so it follows the default again.

### Change several captions at once

Select several captions on the timeline, for example with Cmd (Ctrl) click or by dragging a selection box. The Caption tab shows **Style for these captions**, and each change applies to every selected caption. **Alignment** and **Own position** also apply to all of them; you find them in the section titled with the number of captions, for example **3 captions**. The text, start and duration are hidden while several captions are selected, since each caption has its own.

![Three captions selected on the timeline, given the same blue box under Style for these captions.](captions-several.jpg)

### Change all captions

Use **Default style for all captions** in the Caption tab, or **Caption style** in the Captions tab ({{key:browser:captions}}). A caption's own changes stay on top.

What every caption shares: **Max lines**, the **Position** (Top, Middle, Bottom or Custom) and **New captions**. They belong to the default style only, because typing, splitting and new automatic captions use them. To place a single caption elsewhere, use **Alignment** and **Own position** under This caption, or drag it in the viewer.

## Styles

Hover a style to see it move. What a click does depends on where you are:

- **Captions tab in the browser:** click a style to make it the default for all captions.
- **Caption tab in the inspector:** click a style to use it on the selected captions only. The card of the style the caption uses is outlined.
- **Right click a style** anywhere and choose **Use as Default Subtitle Style** to make it the default for all captions. In the inspector, the menu also has **Apply to This Caption** (or **Apply to N Captions**).

![The Styles cards in the inspector. Yellow Outline is outlined because the selected caption uses it.](captions-styles.jpg)

A style used on single captions changes how they look, not how they are split. Splitting into short captions, and the number of lines, only follow the default style.

The styles come in two groups.

**Subtitles** are full sentences at the bottom of the picture:

- **Classic**: white text on a dark box.
- **Yellow Outline**: yellow text with a black outline, like DVD subtitles.
- **White Outline**: white text with a black outline, readable on any picture.
- **Soft Shadow**: clean white text with a soft shadow.
- **Cinema**: light serif text, as in a cinema release.
- **Solid Black**: white text on solid black boxes, as on TV.

**Social** styles are made for Shorts, Reels and TikTok, with short captions a little below the middle of the picture:

- **Bold Pop**: big capitals, and the word being spoken pops up in yellow.
- **Yellow Bold**: yellow capitals with a thick outline, and the word being spoken turns white.
- **Karaoke**: the word being spoken lights up in green.
- **Word Box**: a coloured box follows the word being spoken.
- **Reveal**: words appear one by one as they are said.
- **One Word**: one large word at a time in the middle of the picture.
- **Text Box**: black text on white boxes, like the text in TikTok and Reels.
- **Highlighter**: black capitals marked with a yellow highlighter.
- **Neon Pink**: white capitals, and the word being spoken glows pink.

When a social style becomes the default, it also splits long captions into short ones of one to four words, timed to the speech, in one undo step. **Split into 3-word captions** (the number follows the style) does the same with the current style, and **New captions** under Caption style decides how new automatic captions are split.

The word timing comes from **Generate captions**. Captions you type or import from SRT are timed evenly over their length, and a caption whose words you change is timed evenly again. If you blade a caption, the words are divided at the cut, so each half keeps the words spoken there.

In **Caption style**, and in **Style for this caption**, you can choose each part yourself: **All caps**, **Word animation** (Highlight, Pop, Box or Reveal), the colour of the spoken word or box, and an **Entrance** (Fade or Pop) for each new caption. A word that is too wide for the picture makes the text smaller, so it never runs off the edge.

The animation is shown in the viewer and in exports with burned-in captions. Embedded captions and SRT or WebVTT files contain only the text.
`,
    see: ['export'],
  },
  {
    id: 'masks',
    section: 'Editing',
    title: 'Masks',
    summary: 'Show only part of a clip, with shapes you can animate.',
    keywords: 'mask masking shape matte cut out rotoscope roto freeform bezier ellipse rectangle spotlight vignette feather expansion invert animate keyframe pen tool draw',
    body: `
A mask decides which part of a clip is visible. On a Blur, Pixelate or other effect clip, the mask decides where the effect works. Use it to cut out a person, frame a detail, make a spotlight, blend two clips, or hide part of the picture.

- Select a video, image, recording or title clip and choose **Add Rectangle Mask** ({{key:mask:rect}}), **Add Ellipse Mask** ({{key:mask:ellipse}}) or **Add Freeform Mask** in the Edit menu, or use the buttons in the **Masks** tab of the inspector.
- Click **Edit in Viewer** to show the shape in the viewer. Drag it to move it, and drag the handles to resize it. Hold Shift to keep the shape, and Option (Alt) to resize from the center.
- **Freeform** masks have points: drag a point to move it, double click the outline to add a point, and Option (Alt) click a point to remove it. Turn on **Smooth curve** for soft curves through the points.

## Draw with the pen

Choose **Draw with Pen** in the Masks tab, or **Draw Mask with Pen** ({{key:mask:pen}}), like the pen tool in Premiere Pro. Click in the viewer to place points. Drag a little while you click to make the shape smooth. Click the first point, double click or press Return to close the shape. Backspace removes the last point and Escape cancels. The shape becomes a freeform mask that you can adjust and animate.

## Settings

- **Mode**: Add shows what is inside the shape, Subtract cuts the shape out, and Intersect keeps only where it overlaps the masks above it. Several masks can be combined.
- **Invert** turns the mask inside out.
- **Feather** gives the mask a soft edge, from slightly soft to a wide fade. **Expansion** makes the mask bigger or smaller around its edge, without moving the points. **Opacity** lets some of the hidden part show through.

## Animate a mask

Position, size, rotation, feather and opacity have their own keyframe buttons. For a freeform mask, the keyframe button next to **Shape** saves all the points at the playhead. Move the playhead, drag the points to the new shape, and Reccut moves every point smoothly between the keyframes, like rotoscoping. Points you add or remove are added or removed in every keyframe, so the animation keeps working.

The mask follows the clip when you move, scale or rotate it, and it looks the same in the viewer and in the exported file.
`,
    see: ['keyframes', 'redact'],
  },
  {
    id: 'redact',
    section: 'Editing',
    title: 'Redacting Passwords and Faces',
    summary: 'Pixelate, blur or cover part of the picture.',
    keywords: 'redact censor hide password private sensitive pixelate mosaic blur face license plate black box frosted sladd',
    body: `
Use a redaction to hide something in the picture, such as a password, an email address, a face or a license plate. A redaction is a clip of its own above the video, and it affects everything below it.

- Choose **Add Pixelate** ({{key:redact:pixelate}}) or **Add Blur** ({{key:redact:blur}}) in the Edit menu, or drag Pixelate, Blur, Solid or Frosted from the **Redact** section of the Effects browser ({{key:browser:effects}}) to the timeline.
- It is placed above everything at the playhead. If a range is marked ({{key:setIn}} and {{key:setOut}}), it covers the range; otherwise it lasts to the end of the clip below.
- Drag the box in the viewer to move it, and drag its corners and edges to resize it. Hold Shift to keep the shape, and Option (Alt) to resize from the center. Drag outside the box to draw a new area.

## Effects for the whole frame

For full manual control, use **Blur**, **Pixelate** or **Frosted Glass** from the **Whole Frame** section of the Effects browser, or Add Blur Effect and Add Pixelate Effect in the Edit menu. The effect covers the whole picture, like an adjustment layer in Premiere Pro. Then draw a mask with the pen ({{key:mask:pen}}) in the Masks tab to choose where it works. Several masks can be combined, each with feather, expansion and keyframes, so the shape can follow and change with what you hide. You can also set the shape of any redaction to Whole Frame.

## Styles

- **Pixelate** turns the area into large blocks. Good for text and faces. With **Whole blocks at edge** (on for new redactions) the blocks along the edge are kept whole instead of being cut by the shape, so the edge follows the blocks and can reach a little outside the shape. Turn it off for an exact edge.
- **Blur** makes it soft. Use a high amount for text.
- **Solid** covers the area with a color. This is the safest for passwords, because nothing of the original is left.
- **Frosted** combines blur and blocks, like frosted glass.

In the Redact tab of the inspector you can choose the shape (rectangle, rounded, ellipse or **Freeform**), the amount, a soft edge, rotation and **Redact outside**, which hides everything except the area.

## Follow something that moves

The quickest way is tracking: put the redaction over the object and press **Track Forward** under **Follow Track** in the Redact tab. Reccut follows the object and keeps the redaction on it. See [[article:tracking|Tracking]].

You can also do it by hand. Position, size and rotation can have keyframes. Go to where the object starts, click the keyframe button next to Position and Size, move the playhead and drag the box to the new place. Reccut moves the box smoothly between the keyframes.

With **Freeform** you can follow any shape: drag the points in the viewer, double click the outline to add a point and Option (Alt) click a point to remove it. Click the keyframe button next to **Shape** to animate the points, so the redaction can change shape over time. See Masks.

Redactions work the same in the viewer and in the exported file.
`,
    see: ['tracking', 'keyframes', 'effects'],
  },
  {
    id: 'effects',
    section: 'Editing',
    title: 'Effects',
    summary: 'Adjustment layers, color fills, grain, glitch, VHS, glow and other video effects.',
    keywords: 'effects motion blur natural optical flow directional zoom spin shutter adjustment layer justeringslag noise grain glitch VHS analog tape RGB split scanlines glow bloom blur vignette sepia shadow border rounded solid color gradient ramp linear radial freeform points spread',
    body: `
The Effects browser ({{key:browser:effects}}) shows every effect with a live preview. At the top are the redactions for hiding passwords and faces, see Redacting Passwords and Faces. Drag an effect onto a clip, or select clips and click it. Adjust or remove effects in the Effects tab of the inspector ({{key:inspector:effects}}). The classic clip effect amounts can have keyframes. Keying and stack effects have their own controls above them.

Click the **×** beside an effect name to remove it. Adjusted effects show a warning before removal. **Don’t show this again** disables the warning for future removals; restore it in **Settings → General → Projects → Warn before removing adjusted effects**. Removing an effect and all its settings or keyframes is one Undo step.

**Drop Shadow** follows the visible pixels after keying, cropping and masks. **Amount** reaches 500% for large shadows. Choose a **Color**, adjust **Softness** (0% gives a sharp edge), set **Opacity**, and move the shadow with **Position X/Y** in project pixels. Amount, softness, opacity and position support keyframes. Transparent areas continue to show the clips underneath. Vignette and colour adjustments also preserve the source transparency.

## Motion blur

In **Effects → Blur**, **Motion Blur** provides Directional, Zoom and Spin variants. Adjust Amount, Angle (Directional), Center X/Y (Zoom and Spin) and Shutter bias. Numeric controls support keyframes. It also works on images and adjustment layers.

**Natural Motion Blur** has one Amount slider. It estimates movement from the source frames before and after the current frame and reconstructs a simulated exposure locally. Start at **50%** for a 180° shutter (about 1/48 s at 24 fps), or raise toward **100%** for 360°. It is useful for fast-shutter footage and sharp rendered animation. Apply it directly to a video or recording clip; it needs video frames and does not work on adjustment layers or still images. It requires hardware acceleration. Lower preview resolution or pre-render a selected area for smoother editing on demanding clips.

**Rolling shutter** is off by default. Enable it to simulate a top-to-bottom sensor scan: upper rows are sampled earlier and lower rows later, producing motion-dependent skew as well as blur. The readout spans half the selected exposure duration, so Amount controls both the exposure and the added scan offset. The center row keeps its original timing. This adds a rolling-shutter look; switching it off restores the global-shutter simulation and does not correct rolling shutter already present in the source.

To protect a character, open **Masks**, draw a mask around the character, set **Applies to** to the blur effect, and enable **Invert**. Feather the edge as needed and animate the mask with keyframes. Effect masks limit that blur and keep the rest of the clip visible; **Clip visibility** retains the usual cutout behavior. Protected pixels are excluded from spatial blur sampling to avoid dragging the character’s color into the background.

Natural Motion Blur keeps stationary areas sharp and rejects uncertain matches and obvious scene cuts. Fine hair, fast crossings, repeated patterns, flashes and large changes in shape can still produce artifacts or less blur. It adds blur to the footage; it cannot remove blur already recorded by the camera or recover detail hidden in every source frame.

## Adjustment layers

Choose **Adjustment layer** at the top of the Effects browser, or **Edit → Add Adjustment Layer**. This creates an empty clip on a video track above the picture. It covers the marked In/Out range when one is set, otherwise the remainder of the storyline clip at the playhead (or five seconds in empty space). Trim, extend, move, split or duplicate it like a clip.

The layer processes the combined picture on every video track below it, only during its duration. Video clips and titles on higher tracks, and captions, are unaffected. Add effects in **Effects**, set exposure, white balance, wheels or Film Looks in **Color**, and draw **Masks** to limit the affected region. **Video → Layer strength** blends the whole look, and Fade in/out can ease it in. A blank layer leaves the picture unchanged. Switch the layer off to compare. Multiple adjustment layers process in track order.

## Stylize effects

The **Stylize** section includes **Digital noise**, **Film grain**, **Digital glitch**, **VHS / analog tape**, **RGB split**, **Chromatic aberration**, **Scanlines**, **Glow / bloom**, **Light leaks**, **Blinking Lights** and **Lens Flare**. Click to apply to selected video/image/recording clips or an adjustment layer. With no eligible selection, a click creates an adjustment layer carrying the effect. Drag onto a clip to apply it there, or onto an empty video track for a new adjustment layer. The same effects are available under **Add stack effect…**.

Noise, film grain, glitch and VHS animate from the timeline, so seeking and exporting a frame reproduce the same pattern. **Speed 0** freezes animation and **Seed** changes its random pattern. Most stack parameters are static; Light leaks, Blinking Lights and Lens Flare settings, layer strength, color controls and masks support keyframes.

**Light leaks** adds soft, procedural light that drifts across the picture or along its edges, like light leaking into a film camera. Pick a preset (Classic Film, Pastel Dream, Golden Hour, Neon Nights, Vintage 8mm, Prism or Custom) and adjust **Intensity**; changing a setting turns the preset into your own variant without altering the preset. **Save as preset** keeps a look for later projects. Colors blends from Start color to End color in OKLab, with Color transition, Saturation and Color variation. Motion & Shape sets Direction, Speed, Size, Softness, Spread, Position, Organic motion and Flicker. Light & Blending chooses Screen, Add or Soft Light, Opacity, Bloom and Edge bias. Click a diamond to keyframe a setting at the playhead, for example a faint orange leak on the left that moves right, turns purple and fades out. The animation follows the clip's own time, so keyframes stay with the clip when you move or trim it, and preview and export match at any frame rate.

![Light leaks with the Golden Hour preset. The warm light drifts in from the lower right corner.](effects-light-leaks.jpg)

**Blinking Lights** simulates flashing or pulsing light sources, from police lights outside the shot to a blinking lamp in it. Pick a preset (Police Lights, Emergency Red, Emergency Amber, Strobe, Flickering Neon, Broken Light, Beacon or Camera Flash) for a ready result, then edit any setting; **Save as preset** keeps your own. **Position & Shape** places the light anywhere, also outside the frame so only the light falling into the picture shows. With the Effects tab open, drag the light in the viewer to move it and drag its round handle to resize it. **Colors & Light Sources** sets the colors, Single, Alternate or Blend color mode, and **Dual light mode** for two lights with their own position, size, color and phase offset, such as red on the left and blue on the right. **Flash Pattern** chooses Single, Double, Triple, Alternating or Random with Frequency, Flash duration, Attack, Decay, Pause, Phase offset, Randomness and Base level. **Intensity & Blending** sets Intensity, Opacity, Glow, Falloff, Exposure influence (lights the picture instead of tinting it) and Screen, Add, Soft Light or Overlay. Turn on **Visible light source** for a bright core when the lamp is in the shot. Click a diamond to keyframe position, size, colors, frequency or intensity, for example to keep a blue light on a moving car's headlight. Flashes follow the clip's own time, so preview, scrubbing and export always match at any frame rate.

![Blinking Lights with the Police Lights preset. The red light is outside the frame, so only its spill shows. With the Effects tab open, the lights and their size handles appear in the viewer.](effects-blinking-lights.jpg)

**Lens Flare** adds an optical flare: a bright light source plus the chain of reflections a real lens makes. Pick one of eight presets, drag the sun in the viewer to place the light, and open **Flare Studio** to build your own flare element by element. See [[article:lens-flare|Lens Flare and Flare Studio]].

**VHS** treats the whole picture as a soft, low-bandwidth tape image. Color bleeds more than luminance, static changes from frame to frame, and brief tracking faults occasionally bend the picture. Choose an SP, LP or EP-inspired preset, then adjust Picture softness, Color bleed, Static noise and Tracking faults. Advanced includes chroma delay, subtle scanlines, faded color, speed and seed. These are creative tape simulations, not a measured hardware-deck profile.

**Film grain** uses irregular, spatially correlated texture and a tonal response instead of digital static. Start with fine 35mm-inspired grain, use the 16mm preset for stronger texture, or aged 8mm for optional dust, scratches, gate weave and flicker. These are procedural film-inspired looks, not scanned stock samples. Grain size is consistent across output sizes.

**RGB split** offsets channels uniformly in a chosen direction. **Chromatic aberration** models radial lens fringing: it leaves the lens center aligned and increases separation toward the edges. Use a low Amount for subtle optics, and Advanced to move the lens center.

Start with light film grain and glow for a subtle look. Use RGB split and glitch in short bursts around edits. Keep important text on a track above the adjustment layer for legibility.

## Solid color and gradient ramp

Choose **Solid color** or **Gradient ramp** under **Color fills** in the Effects browser, or from **Add stack effect…** in the inspector. These effects fill a video, image or recording source. **Strength** blends the fill with the source. Turn on **Preserve source alpha** to keep transparent areas, for example after a color key.

- **Linear**: drag the start and end handles to set the direction and length, or enter **Angle** in degrees and choose a preset. 0° runs left to right and 90° runs down. Click the color bar once to add a color. Click a round color handle to select it, then change its color or position below.
- **Radial**: drag the center and radius handles. Color stops run from the center to the outer radius. Center and Radius also have numeric controls.
- **Freeform**: double-click the preview to add a color point. Drag points to place them, choose their colors, and adjust **Point spread** with the square handle or numeric control. Larger spread gives a color more influence. Freeform uses smooth point blending; it does not include Illustrator's gradient lines.

Drag a color handle down off the color bar to remove it, or select it and press **Backspace/Delete**. At least two colors remain. Press Escape during a drag to cancel it. **Add point/stop** and **Remove point/stop** also work. A gradient supports up to 32 stops or points. Arrow keys move focused handles; Shift makes larger steps. Edits support undo and redo and are saved in the project. Gradient settings are static. Preview and export use the same renderer. Design fills use these same controls.
`,
    see: ['keying', 'lens-flare', 'ai-plugins', 'keyframes', 'color', 'redact'],
  },
  {
    id: 'lens-flare',
    section: 'Look',
    title: 'Lens Flare and Flare Studio',
    summary: 'Add an optical lens flare, adjust it in Properties, animate the light and build your own flares in Flare Studio.',
    keywords: 'lens flare flare studio sun light source optical center ghost ghosts ring arc starburst streak glow glint diffraction lens dirt anamorphic preset import export group groups keyframe custom texture occlusion threshold 4k flare color spread reflections axis solo',
    body: `
**Lens Flare** imitates what happens when strong light hits a camera lens: a bright light source, and a chain of reflections (ghosts, rings and arcs) on a straight line through the middle of the lens. You choose a ready preset and adjust it in **Properties**, or open **Flare Studio** to build the flare element by element.

![Lens Flare on the Mountain lake clip. The sun handle in the viewer is the light source, the crosshair is the optical center, and the dashed line is the axis the reflections follow. The settings are in the Effects tab on the right.](lensflare-editor.jpg)

## Add a lens flare

1. Open the Effects browser ({{key:browser:effects}}) and find **Lens Flare** under **Stylize**.
2. Select a video, image or recording clip and click Lens Flare, or drag it onto the clip.
3. Open the **Effects** tab in the inspector ({{key:inspector:effects}}). The Lens Flare settings appear in the effect list.
4. Drag the sun in the viewer to where the light should come from.

To put one flare over several clips, drag Lens Flare onto an empty video track. That creates an adjustment layer, and the flare then lies over everything below it for as long as the layer lasts. Clicking Lens Flare with nothing eligible selected does the same. You can also add it with **Add stack effect…** in the Effects tab.

The flare is part of the clip's effect stack. Use the switch beside its name to turn it off and compare, the arrows to change its order, the copy button to duplicate it (keyframes included) and **×** to remove it.

## How a flare works

A real flare is light bouncing between the glass elements inside the lens. Reccut models it with two points:

- **The light source (sun handle)** is where the light comes from, for example the sun or a lamp. Glows, starbursts and streaks sit here.
- **The optical center (crosshair)** is the middle of the lens, normally the middle of the picture.

The reflections lie on the line from the light through the optical center and continue out on the other side. When the light moves right, the reflections move left. This mirror movement is what makes a flare look real when the camera pans.

Every element has a **Distance** on this line. **1** is at the light source, **0** is at the optical center and **−1** is just as far out on the other side, mirrored. Values above 1 lie beyond the light, and values below −1 lie further out on the opposite side.

The light is added in linear light, the way real light adds up. Bright cores therefore bloom towards white instead of turning grey, and the result looks the same in preview and export at any resolution.

## The Lens Flare settings in Properties

![The Lens Flare settings in the Effects tab, with Optical center & opacity opened.](lensflare-properties.jpg)

- **Preset** chooses a ready flare: Cinematic Warm, Anamorphic Blue, Prism Rainbow, Sci-Fi Violet, Golden Sunset, Vintage 35mm, Flashlight White or Concert Cyan. Your own presets are listed with a ★. Changing preset keeps the light where you put it, the optical center and your Flare color. When you have changed a setting, the preset shows **(modified)**.
- **Open Flare Studio** opens the large editor for the elements in the flare. See Flare Studio below.
- **Flare color** gives the whole flare a new color. Choosing a color while Color amount is 0 turns Color amount up to 100 %, so you see the result at once.
- **Color amount** blends between the preset's own colors (0 %) and Flare color (100 %). Rainbow and prism elements keep their own colors, and very bright cores stay partly white.
- **Light X** and **Light Y** place the light source, as a percentage of the picture's width and height. 0 % is the left or top edge and 100 % the right or bottom edge. Values from −100 % to 200 % put the light outside the frame, so only its spill shows.
- **Intensity** is the brightness of the whole flare, from 0 to 400 %.
- **Global scale** makes every element larger or smaller together, from 10 to 400 %.
- **Spread** stretches the reflections along the axis without moving the light or the optical center. Below 100 % the reflections gather towards the center; above 100 % they spread further out. Elements between the light and the optical center stay where they are.
- **Blend mode**: **Add (linear light)** adds the light to the picture like real light and is the right choice for most shots. **Screen** is softer and keeps very bright pictures from burning out.

Under **Optical center & opacity**:

- **Center X** and **Center Y** move the optical center. Leave it at 50 % / 50 % for a normal lens. Moving it changes the angle of the reflection line.
- **Opacity** fades the whole flare, from 0 to 100 %.
- **Occlusion** dims the flare when the picture is dark where the light is, for example when a person, a tree or a cloud passes in front of the sun. Reccut looks at a small circle of the picture around the light source and measures how much of it is bright; at 100 % the flare follows that completely, at 0 % (the default) it is always on. Half of the sun covered gives about half the flare. A light outside the picture is never dimmed.
- **Threshold** (with Occlusion): how bright the picture must be at the light to count as light, from 0 to 100 %. Raise it if the flare stays on when something covers a bright sky, lower it if the flare fades on a sun that is not quite white.

![Flare color set to blue with Color amount at 100 %. The Cinematic Warm preset turns blue, while the rainbow ring keeps its colors.](lensflare-color.jpg)

## Move the light in the viewer

With the Effects tab open and the clip selected, the viewer shows the flare handles:

- Drag the **sun** to move the light source. You can drag it outside the picture.
- Drag the **crosshair** to move the optical center.
- The dashed line shows the axis the reflections follow.

![The handles in the viewer. The reflections lie on the dashed line, on the other side of the crosshair from the sun.](lensflare-viewer.jpg)

The handles are guides only. They are never exported.

## Animate the flare

Light position, optical center, Intensity, Global scale, Spread, Flare color, Color amount, Opacity, Occlusion and Threshold can all have keyframes. In Flare Studio every element has its own keyframes too: Distance, offset, Size, Rotation, Intensity, Opacity, Tint and the shape settings, for example a ghost that grows or a streak that fades in. Choosing another preset removes the element keyframes, since they belong to the old elements. Click the diamond beside a setting to add a keyframe at the playhead. See [[article:keyframes|Keyframes]].

To make the flare follow the sun as the camera pans:

1. Place the playhead at the start of the shot and drag the sun onto the real sun.
2. Click the diamonds for **Light X** and **Light Y**.
3. Move the playhead to the end of the shot and drag the sun onto the sun again. Because Light X and Light Y now have keyframes, dragging adds new keyframes at the playhead.
4. Add more keyframes in between if the movement is uneven.

Other ideas: animate **Intensity** from 0 for a flare that flashes up as a lamp turns on, or **Spread** for reflections that grow outwards. The animation follows the clip's own time, so keyframes stay with the clip when you move or trim it.

## Flare Studio

Click **Open Flare Studio** to build or change the flare itself. Everything you do here changes the effect on the clip right away, with normal Undo ({{key:undo}}).

![Flare Studio. Presets at the top, the large preview in the middle, the element list and element library below, and the settings on the right.](lensflare-studio.jpg)

The window has five parts:

- **Presets** along the top. Click one to use it.
- **The preview** shows the flare large, over the clip, black or a checkerboard.
- **Elements** lists every part of the flare.
- **Add element** is the library of new parts.
- **The inspector** on the right has the Flare settings (the same as in Properties) and the settings for the selected element.

### The preview

Choose the background above the preview. **Video** shows the clip's picture at the playhead (without its other effects), **Black** shows the flare alone, and **Checkerboard** makes faint parts easier to see. Video is only available for video, image and recording clips. The slider on the right moves the playhead within the clip, so you can check the flare at other frames and set keyframes.

With **Guides** on, the preview shows the same sun and crosshair as the viewer, the axis and a dot for every element. Drag the sun and the crosshair as in the viewer. Drag an element's dot along the axis to change its distance; the selected element's dot is blue. Hover a dot to see which element it is. Turn Guides off to judge the flare without them. Guides are never exported.

![One ghost element shown alone with solo. Its blue dot can be dragged along the axis.](lensflare-studio-solo.jpg)

### Elements

![The element list (left) and the element library (right).](lensflare-studio-lower.jpg)

Each row shows a thumbnail, the element's name and where it sits: at the light source, at the optical center, on the lens, or its distance. The buttons on each row are:

- **Eye**: hide or show the element. Hidden elements are not rendered in the preview or the export.
- **Solo**: show only this element in the preview, to see exactly what it adds. Click again, or **show all** above the preview, to see the whole flare. Solo only affects the Flare Studio preview.
- **Up** and **Down** arrows: change the order.
- **Duplicate** (Cmd/Ctrl D): copy the element, for example to make a second ghost further out.
- **Delete** (Delete or Backspace): remove the element.

**Groups** keep elements that belong together, for example the core of the light or a row of ghosts. Type a group name in **Group** in the element settings (or pick an existing one); the element moves to the end of that group. The group row has its own eye, solo and collapse buttons, and **Ungroup** keeps the elements but removes the group.

### Add element

Choose a group, then click a texture to add it. The new element is selected so you can adjust it at once.

- **Glows**: soft light around the source.
- **Starbursts**: rays from the light, like the aperture blades of a lens.
- **Streaks**: long horizontal lines, typical of anamorphic lenses.
- **Ghosts**: round or polygon reflections along the axis.
- **Rings**: thin rings, also in rainbow colors.
- **Halos**: a large ring of light that fades in towards the rim.
- **Arcs**: parts of a ring.
- **Glints**: small, sharp sparkles.
- **Diffraction**: fine rainbow patterns around the light.
- **Lens dirt**: dust and smudges on the lens that only show where the light falls.
- **Custom**: your own textures. Click **Import texture…** and choose a PNG, JPEG or WebP. A PNG with transparency works best, but a flare photographed on black works too, since the texture is added as light. The picture is scaled down to at most 1024 pixels and stored in the project, so the project and presets you save or export take it with them. Hover a texture and click **×** to remove it and the elements that use it.

Glows, starbursts, streaks, halos, glints, diffraction and lens dirt start at the light source. Ghosts, rings and arcs start on the other side of the optical center, at distance −0.6.

### Procedural and photographic elements

The first elements under Ghosts (**Iris ghost round**, **Iris ghost polygon** and **Iris ghost spectral**), Rings (**Ring** and **Ring spectral**) and **Halo** are procedural. Reccut calculates their shape, color and brightness for every pixel when it draws the picture, so they stay sharp at 4K, 8K and any zoom, with clean edges and no seams. The geometric ghosts and rings in the presets are drawn this way.

Glows, starbursts, streaks, arcs, glints and diffraction are also calculated for every pixel, from the same formulas their textures were made with. They look the same as the textures, but stay sharp however much they are enlarged, for example a streak across a 4K picture.

The textured ghosts and rings further down the lists, lens dirt and your own textures are pictures. Use them for complex, organic reflections. Without a graphics card that supports WebGL 2, every element is drawn from its picture.

### Element settings

![The inspector in Flare Studio, with the Flare settings at the top and the selected element below.](lensflare-studio-inspector.jpg)

- **Texture** swaps the picture the element uses, and keeps its other settings. Choosing a procedural element gives it that element's shape, for example a polygon or a spectrum.
- **Distance** places the element on the axis, from −3 to 3: 1 at the light, 0 at the optical center, −1 mirrored on the other side.
- **Offset X** and **Offset Y** move the element away from the axis, as a percentage of the picture.
- **Size** is the width of the element as a share of the picture height. Shapes therefore stay round in 16:9, 9:16 and 1:1.
- **Rotation** turns the element, from −180° to 180°.
- **Intensity** is the brightness of the element, from 0 to 400 %.
- **Opacity** fades the element.
- **Tint** colors the element. Tint also works on rainbow and prism elements, which Flare color does not change.
- **Blend**: **Add (linear light)** adds the light; **Screen** is softer where elements overlap and never brighter than white.

Procedural elements have these extra settings:

- **Blades**: the number of aperture blades. 0 gives a circle, 5 a pentagon, 6 a hexagon and so on, up to 16. Rotation turns the polygon.
- **Edge** (iris ghosts): how much brighter the rim is than the body, from 0 % (a flat disk) to 400 %.
- **Softness**: how soft the edge is. At 0 % the edge is about one pixel wide at any resolution. On rings it widens the glow around the ring.
- **Thickness** (rings and halos): the width of the ring, as a share of its radius. On a halo it is how far in the light fades.
- **Aberration**: chromatic aberration. The outline is drawn slightly larger in red and smaller in blue, like a real lens, giving colored fringes.
- **Spectrum**: blends the element's color with a rainbow. At 0 % it uses only Tint.
- **Direction** (with Spectrum): **Around the shape** sweeps the colors around the element; **Center to edge** goes from the middle outwards. The colors run seamlessly all the way round and fade to the base color in the middle.
- **Hue shift** (with Spectrum): turns the rainbow, so another color comes first.

Flare color changes the white part of a procedural element; the spectrum keeps its colors.

Lens dirt has no Rotation or Blend. It stays fixed on the lens and covers the whole picture, but only shows where the light falls on it. Its Distance and Size move and widen the light that reveals the dirt.

The element settings apply to the whole clip and do not have keyframes. To animate the flare, use the Flare settings at the top, which do.

### Presets

![The presets at the top of Flare Studio. The selected one is outlined.](lensflare-studio-presets.jpg)

To keep a flare for later projects, type a name in the field at the bottom left and click **Save as Preset** (or press Enter). The preset gets a thumbnail, is marked with a ★ and appears in the preset list in Properties as well.

When you change a saved preset of your own, **Update “name”** replaces it with the new settings. Hover a saved preset and click **×** to delete it. Clips that use it keep their flare.

Saved presets belong to Reccut on this computer, not to a project. Each project keeps its own copy of every flare, so changing or deleting a preset never alters a finished edit.

To move a flare to another computer or share it, click **Export…** to save the current settings as a JSON file. **Import…** adds a preset file as a new ★ preset and applies it to the clip. It also reads presets in the RecCut Lens Flare Kit format.

### Revert and Done

**Revert** undoes every change made since Flare Studio was opened, including keyframes on the flare settings. **Done** closes the studio and keeps the changes. You can still undo them in the editor afterwards.

## Recipes

### Sun behind a mountain

1. Choose **Golden Sunset** or **Cinematic Warm**.
2. Drag the sun just outside the top edge, above the mountain, so only the spill and the reflections show.
3. Lower **Intensity** to about 60 % so the picture keeps its contrast.

### Anamorphic car headlight

1. Choose **Anamorphic Blue**.
2. Drag the sun onto the headlight.
3. Keyframe **Light X** and **Light Y** as the car moves. Keyframe **Intensity** down to 0 as the car leaves the shot.

### A subtle, natural flare

1. Choose **Vintage 35mm**.
2. Set **Intensity** to 40–60 % and **Spread** to about 80 %.
3. Open Flare Studio and hide the ghosts you find too strong. Vintage 35mm already has lens dirt; lower its Intensity if the dirt shows too much.

### Your own flare from scratch

1. Open Flare Studio and set the background to **Black**.
2. Delete the elements you don't want, or start from **Flashlight White**, which has few elements.
3. Add a glow and a starburst at the light, then two or three ghosts at different distances, for example −0.3, −0.7 and −1.2.
4. Vary Size and Tint so the ghosts don't look identical, and solo each one to check it.
5. Switch back to **Video**, then type a name and click **Save as Preset**.

## Tips and troubleshooting

- **The flare is too strong.** Lower Intensity, or try the Screen blend mode on bright pictures.
- **The reflections lie in the wrong direction.** Check the optical center. The reflections always lie on the line from the sun through the crosshair.
- **The handles are missing in the viewer.** Select the clip, open the Effects tab and place the playhead inside the clip. The effect must be switched on.
- **An element doesn't show.** Check that its eye is on, that no other element is soloed, and that it isn't placed completely outside the picture. Elements that lie entirely outside the frame are not drawn.
- **Flare color doesn't change a ring.** Rainbow and prism elements keep their own colors. Use the element's Tint instead.
- **Titles and text get the flare too.** Put the text on a track above the clip or adjustment layer that has the flare.
`,
    see: ['effects', 'keyframes', 'color', 'effect-reference'],
  },
  {
    id: 'keying',
    section: 'Editing',
    title: 'Keying and Background Removal',
    summary: 'Remove a solid or static background, refine edges and stack multiple keys.',
    keywords: 'corridorkey corridor key ai keying greenscreen blue screen chroma key keyer matte gamma despill hair fine detail shadow edge color background remove clean plate difference stack',
    body: `
Select a video, image or recording clip and open the Effects inspector. **Remove solid background** samples the source border at the playhead and adds a color key. Use **Screen color** to select a different color. The color key, the background reference key and the luma key work without any AI model, in preview and export.

## CorridorKey plugin

For hard green and blue screen shots, with hair, motion blur and see-through edges, **CorridorKey** from Corridor Digital is available as a plugin. Open **Plugins** and choose CorridorKey. It explains what is downloaded (Python, PyTorch, the program and two model files, 2 to 8 GB depending on the computer), what it needs (Apple Silicon or an NVIDIA graphics card) and its licence, and nothing is downloaded until you accept. It is slow, seconds per frame, and makes a new file with transparency. Remove Background in Design is something else: it cuts out people and objects in still images, with a small separate model.

**Remove static background** estimates a background reference from nine source frames. Keep the camera and lighting fixed. The subject must move enough to reveal the background in most samples. A stationary subject may become part of the reference. For better control, add a **Background reference key**, put the playhead on a frame with the subject out of shot, and choose **Capture clean background**.

Open **Advanced** for additional controls:

- **Recover fine detail** restores fractional coverage in hair and fine edges. Increase gradually; dark patches of background can also return.
- **Preserve source shadows** retains darker areas of the screen as translucent shadows. Select a bright, unshadowed **Screen color**. **Shadow color range** controls how close the shadow’s hue must be to that sample. These controls cannot distinguish a shadow from foreground with the same screen colour; use a mask where needed.
- **Recover edge color** reduces screen colour contamination in translucent edge pixels. **Remove color spill** reduces the dominant screen channel.
- **Matte black/white** set the transparent and opaque limits. **Matte gamma** adjusts intermediate coverage; values above 1 strengthen translucent detail.
- **Shrink / expand edge** adjusts the outline; positive values shrink the foreground. **Edge feather** softens the boundary. **Invert matte** reverses the retained areas.
- **View** switches between Composite and the black-and-white matte. Keep **Black & white matte** selected to export a reusable matte as video or with Export Frame. White retains the foreground, black removes the background, and grey represents partial coverage. Choose Composite to export the keyed picture instead. Exports include the other visible layers and subsequent effects, just as in the viewer; hide them if you need only the matte.

Fine-detail, shadow and edge-colour recovery belong to Color key. Gamma and the other matte controls also work with Background reference key and Luma key. The new recovery controls default to zero, so existing project keys keep their previous settings.

Effects run from top to bottom. Use the arrows to reorder, duplicate a key to remove another color, or switch an instance off to compare. Blur, saturation, contrast and opacity can also be added to the stack. Existing color correction and clip effects follow the stack. Masks can remove unwanted areas afterward. Controls with a diamond can have keyframes.

On recordings, choose Camera or Screen before adding an effect. Preview and export share the same renderer. Automatic background estimation is designed for a locked camera; it is not person segmentation or AI foreground reconstruction. Complex footage may need an external AI processor.
`,
    see: ['effects', 'masks', 'ai-plugins'],
  },
  {
    id: 'ai-plugins',
    section: 'AI and Plugins',
    title: 'AI Editing Agent and External Processors',
    summary: 'Let an AI model edit for you, with a cloud provider or a local model, or connect a local video processor.',
    keywords: 'ai chat agent model api key openai anthropic claude gemini mistral openrouter ollama lm studio llama local plugins corridorkey ofx processor',
    body: `
Open **Settings → AI** and choose a provider: OpenAI, Anthropic Claude, Google Gemini, Mistral, OpenRouter, Groq, xAI, DeepSeek, or a local server such as Ollama, LM Studio or llama.cpp. **Other server or gateway** takes any OpenAI-compatible or Anthropic-compatible address, also on your local network. Choose **Fetch models** to pick an exact model ID. The model must support tool calling. Turn off **Model can see images** for text-only models.

Cloud providers need your own API key and bill you for usage. Keys use encrypted operating system storage when available, otherwise session memory only. Changing the provider or address removes the previous key. A model server on your own computer can run the editing model locally without a provider key. External plugins and tool servers still contact their services when used.

## The editing agent

Choose **AI Agent** in the toolbar. The first time, a short setup lets you choose a model on this computer, Google Gemini, Claude or OpenAI. Choose **? What can I ask** for tips and examples. Describe the result you want. The agent reads the timeline and library, places and cuts clips, trims, moves and deletes, adds titles, captions and transitions, sets volume, fades, colour and stack effects, imports files you name, and looks up this manual. It renders frames from the timeline to check its work.

- **Subtitles and translation:** "Subtitle this video in Finnish." The agent transcribes the speech with the local speech model, translates and condenses it, and replaces the captions in one step. Reccut fits the timing to common subtitle rules: at least one second on screen, no more than 17 characters per second, two lines of 42 characters, a short gap between captions and no overlaps. The agent rewrites captions that break the rules. Read through the result before you publish it.
- **Hide or follow something that moves:** "Blur the face of the man in the blue jacket." The agent finds the object in the frames, adds a redaction, tracks the object and attaches the redaction to it. It can also pin titles and images to objects, and attach clips to tracks you made yourself.
- **Colour and exposure:** "Adjust colour and exposure on every clip so they look good." The agent measures brightness, clipping, saturation and colour cast in each clip, corrects them with the colour controls and wheels, and makes clips from the same scene match.
- **Edit raw footage:** "Make a tutorial from my talking head and the screen recordings." The agent transcribes each clip with word times, finds pauses from the audio level, keeps the best take of each sentence, finds what happens in long screen recordings from scene changes, cursor zoom and contact sheets, and builds the whole edit in one step with the screen parts timed to the narration. Cuts are placed between words with a short natural pause.
- **Your own titles:** describe a lower third, callout or end card and the agent designs an animated title template for it, adds it to the Titles library and places it.
- **Tell a story:** attach a script (PDF, Typeloom project, Word, Final Draft, Fountain, RTF or text), storyboard images or a short brief with **Attach…**. The agent finds every take of every line, picks the best one and builds the edit. Without a script or brief it asks what the video is for, its length and tone before it cuts, or proposes a structure from the footage. The brief, the paper edit and the documents are saved with the project.
- **Graphics and intros:** ask for an infographic, animated chart, intro, chapter card or logo animation. The agent writes and renders it as a video clip (with transparency when it goes over footage), adds it to the library and places it.
- **Local AI voice-over:** "Read this script in English and put the narration on the timeline." The agent lists the available voices and uses a downloaded voice in the script's language. It creates a separate audio clip for each line, trimmed to the speech, with pauses between lines. Kokoro and Piper run locally; VoxCPM adds expressive moods on Apple Silicon. If a voice package is missing, the Voice Packages window opens for you to choose and download it. The agent does not start that download. For your own microphone narration, ask it to open Voice Over Studio.
- **AI video:** **Higgsfield AI Video** comes with Reccut as a plugin. Open it from **Plugins** in the toolbar, set up your Higgsfield key once, describe a shot and generate it, optionally starting from the frame at the playhead. The agent can use it too. You see the estimated price and confirm each generation.
- **Plugins:** ask the agent for a tool, for example "a plugin that reduces noise with a strength slider". It makes a plugin with its own icon and settings (an FFmpeg command or a Python script) and shows it to you in full. Nothing runs until you choose **Install processor**. Installed plugins are listed under **Plugins** in the toolbar and open as small tool windows you can move anywhere; choose a clip and **Apply to selected clip**. When you ask the agent to change a plugin, it updates the same plugin to a new version instead of adding another one.

## Managing and sharing plugins

In **Settings → Plugins**, tools are grouped into **Record**, **Edit**, **Export** and **Design**. Your current workspace appears first and opens automatically. Use the workspace buttons to jump to another section. Photo sources, API keys and online templates are under **Design**; video tools and plugin installation are under **Edit**. Source labels explain whether a connection is ready, needs a key or needs sign-in.

Video plugins have **Open**, **Settings**, **Share…** and **Remove**. The gear in a plugin's window opens the same settings. A plugin's settings are the values it starts with, also when the AI Agent uses it; you can still change them in its window each time. Higgsfield's settings hold your account, the models and whether to ask before each generation. Share saves a .reccut-plugin file; others install it by double-clicking it. Sharing is free, and you may also sell your plugins on your own terms; you accept the sharing terms when you export. Installing any plugin, from the agent or from a file, asks you to confirm that you use it at your own risk: a plugin runs on your computer with your permissions and can change files and projects. Install only plugins you trust and keep backups.

Scripts from **Typeloom**: export the project as a Typeloom project file (.typeloom) and attach it. The binder order, scene headings, character cues, dialogue and the corkboard synopsis of each document are kept, so the agent can follow the acts and scenes. A screenplay exported as PDF works too.
- **Anything in the menus:** the agent can find and run every command in Reccut, select clips, move the playhead, change any inspector property, the project format and caption style, Settings, recording settings and keyboard shortcuts.
- **Help:** ask "where do I change the frame rate?" or "how do I stabilize a clip?" and the agent answers with the menu and shortcut, and can open the panel or help article for you. It does not change anything when you only ask.
- **Match a style:** attach an image with **Image…**, by pasting or by dropping it on the message field, and ask the agent to make the clips look like it.

Each change is an undo step, and **Undo this request** reverts everything the agent did in its last request. **Stop** ends a request between steps.

Music, sound effects and generated images need a connected tool server that offers them, under Settings → AI → Tool servers (MCP). Services may charge your account. Generated video uses the Higgsfield plugin and its account. The agent can open export and project packaging dialogs; choose the destination and confirm the operation there.

With a cloud AI provider, your messages, attached images and documents, project information the agent reads (including captions and transcripts), and requested preview frames are sent to that provider. Transcription and AI voice synthesis run on your computer. Ordinary editing does not upload source video or audio. Generating video through Higgsfield sends the prompt and an optional start frame to that service; connected tool servers receive the arguments used for their tools. Keystroke events from recordings are never included in the agent's tools. Voice and subtitle models are optional downloads started by you.

## Use Reccut from another AI app

In **Settings → AI → Use Reccut from other AI apps**, turn on **Allow AI apps to use Reccut**, choose your app and copy its setup. Follow the instructions shown for Claude Desktop, Claude Code, VS Code or Cursor and others. Reccut must stay open. This local MCP server is off by default, listens only on this computer and requires a secret token. The other app gets the same Reccut tools and skills, and edits can be undone in Reccut. Connected third-party tool servers are not passed on to the other app. See [[article:ai-mcp|AI Chat, Skills and Tool Servers (MCP)]] for the full setup guide.

**External video processors** install from a Reccut JSON manifest pointing to a trusted local executable. On a video clip, open Effects → External processing to process the full source and apply the result to that clip. The source timing must be preserved; original audio and media remain available. Cancel through Background tasks.

Native OFX and Adobe plugins cannot be loaded directly. CorridorKey from Corridor Digital is available as an optional plugin: install it from Plugins. It is downloaded only after you have read what it needs and accepted its licence, and nothing of it is included in Reccut.
`,
    see: ['ai-setup', 'ai-local', 'ai-recipes', 'ai-mcp', 'voiceover', 'plugins-guide', 'processor-guide', 'keying'],
  },
  {
    id: 'inspector',
    section: 'Editing',
    title: 'The Inspector',
    summary: 'Select a clip and adjust it on the right, like in Final Cut Pro.',
    keywords: 'inspector properties keyframes animation easing position scale opacity crop info audio tabs',
    body: `
Select a clip and its properties appear in the inspector on the right. The icons at the top switch between the parts of the clip, and you only see the ones that fit the clip:

- **Text** for titles and lower thirds: the text, template, colors, font and animation.
- **Video** ({{key:inspector:video}}): opacity, blend mode, position, scale, rotation, anchor point, crop, animation presets and fades. Under **Compositing → Blend mode**, choose how a video, image, recording or title blends with the picture on lower video tracks, for example Multiply, Screen, Overlay or Difference. Normal is the default; Opacity controls the strength. The same blend is used in preview and export. While this tab is open, the selected clip has handles in the viewer: drag a corner to scale, the round handle to rotate (Shift for 15° steps) and the crosshair to move the **anchor point**. Scale and rotation pivot around the anchor point. Dragging the crosshair leaves the picture where it is. **Anchor X** and **Anchor Y** have keyframe diamonds, so the anchor point can be animated.
- **Color** ({{key:inspector:color}}): looks, light, color and color wheels.
- **Effects** ({{key:inspector:effects}}): the effects on the clip.
- **Audio** ({{key:inspector:audio}}): levels, audio components, volume, fades and the audio format.
- **Speed**: speed, reverse, ramps and freeze frames.
- **Info** ({{key:inspector:info}}): clip info.

![The Video tab with crop.](video.jpg)

![Blend mode Screen: the blossoms on V2 blend with the mountain lake on V1 like a double exposure.](effects-blend-mode.jpg)

## Clip info

The Info tab shows the clip on the timeline (name, start, duration, source in and out, lane and speed), the file it comes from (name, folder, format, size, bit rate, when it was recorded, camera and software) and the video and audio inside it (codec, resolution, frame rate, color, sample rate and channels). Rename the clip in the Name field.

![Clip info.](info.jpg)

## Keyframes

Click the diamond next to a value to add a keyframe at the playhead, and change the value at another time to animate it. Keyframes are shown on the selected clip; drag them to move them, and right click one to choose easing (Linear, Ease In, Ease Out, Ease Both or Hold). Number fields can be dragged sideways, clicked to type a value, or reached with Tab.
`,
    see: ['color', 'audio', 'lower-thirds'],
  },
  {
    id: 'keyframes',
    section: 'Editing',
    title: 'Keyframes',
    summary: 'Animate any value over time.',
    keywords: 'keyframe animate easing motion path bezier curve arc anchor point pivot ease both hold smooth',
    body: `
Most values in the inspector, including position, scale, opacity, color, effects and volume, can have keyframes. Click the diamond to add one, use the arrows to jump between them, and right click a keyframe on the clip to change its easing.

**Motion path:** when the Video tab is open and the clip has position keyframes, the viewer shows the path between them as a red line, with a diamond for each keyframe. Turn on the diamond for Position X or Y at one time, move the playhead, and drag the clip in the viewer: a new keyframe is added for both X and Y, and the path appears. Drag a diamond to move that position, or click it to go to it. Right click a diamond to choose **Path** (Linear for a straight line, Smooth for a curve with handles) and **Speed** (Linear, Ease In, Ease Out, Ease Both or Hold). Drag the handles to bend the path into an arc; hold Option to move one handle alone. The same menu opens when you right click a keyframe on the timeline.

**Anchor point:** scale and rotation pivot around the anchor point. Set it with Anchor X and Anchor Y under Transform in the Video tab, or drag the crosshair in the viewer.

**Pattern backgrounds:** in Editing, open **Titles → Backgrounds** and add Shape Background or Grid Background. The Video inspector has the same pattern controls as Design, with diamonds for animation. Size, spacing, variation, distribution strength, seed, symbol rotation and X/Y offsets interpolate between keyframes. Symbol, pattern type, colors and distribution direction switch at the next keyframe.

**Expressions:** hold Alt/Option over a property name or its diamond. When the pointer shows **ƒx**, click to add automatic motion such as Wiggle or Oscillate. See [[article:expressions|Expressions]].

New keyframes use **Ease Both** by default. Change this to **Linear** in Settings → Editing → Default keyframe interpolation, or use the curve button in the timeline toolbar. The default applies to all properties; existing keyframes keep their easing.
`,
    see: ['inspector', 'expressions'],
  },
  {
    id: 'expressions',
    section: 'Editing',
    title: 'Expressions',
    summary: 'Add automatic motion such as wiggle, pulse or continuous rotation to a value without setting keyframes.',
    keywords: 'expression expressions fx ƒx wiggle shake jitter oscillate sine pulse rotate spin drift bounce ramp saw flicker random seed procedural automatic animation loop alt option',
    body: `
An expression animates a value for you. Instead of placing many keyframes to make a title shake, a logo spin or a light flicker, you choose a preset and set how strong and how fast it is. Expressions are presets with settings, not code you type.

## Which values can have an expression

Every numeric value in the inspector that has a keyframe diamond can have an expression: position, scale, rotation, opacity, crop, effect amounts, color values, pattern background settings, volume and so on. Values without a diamond, and the layout value of split screens, cannot.

## Add an expression

1. Select the clip and find the value in the inspector.
2. Hold **Alt/Option** and move the pointer over the value's name or its diamond. The pointer changes to an arrow with a red **ƒx** badge when the value supports expressions.
3. Click while holding Alt/Option. The expression controls open under the value.
4. Choose a preset in the Expression menu and adjust its settings.
5. Click **Done** to close the controls.

You can also reach the name with Tab and press Alt/Option and Enter or Space. The playhead must be inside the clip to Alt-click the diamond; the name works at any time.

## Presets

- **Wiggle:** smooth random movement around the value, up and down. A new random target is reached once per cycle.
- **Oscillate:** moves smoothly back and forth, like a sine wave, between the value minus Amount and the value plus Amount.
- **Pulse:** grows from the value up to the value plus Amount and back, once per cycle.
- **Rotation:** continuous rotation. Only offered for rotation values. Amount is degrees per second.
- **Drift:** a steady change that keeps going. Amount is units per second, for example pixels per second for position.
- **Bounce:** a repeating hop above the value, like a ball bouncing on the floor.
- **Ramp:** rises from the value to the value plus Amount and jumps back, once per cycle.
- **Flicker:** jumps to a new random value between the value minus Amount and the value plus Amount at every cycle, with no smoothing.

Use a negative Amount to turn the direction around, for example a Pulse that shrinks instead of grows, or a Rotation that turns counterclockwise.

## Settings

- **Enabled:** turns the expression off without removing it, so you can compare with and without.
- **Amount:** how far the value moves, in the same unit as the value itself (pixels, percent, degrees and so on). For Rotation and Drift it is the change per second.
- **Cycles / second:** how fast the motion repeats. 2 means two cycles every second; 0.5 means one cycle every two seconds. For Rotation and Drift this is called **Speed multiplier** and multiplies Amount.
- **Phase (°):** where in the cycle the motion starts. 360° is one full cycle, so 180° starts halfway. Give two clips the same preset with different phases to keep them out of step.
- **Random Seed:** only for Wiggle and Flicker. Clips with the same seed and settings move the same way; change the seed for a different random pattern.

New expressions start with a moderate Amount for the value, a speed of 1 and a phase of 0. Rotation starts at 45 degrees per second.

## How expressions combine with keyframes

The expression is added on top of the value. Without keyframes it moves around the number in the inspector. With keyframes it moves around the keyframed animation, so you can for example animate a title across the screen with two keyframes and let Wiggle add a shake as it travels.

The number field and the slider still edit the base value, and the diamond still adds keyframes to it. The viewer, playback and export show the result with the expression added. The result stays inside the value's normal range: an opacity cannot go above 100% or below 0%, for example. The Rotation preset is not limited.

Time is counted from the start of the clip, so the motion moves with the clip when you move it on the timeline. Trimming the start of the clip keeps the motion in place, as with keyframes. Clip speed and speed ramps are taken into account.

## See, change and remove an expression

- A value with an active expression has a red diamond, and a **ƒx** link with the preset name under the value. Click the link to open the controls again. A turned off expression shows (disabled) after the name.
- The diamond's tooltip shows the active preset.
- **Remove Expression**, or None in the Expression menu, removes the expression and keeps the base value and keyframes.
- **Reset** (the arrow at the end of the row) removes the expression, the keyframes and returns the value to its default.

## Copying and groups

Expressions are saved with the project and used in exports. Copy and Paste Attributes copies them with the other attributes, and Remove Attributes removes them. With several clips selected, an expression you add or change in the inspector is applied to all of them.

When a clip follows a track in **Live** mode, the track controls position and rotation (and scale if Scale is on), so expressions on those values are not used while it follows. Use **Keyframes** mode if you want a wiggle on top of the tracked motion.

## Tips

- A small Wiggle on Position (Amount 3 to 8, about 2 cycles per second) gives a handheld camera feel.
- Pulse on Scale at 1 cycle per second makes a logo or button breathe.
- Flicker on Opacity with a small Amount and high speed looks like an old film or a faulty light.
- Rotation on a pattern background's symbol rotation gives a slowly turning background.
`,
    see: ['keyframes', 'inspector', 'effects'],
  },

  /* Lyd */
  {
    id: 'voiceover',
    section: 'Audio',
    title: 'Voice Over Studio: Narration and Talking Head',
    summary: 'Record a script line by line with retakes, read it as a teleprompter, and stitch the takes together on the timeline.',
    keywords: 'ai voice style dark bright deep cinematic trailer narrator documentary text to speech tts kokoro narrator generate read aloud record audio quick microphone voice over studio voiceover narration narrator script teleprompter prompter talking head monologue dialogue retake takes pickup punch in stitch assemble room tone typeloom word pdf markdown fountain final draft read mirror',
    body: `
Open the studio with the headset and microphone button at the top right of Edit (hover over it to see its name), the same button in the timeline toolbar, or {{key:voiceover}}.

## Just record audio

For a quick recording without a script, click the **microphone** in the timeline toolbar, or {{key:recordAudio}}. A small window opens. Choose the microphone in the **Input** menu, then press **Rec** (or Space) and press again to stop. The recording is saved as 24-bit WAV in Recordings/Audio in the project folder and added to the Media browser as Audio 1, Audio 2 and so on. Nothing is trimmed. Esc stops a recording, or closes the window.

## Where the voice ends up

The studio does not have a track of its own. It keeps the script with the takes for each line, and **Send to Edit** builds the voice on the timeline of the open sequence.

## First: room tone

The first time you open the studio in a project, it asks for five seconds of room tone. Sit where you will record, click **Record Room Tone** (or press R), and stay quiet. It counts down from 3, records 5 seconds and stops by itself. If it hears a voice or a knock, it asks you to try again. You can skip it and record it later.

Record a **new room tone** with **New** next to Room tone at the top, or **New Room Tone** in the side panel, for example when you move to another room or change the microphone. All room tones in the project are kept in a list. Choose the one to use in the Room tone menu at the top or click it in the list. It is used for new takes and for the pauses the next time you stitch. Listen to a room tone with the play button, and remove it from the list with the bin (the file stays in the project). It opens over the editor with the script on the left and the recording tools on the right. Everything you do in the studio is saved in the project, so you can close it and continue later.

## The script

Click **Open Script…** or drop a file on the left side. Typeloom projects, Word (.docx), PDF, Markdown, plain text, Fountain, Final Draft and RTF all work. You can also **Write or Paste** a script, or choose a document that is already attached to the project.

- From **Typeloom**, the binder order is kept. Folders and documents become sections, and the corkboard synopsis is shown as a note that is not read.
- In a **screenplay**, the character name is shown above each line of dialogue, with the parenthetical as a direction.
- In **Markdown**, # headings are sections, and bold, links and lists are read as plain text.
- Words in [brackets] or (parentheses) are shown dimmed, as directions.

Choose **Paragraphs**, **Sentences** or **Lines** to decide how much is one take. Sentences suit dense or technical text, paragraphs suit storytelling.

The line you are reading is highlighted and kept a third down the window, like on a teleprompter. Click any line to go there. **Prompter view** (M) hides the side panel and shows only the script in large text, and the mirror button flips it for a prompter with a beam splitter glass. Change the text size with + and -.

## Recording and retakes

Press **R** to record the line and R again to keep the take. The studio goes to the next line, so you can read the whole script with R alone. **Space** plays the timeline, and clicking a line moves the playhead to where its clip is, or where it will go.

- **Shift R** discards what you are recording and starts the line again right away. Use it the moment you stumble.
- **Esc** discards the take that is recording.
- **Backspace** marks the last take as not usable and goes back to its line, ready for a new try.
- **Up** and **Down** move between lines, **Shift** with the arrows moves between sections, and **Shift N** goes to the next line without a take.
- **P** plays the chosen take of the line, and **F** stars it.

Each line keeps all its takes. The latest take is used, unless you star one or click another one in the list. A crossed out take is never used.

**Count in** waits one or three seconds before recording. **Cue last line** plays the end of the take before, so the new line matches its tone and pace.

## Clean edits without work

Each take is trimmed where your voice starts and ends, with a little **air before** and **air after**. Soft starts such as a breath or an s are kept. Adjust a take with the scissors in the list if needed. Takes that clip or where no voice was found are marked.

The **room tone** is used as the noise floor when the studio listens for your voice, and it fills the pauses between lines on the timeline, so the voice never drops to digital silence.

Aim for peaks between -12 and -6 dB on the meter. The studio records 24-bit WAV without echo cancellation, noise suppression or automatic gain. Choose the input channel if your interface has the microphone on input 2.

## Talking head

Turn on **Camera** to record video with each take. The takes are WebM files with the picture and the sound, and they are trimmed the same way.

## Sound: Studio Voice out of the box

Every person starts with **Studio Voice**: rumble and light noise removed, warmth and presence, soft S sounds and an even level, so it sounds like voice over straight away. Adjust it under **Sound for** in the side panel. It works like Audio Effects on a clip: add effects or templates, turn each one on or off, change the order, adjust it or remove it. **Volume** sets the level for all of the person's takes, and **Reset to Studio Voice** starts over. You hear the changes in the studio timeline while it plays, and they go with the clips when you stitch.

**A deeper voice**: the **Voice** templates **Warm Narrator**, **Deep Voice** and **Trailer Voice** make a voice deeper, bigger and closer the way a studio does it, without the artificial sound of strong pitch. They use **Voice Character**, one effect with the controls that matter: **Depth** (body in the low end), **Presence** (clarity), **Density** (compression), **Warmth** (soft saturation) and a small **Pitch** range for a touch more depth. Add a template from the Audio Effects browser and adjust it under **Sound for**. It works on recordings and AI voices, also on existing takes, and follows the clips into Edit and export.

## AI voices

Let an AI voice read the script. Click **AI Voice** at the top of the side panel. Click **Record** to go back to your own voice. To use another AI voice, click the sparkle next to Record as. Synthesis runs on this computer, needs no account or key, and the script is not uploaded.

The first time you open the studio, **Voice Packages** shows the available packages, their uses, sizes and licenses. Search for a language and listen before downloading. Select the packages you want, then click **Download selected**. Opening the list, selecting a package and playing a sample do not start a download. **Not now** lets you continue recording with your microphone. Return to the same list through **Manage voice packages…**, **Download Voices…** or **Settings → AI**.

Choose the **Language** first, so the words are pronounced right.

On an **Apple Silicon Mac**, **VoxCPM2** offers two synthetic voices each for Norwegian, English (US), Swedish, Danish and German. Choose **Neutral**, **Intense**, **Angry**, **Sad**, **Warm**, **Sensual**, **Cheerful**, **Confident**, **Reassuring** or **Whispering** before adding a voice, or change **Mood** later under **Sound for**. All languages share one model of about 3.55 GB; adding another language needs only its small reference package. The engine and references are separate downloads, and the 100 listening samples are included in the app. VoxCPM uses its own speaking pace, so it has no Generation speed slider. It is not enabled on Intel Macs, Windows or Linux in this version.

The first VoxCPM voices have known quality differences. Words can be mispronounced or repeated; the Norwegian male voice sometimes says “oss oss” or “osses” around “bestemme oss”. These issues can still occur. Keep another take, try **Say it as** without a guarantee of improvement, or record that line yourself. Mood changes apply to new takes and do not alter existing audio.

**Piper** offers smaller language-specific packages for Norwegian, Swedish, Danish, German, Dutch, Finnish and Polish, and alternatives for Spanish, French, Italian and Portuguese. They are about 63 to 77 MB each, and you download only the ones you want. They have open licences (most are CC0, the French and Italian voices are CC BY 4.0). The Norwegian Dialects voice has ten speakers from five parts of Norway, and the German Thorsten voice has emotions such as whisper, sleepy and surprised. Choose them in the list before you add the voice, or later under Sound. Reccut suggests the language the script looks like it is written in. **Kokoro** is about 116 MB and has voices made for English (US and UK), Spanish, French, Italian, Brazilian Portuguese and Hindi. Other script languages are pronounced in that language, but read by a voice made for another language, so they have an accent. Listen to a few voices and pick the one you like.

Kokoro's **Styles** are ready made voices for different moods: dark or bright, cinematic or natural, calm or energetic, female or male. Trailer, Noir and Epic are deep and cinematic, with a little compression and hall. Deep Narrator, Documentary and Storyteller are natural narrators. Clear Guide, Calm Guide and Newsreader suit tutorials and updates. Bright Explainer, Upbeat Host and Fresh are light and lively. Many styles blend two voices into a new one. Filter the list, listen with the effects, and add the one you like. The style's effects are put under Sound for the person, where you can change them.

Under **Voices** you find the 41 voices on their own. Pick a voice from the list. **Listen** plays a short sample, and **Generation speed** below 1 reads slower, which often suits voice over. Each AI voice is added as a person on its own track.

- Press **R** (or **Read line**) to let the voice read the selected line. **Shift R** or **Read Again** makes a new take. **Read All Missing Lines** reads every line without a take, one after another, and R or Esc stops it.
- **Say it as** under the takes is what the voice reads. If it says a name, a number or an abbreviation wrong, write it the way it sounds. The script itself is not changed. Words in [brackets] are never read.
- Takes from an AI voice work like recorded takes: trim, fades, volume, pauses, compare with other people and stitch. They are saved as WAV files in Recordings/Voiceover.
- Change the language, voice and **Mood** (VoxCPM) or **Generation speed** (Kokoro/Piper) under **Sound for** before generating. These settings apply to new takes; generate the lines again to change existing speech. Effects such as **Voice Character** change existing takes immediately without regenerating. AI voices start without effects. Add Studio Voice or other effects if you like.

Kokoro and Piper share a pronunciation add-on (eSpeak NG with all its languages, about 13 MB, which is GPL software), downloaded from npm and checked before use. It is not included in the installer. VoxCPM does not need this add-on. Download, cancel or remove packages in **Settings → AI**. Removing a language keeps the shared VoxCPM model available for other languages; removing the last language offers to remove the model too. The model stays loaded between VoxCPM sentences and jobs, then is released after a minute without work. Generation can be slower than real time, with progress shown per sentence.

## More than one person

Click **Add Person** to add another voice on its own track, with their own takes and their own sound. If the script has roles, the new person gets the next role name. Choose who is recording in **Record as** above the record button, or click a track. In a script with roles, going to a line switches to the person with that name.

- Lines are laid out in script order in shared slots. When two people read the same lines, their takes line up so you can compare them line by line. In a dialogue, the lines interleave as in the script.
- Press **V** to disable the selected clips (or right-click, Disable Clip). They stay in place, are not heard, and **Send to Edit** keeps them as disabled clips. V again turns them back on. **Shift V** does the opposite: every other clip is disabled. Press it again to turn them back on.
- On each track: **mute** disables all clips on that track, like selecting them and pressing V. The button lights up while the track is muted. Their positions, lengths and pauses stay the same, including the room tone. **Send to Edit** keeps them as disabled clips. **S** (solo) activates only this person's track without moving any clips. Mute and solo also work during playback without stopping the playhead. The **eye** hides the track and **X** removes the person from the studio (the files stay in the Media browser). Double click the name to rename.
- Choices, deletes and adjustments are per person. Stitching puts each person on their own track.

## The studio timeline

At the bottom of the studio, the takes you keep are laid out in script order, the way they will be stitched. **Space** plays from the yellow line when the pointer is over the timeline, or from the playhead otherwise. Click the ruler or an empty spot to move the playhead, and drag to scrub. Hover to skim, pinch or Cmd/Ctrl scroll to zoom, and drag the top edge of the timeline to make it taller.

The timeline toolbar has the same three tools and shortcuts as Edit: the **magnet** toggles Snapping (**N**) to clip edges and the playhead, **Skimming** (**S**) toggles the yellow line that follows the pointer, and the **headphones** toggle Audio skimming (**Shift S**). Audio skimming is available while Skimming is on. These switches share their settings with Edit. Snapping works when moving or trimming clips, adjusting pauses, placing the playhead and cutting. Skimming pauses during playback and recording. With **Playback from skimmer** enabled in Settings, Space starts at the yellow line; otherwise it starts at the playhead.

With the select tool (**A**), drag a clip sideways to move it and all the clips after it. The new pause is filled with the selected room tone when **Room tone in pauses** is on. You can move the first clip too, to leave room tone before the voice starts. Drag the end of an existing pause to make it shorter or longer.

Right click a clip for **Fade In**, **Fade Out**, **Split Here** and **Delete**. The left panel has two collapsible groups, **Templates** first and **Effects** below, with icons and search. Click a group heading to collapse or expand it, or scroll down through both groups. The studio remembers which groups are open. Point at a card for its description. Drag an effect or template onto a track or one of its clips to apply it to the whole person track, including its room tone. You can also right click a card and choose **Add to track**. Drop a fade onto a clip for that clip, or onto the track header or an empty spot on the track for all its clips. Adjust the track effects under **Sound** in the right panel. Click the track header to choose the track that receives effects when you click a card. Use the left and right panel icons in the top bar to show or hide each panel; the studio remembers your choices.

Press **B** for the cut tool, shown as scissors in both Edit and Voice Over Studio. The scissors pointer and the cut line show where the split will land. Click to make two separate clips, each with its own trim, volume, volume keyframes and fades. Press **A** or Esc to return to selecting, then click a piece to edit or move it independently. Delete removes only the selected clip and closes up the following material. The original recording stays in the take list, and each cut can be undone on its own. The yellow line in each clip is its volume: drag it, or Option/Alt click to add keyframes, like in Edit. **Trim to Voice** finds where the voice starts and ends in every clip. **AI Clean Voice** under Sound removes steady noise from the takes and their room tone, and the waveforms show the result.

Click a clip or a piece of room tone to select it, Shift or Cmd/Ctrl click to select more, or Cmd/Ctrl A to select everything. Delete removes the selected material; **Restore Deleted** brings it back. Cmd/Ctrl Z undoes changes, and Shift Cmd/Ctrl Z redoes them. A whole drag is one undo step. The studio keeps its own undo history, separate from Edit.

Click a clip to select it. The script jumps to its line.

- Drag the **yellow edges** to trim the start or the end. The clips after it move along.
- Drag the **round handles** at the top to fade in and out.
- The toolbar under the timeline always stays in place. With no clip selected, its fields are empty and disabled. Select a clip to adjust **Volume**, **Fade in**, **Fade out**, **Pause after**, and exact **Start** and **End**. The yellow line, clip badge and Volume field show the combined clip and track volume, including changes under Sound. Changing the toolbar volume adjusts only that clip. With keyframes, the field follows the playhead and adjusts the whole volume curve; the diamond button removes the keyframes while keeping the current level. **Normalize** sets the combined peak to -3 dB.
- **Delete** (or Backspace) removes the clip from the timeline. The takes are kept, the line is crossed out in the script, and clicking **deleted** on the line or **Restore Deleted** brings it back. Recording a new take of the line also brings it back.
- Double click a clip to hear only that clip.

Everything you adjust here goes with the clips when you stitch.

## Space between clips

**Pauses** above the studio timeline sets the default space between clips: **after a sentence** in the same paragraph, **after a paragraph** and **before a section** (a new heading or scene). The script decides which one is used. The same settings are in **Settings → Editing → Voice Over Studio**, together with the air kept before and after the voice when a take is trimmed.

To change the space after one clip, select it and change **Pause after**. **Default** takes it back to the default, and **Use for all** makes that pause the new default for all pauses of the same kind. **Clear own pauses** in Pauses takes every clip back to the defaults.

## Stitch to the timeline

**Send to Edit** (Cmd or Ctrl and Return in the studio) stitches the chosen takes in script order, with room tone in the pauses, at the playhead or at the end, and opens Edit so you can keep working. The pause after each line follows the script: a short pause after a sentence, a longer one after a paragraph and the longest before a new section. Change the pauses under **Stitch**.

- Voice takes go on one audio track under the picture, grouped so they move together, with room tone in the pauses.
- Talking head takes go above all other video tracks, or on V1 when there is room for them. Existing clips keep their timing. Audio-only takes stay on audio tracks, even when the same person also has video takes. With one person and only video takes, the clips are cut back to back and the pause uses the take's own sound.

Turn on **Subtitles** (next to Send to Edit, or **Subtitles from the script** under Stitch) to also get subtitles with the text from the script, timed to where each clip lands. Long lines are split into readable pieces. Fix them in the Captions tab like any other captions. After retakes, press **Send to Edit** again. The clips from the last stitch are replaced, so the timeline always has the best takes. The takes are also in the Media browser, named after the line, so you can use them by hand.

The script is added to the project story, so the AI Agent can use it to match the takes to the script.
`,
    see: ['audio', 'audio-effects', 'recording'],
  },
  {
    id: 'audio-effects',
    section: 'Audio',
    title: 'Audio Effects and Repair',
    summary: 'Clean up voices, remove noise and hum, equalize, and add reverb, distortion and lo-fi effects.',
    keywords: 'audio effects repair fix enhance noise reduction hum removal de-esser equalizer eq compressor limiter reverb echo distortion lo-fi bitcrusher telephone radio robot underwater templates presets',
    body: `
Open the **Audio Effects** browser ({{key:browser:audio}}). Click an effect or a template to add it to the selected clips, or drag it onto a clip. The effects are heard right away when you play, and the export sounds exactly the same.

**A deeper voice**: the Voice templates **Warm Narrator**, **Deep Voice** and **Trailer Voice** use **Voice Character**, which adds depth, presence, density and warmth in one effect. It sounds more natural than lowering the pitch. **Pitch** is still available as a separate effect for bigger changes.

## Templates

Templates are ready made chains of effects that you can adjust afterwards.

- **Fix and Enhance**: Studio Voice (the default in the Voice Over Studio), Voice Clean Up ({{key:audio:cleanup}}), Podcast Voice, Reduce Noise, Remove Hum (50 or 60 Hz), Remove Rumble, Even Out Levels, Broadcast Loud and Quiet Pauses.
- **Space**: Small Room, Concert Hall, Cathedral, Canyon Echo, Slapback and Far Away.
- **Creative and Lo-fi**: Telephone, Walkie-Talkie, Old Radio, Megaphone, Lo-fi Tape, Vinyl Record, 8-bit, Distorted, Blown Speaker, Robot, Alien, Underwater, Dreamy, Jet Flanger and Pulse.

## Effects

- **Repair**: High Pass (rumble and wind), Hum Removal, Noise Reduction, Noise Gate, De-esser, Auto Level and Channels (left only, right only, swap or mono).
- **EQ**: a 10 band Equalizer with a curve and presets such as Voice Boost, Podcast, Bass Boost and Clear Up Muddy, Low Pass and Band Pass.
- **Dynamics**: Compressor, Limiter, Gain, and Pan and Width.
- **Space**: Reverb and Echo (with ping pong).
- **Creative and Lo-fi**: Distortion (Warm, Hard or Fuzz), Bitcrusher, Lo-fi Tape (wobble, hiss, crackle), Chorus, Flanger, Tremolo and Robot.

## Adjust the effects

The effects on a clip are listed under **Audio Effects** in the Audio tab of the inspector ({{key:inspector:audio}}). They work from top to bottom. Switch an effect on or off to compare, move it up or down, or remove it. You can also add effects and templates from the two menus at the top.

**Noise Reduction** learns the steady background noise in the pauses, so it works best on speech. It takes a second to learn when the clip starts. A constant tone or hum is treated as noise, so for those use Hum Removal or the Equalizer instead.

To use the same effects on other clips, see Copying Effects Between Clips.
`,
    see: ['audio', 'paste-attributes'],
  },
  {
    id: 'paste-attributes',
    section: 'Editing',
    title: 'Copying Effects Between Clips',
    summary: 'Paste Effects and Paste Attributes, like in Final Cut Pro.',
    keywords: 'copy paste effects attributes same look settings apply to other clips remove effects',
    body: `
Select the clip that has the effects you want and copy it ({{key:copy}}). Then select one or more other clips and:

- **Paste Effects** ({{key:pasteEffects}}) pastes everything: video effects, color, transform, crop, masks, stabilization, volume and audio effects.
- **Paste Attributes** ({{key:pasteAttributes}}) opens a window where you tick exactly what to paste, divided into video and audio attributes. Attributes that were not changed on the copied clip are greyed out. Your choices are remembered.

Keyframes come along. **Maintain Timing** keeps them at the same time from the start of the clip, and **Stretch to Fit** stretches them to the length of the clip you paste into.

To keep a look for later, choose **Save to Brand** and tick the parts to keep. The effect preset is then in the Brand tab in every project.

A pasted attribute replaces what the clip had. Use **Remove Effects** ({{key:removeEffects}}) to remove effects, audio effects and masks, or **Remove Attributes** ({{key:removeAttributes}}) to choose what to reset. All of these are also in the Edit menu and when you right click a clip.
`,
    see: ['effects', 'audio-effects', 'brand'],
  },
  {
    id: 'audio',
    section: 'Audio',
    title: 'Audio Editing',
    summary: 'Volume, fades, components, J and L cuts, detach and solo.',
    keywords: 'audio volume fade expand detach solo components j cut l cut',
    body: `
![The Audio inspector with levels, volume, fades and effects for the demo audio track.](audio.jpg)

- Drag the yellow volume line on a clip, or use {{key:volumeUp}} and {{key:volumeDown}}. The waveform grows or shrinks with the level. Option (Alt) click the line once to add a volume keyframe.
- Clip volume starts at **0 dB**. The clip shows its level, and hovering or dragging the volume line or a volume point shows the exact dB value next to the pointer. Positive values boost the level; negative values reduce it.
- With just two volume keyframes, drag the yellow line between them up or down. Reccut adds two inner points and adjusts those, keeping the level before the first original point and after the second unchanged. Transitions are up to 0.1 seconds long, shorter for closely spaced points. Drag the middle segment again to refine its level without adding more points. This works in Edit and Voice Over Studio and needs no add-on or model download.
- **Settings → Editing → Timeline → Auto-add volume keyframes** is on by default. Turn it off to move the two original points together instead. With an existing envelope of four or more points, dragging a segment continues to move its two endpoints. Drag a single volume point to adjust it; right click it to choose easing or delete it in Edit.
- In Edit, **Clip → Lower Volume Between Keyframes 1 dB** and **Raise Volume Between Keyframes 1 dB** adjust the segment under the playhead on selected clips. They follow the same setting and are available in Quick Search and to the AI agent.
- Drag the fade handles at the top corners of the audio to fade in and out.
- **Expand Audio** ({{key:expandAudio}}) shows the audio below the video. Drag its edges past the video for J and L cuts.
- The **Levels** at the top of the Audio tab show the waveform of the clip with its peak and average level. Red means the audio clips (goes over 0 dBFS). Audio Format shows the codec, sample rate and channels of the file.
- **Stereo or mono**: in the Audio tab, **Channels** sets each audio source in a clip to Stereo or Mono. Mono mixes all channels in the source and plays them equally on both sides, also in the export.
- **Audio components**: a clip can have several audio tracks, for example the camera microphone and synchronized audio from a recorder. Switch them on and off in the Audio tab, in the right click menu, or by clicking one in the expanded audio and pressing {{key:toggleEnabled}}. A track that is off is kept, greyed out.
- **Detach Audio** ({{key:detachAudio}}) turns the audio into separate clips.
- **Solo** ({{key:solo}}) plays only the selected clips.
`,
    see: ['sync', 'enable', 'transitions', 'ducking'],
  },
  {
    id: 'beat-grid',
    section: 'Audio',
    title: 'Cutting to the Beat',
    summary: 'Mark a track as music, and the beats and bars of the song appear as a grid you can snap edits to.',
    keywords: 'beat detection beat grid music bpm tempo bars rhythm snap cut to the beat montage downbeat music track',
    body: `
Beat Detection finds the beats in a music clip and shows them as a grid behind the timeline, so you can see where to cut. With snapping on, edit points land exactly on the beat.

![A 100 BPM music track marked as music. Solid blue lines mark the start of each bar and dashed lines the other beats. The video cuts fall on the bar lines.](beat-grid.jpg)

## Mark a track as music

Click the music note in the header of an audio track. The note lights up, and Reccut listens to every music clip on that track in the background. The task list shows **Detecting beats in** and the name of the song while it works. It takes a few seconds per song and is done only once: the result is saved with the project and in Reccut's cache, so the grid is there at once the next time, also in other projects that use the same file.

Click the note again to turn the track back into an ordinary audio track. The grid disappears; nothing is deleted.

## Read the grid

- A **solid line** marks the start of a bar, the first beat.
- A **dashed line** marks the other beats in the bar.
- The bars are counted in 4/4, the time signature of most pop, rock and electronic music.

The grid follows the music clip: move or trim it, and the lines move with it. When you zoom out, the beat lines are hidden first so the bars stay readable, and when the bars are very close together, the grid is hidden.

Turn the grid off and on with [[run:beatGrid|View → Beat Grid]] or the waveform button next to the snapping button. The setting is remembered.

## Cut to the beat

With [[run:snapping|snapping]] on ({{key:snapping}}), edit points snap to the grid lines while you trim, move clips, use the blade or set a range, just as they snap to markers and other clips. A cut on a solid line falls on the first beat of a bar; for a montage, cut every bar or every second bar. The music clip itself does not snap to its own grid when you move it.

## Limits

- Tempos from 60 to 200 BPM are found. Music that is much slower or faster gets a grid at half or double speed.
- The grid follows small changes in tempo, but music without a steady beat, such as ambient pads or free piano, gives an uneven grid.
- The first beat of the bar is guessed from where the bass is strongest. In music without a clear kick drum, the solid lines can land one beat off. The dashed lines are still on the beat.
- Music in 3/4 or 6/8 is shown in 4/4.
- Clips with a speed ramp or played in reverse do not show a grid. Clips at another constant speed do.

## If the grid does not appear

- Check that the music note is lit in the track header, and that the clip is on that track.
- Check that **View → Beat Grid** is on.
- Zoom in. The grid is hidden when the bars are very close together.
- Look in the task list. If the file is offline or has no sound, it cannot be analyzed.
`,
    see: ['ducking', 'audio'],
  },
  {
    id: 'ducking',
    section: 'Audio',
    title: 'Ducking Music Under Speech',
    summary: 'Lower the music automatically while someone speaks, and bring it back in the pauses.',
    keywords: 'duck ducking auto lower music voice speech dialogue narration background volume keyframes sidechain loudness',
    body: `
Select one or more music clips and choose [[run:duckMusic|Clip → Duck Music Under Speech]], or open the **Ducking** section in the Audio tab and click **Duck Under Speech**.

Reccut listens to all other audio on the timeline: camera sound, microphones, voice over and recordings. Wherever someone speaks, the music fades down, and in the pauses it fades back up. Muted, disabled and soloed clips count as they sound when you play.

The result is ordinary volume keyframes on the music, so you see the dips on the clip, hear them at once and get the same result in the export. Drag a point to adjust a dip, or delete the points you do not want. Undo removes everything in one step. Ducking replaces the volume keyframes the music already had; the level at the start of the clip is the level the music returns to.

- **Lower by**: how far the music goes down while someone speaks. 12 dB is a good start; 18 to 24 dB for quiet narration.
- **Fade down** and **Fade up**: how quickly the music goes down before the speech and comes back after it.
- **Bridge pauses**: pauses shorter than this keep the music down, so it does not pump between words.

The settings are remembered for the next time. Speech is found from the waveforms, so wait until new clips have finished analyzing.
`,
    see: ['audio', 'export'],
  },

  /* Utseende */
  {
    id: 'color',
    section: 'Look',
    title: 'Color Correction',
    summary: 'Light, color and color wheels, calculated in high precision.',
    keywords: 'color correction grade exposure contrast highlights shadows saturation hue selective mixer recolor jacket temperature tint wheels lift gamma gain looks film stock lut emulation kodak fuji black white orthochromatic filter sepia',
    body: `
Select a clip and show Color ({{key:inspector:color}}).

For screen recordings, select the **PiP** clip on V2 to adjust only the camera. **Camera Color** provides simple exposure, contrast, saturation and temperature controls; the looks, light, color and wheels below also apply only to the selected PiP clip. Select the screen clip on V1 to adjust the screen separately. On older recordings that are still a single timeline clip, Camera Color adjusts just the camera and the other color controls apply to both images. Choose **Show PiP on Separate Track** in Recording to separate an older clip.

![Color wheels for shadows, midtones and highlights.](color.jpg)

- **Looks** apply a ready made style in one click.
- **Film Looks** simulate film stocks (Kodak Portra, Ektar, Kodachrome, Fujifilm Velvia, Tri-X, Double-X and more), black and white with colour filters, toned prints and creative styles. **Strength** blends the look with the corrected picture, and can have keyframes. **Orthochromatic** is red-blind black and white film, as in The Lighthouse: skin and lips turn dark, skies turn light. The **red filter** does the opposite: dark skies and smooth, light skin.
- **Light**: exposure, contrast, highlights and shadows.
- **Color**: saturation, temperature (warm or cool) and tint (green or magenta).
- **Color wheels**: drag the dot in Shadows, Midtones or Highlights to tint that part of the picture, and use the slider below to make it lighter or darker. Double click a wheel to reset it.

The correction runs on the graphics card in 16-bit floating point. 10-bit clips keep their smooth gradients, even when you push the shadows. The same calculation is used in the viewer and the export. Every value can have keyframes, and Reset Color sets everything back.

### Adjust individual colors

For more detailed control, add **Advanced Hue / Saturation** from **Effects → Color correction**. Basic Saturation stays in Color; the advanced effect has independent controls for Reds, Oranges, Yellows, Greens, Aquas, Blues, Purples and Magentas. The effect starts neutral.

Select a color swatch, then change **Saturation** (−100% to +100%) or **Hue shift** (−180° to +180°). For example, choose Reds to change a red jacket to another color. Lightness, neutral grays and transparency are preserved. The ranges have soft edges and are measured from the original colors entering this effect, so a red shifted to blue is not adjusted again by the same instance’s Blues controls.

![Advanced Hue / Saturation with Greens shifted −75°. The green trees by the waterfall turn autumn orange; the water and rocks keep their colors.](effects-hue-saturation.jpg)

Under **Refine color range**, use **Target hue** to select a particular source shade and **Range width** to narrow or widen the selection. **Strength** blends the whole effect. All numeric controls support keyframes, and **Reset this range** clears that range’s adjustments and animation. Toggle the effect off to compare.

Every matching color is affected, including other red objects. To isolate an object spatially, put the effect on an adjustment layer and add a mask. Preview and export use the same effect stack, before the basic Color correction. Reset Color does not remove the advanced effect; reset or remove it in Effects.
`,
    see: ['hdr', 'effects'],
  },

  /* Eksport */
  {
    id: 'export',
    section: 'Export',
    title: 'Exporting',
    summary: 'Use Easy Export for presets, the Export room for more options, or Export Frame for a still image.',
    body: `
Choose **File → Easy Export** ({{key:export}}) to open the simple project export dialog. Choose a preset, file name, destination, format, resolution and frame rate, then click **Export**. The file name starts as the name of the open sequence, so each sequence in a project gets its own file. A project with a single, unrenamed sequence uses the project name. **More Options** opens the Export room.

Click **Export Project** in the Edit room to open the current project in the Export room. It starts with MP4 (H.264), high quality, and the sequence’s size and frame rate. A marked timeline range is carried over. Review the settings, then click **Export Project** in the Export room to start the job. **View → Export Room** ({{key:roomExport}}) opens the room with your current settings.

You can also drop video or audio files into Export to convert them without putting them on the editing timeline. Choose a preset or your own settings, then convert one file or use **Convert All** to add the imported files to the queue.

![The Export room with format, size, crop and captions.](exportroom.jpg)

- Formats include MP4 (H.264, HEVC), MOV, ProRes, WebM, MKV, animated GIF and audio only.
- Choose a preset, or set the size, frame rate, quality or bit rate yourself.
- The preview shows the whole source, with the part that will be exported highlighted in blue on the scrubber. Drag the In and Out handles on the scrubber to change it, or use **Range** in the settings. Dragging a handle when no range is set creates one.
- Crop to another aspect ratio, for example 9:16 for Shorts, and move the crop in the preview.
- Captions can be burned in, embedded or saved as SRT or WebVTT.
- **Loudness** makes the sound as loud as the platform expects: −14 LUFS for YouTube, TikTok and Spotify, −16 LUFS for podcasts, −23 LUFS for broadcast (EBU R128) or −24 LKFS for US broadcast. The whole mix is measured, raised or lowered, and a limiter keeps the peaks under −1 dBFS. The **YouTube and Web** preset uses −14 LUFS, and **Master** leaves the level as it is. The timeline is not changed.

Exports are saved in the Exports folder of the project by default, and run in the background so you can keep working. When you choose another folder with **Save to**, Reccut remembers it for that project, in Easy Export, the Export room, Export Frame and design exports. Another project starts in the default folder from **Settings › Export** until you choose a folder for it.

If a file with the same name already exists, Reccut asks before exporting. **Replace** overwrites the old file, but only when the new export has finished, so a canceled or failed export leaves the old file unchanged. **Keep Both** saves the new export with a number added to its name, for example *My Video 2.mp4*. **Cancel** does not start the export. If the same file name is already in the export queue, you can only keep both.

Cancel an export with the cross in the export queue. The job stops, is marked **Canceled** with a red cross, and the next job in the queue starts. A canceled or failed export does not leave a half-finished file behind.
`,
    keywords: 'export render share format mp4 mov prores gif audio crop size loudness lufs normalize normalise ebu r128 youtube podcast replace overwrite existing file same name keep both cancel canceled queue',
    see: ['export-frame', 'captions', 'range'],
  },
  {
    id: 'export-frame',
    section: 'Export',
    title: 'Export a frame',
    summary: 'Save the timeline image at the playhead as PNG, JPEG or WebP, with optional transparency.',
    keywords: 'export frame still image picture screenshot snapshot png jpeg jpg webp alpha transparent transparency mask chroma key resolution',
    body: `
Move the timeline playhead to the image you want, then choose **File → Export Frame…** ({{key:exportFrame}}). Playback pauses and the current sequence and position are captured for this export.

Choose **PNG**, **JPEG** or **WebP**, and enter the width and height in pixels. **Keep sequence aspect ratio** links the dimensions. Turn it off to set each dimension yourself; the picture fits inside that size without stretching. Still images can use exact, odd dimensions, from 1 to 8192 pixels per side.

Choose a folder with **Save to**, then click **Export Frame…** to choose the final file name and location. The full quality image renders in the background from the original media, including visible layers, titles, captions, color, effects, cropping, masks and chroma key.

Enable **Include alpha channel** with PNG or WebP to keep empty and removed areas transparent, including soft mask and key edges. Visible layers underneath are still included: disable or remove a background layer if you want transparency there. With alpha off, empty areas are black. JPEG cannot store transparency; choose PNG or WebP for alpha.

At the end of the timeline, Export Frame saves the last frame. A marked In/Out range does not change which frame is exported. When it is ready, use the notification to open the image or reveal it in its folder.
`,
    see: ['export', 'masks', 'effects'],
  },

  /* Referanse */
  {
    id: 'preferences',
    section: 'Reference',
    title: 'Settings',
    summary: 'Defaults for editing, playback, import, audio and export, and your own keyboard shortcuts.',
    keywords: 'settings preferences options defaults keyboard shortcuts command editor customize screenshot screen capture hidden invisible window behind',
    body: `
Open Settings with {{key:prefs}}. The icons at the top switch between the parts, like in Final Cut Pro. Every change is saved right away.

- **General**: where new projects are created, whether the last project opens at startup, including Reccut in screenshots and screen recordings, looking for missing media, and Reset All Settings.
- **Editing**: default lengths of transitions, crossfades, stills, titles and freeze frames, snapping, and moving the playhead to the end of added clips.
- **Playback**: skimming, viewer quality (better performance draws the viewer at half resolution), loop playback and keeping the pitch at other speeds.
- **Import**: copy files into the project or leave them in place, create optimized media, and analyze video for stabilization.
- **Audio**: how Auto Sync Audio groups audio and switches off the camera audio.
- **Export**: whether exports go to the project's Exports folder or another folder. A folder chosen with **Save to** while exporting is remembered for that project and is used instead.
- **AI**: provider, API key, model, image support and local-server connections.
- **Plugins**: open tools, configure defaults, share and remove plugins, and set up Higgsfield.

## Include Reccut in screenshots

Open **Settings → General → Screen Capture** and leave **Include Reccut in screenshots and screen recordings** on. This is the default, including after upgrading from the older hidden default. The same switch is available under **Record → Recording**. Changes apply immediately and are saved.

If you turn it off, supported capture tools show the windows behind Reccut instead. Turn it back on if Reccut is missing from your screenshots.

![General settings.](settings.jpg)

## Keyboard shortcuts

Under **Keyboard** you can change the shortcut of any command:

- Search for a command or a key, or pick a menu on the left.
- Click the shortcut and press the new keys. Esc cancels.
- If the keys are already used, Reccut says by which command, and you choose whether to move them.
- The × removes a shortcut, and the arrow brings back the default. Changed only shows what you have changed, and Reset All goes back to the defaults.
- Export saves your shortcuts to a file, and Import loads them, for example on another computer.

Record, Edit, Export and Design each have their own shortcuts, and the menu bar changes with the room. A key only works in the room you are in, so the same key can do different things in Edit and Design. Project, room, Settings and Help commands work everywhere. The recording keys are set under Shortcuts in Record.

The menus, the Keyboard Shortcuts list ({{key:shortcuts}}) and Quick Search always show your own shortcuts.

![The keyboard shortcut editor.](keyboard.jpg)

[[run:prefs|Open Settings]]
`,
    see: ['shortcuts', 'search'],
  },
  { id: 'shortcuts', section: 'Reference', title: 'Keyboard Shortcuts', summary: 'Every shortcut in Reccut, grouped by menu.', keywords: 'keys keyboard hotkeys', body: 'On macOS, Cmd is ⌘, Option is ⌥, Control is ⌃ and Shift is ⇧. Windows uses Ctrl where a command uses Cmd, and Alt where it uses Option, except for commands with their own platform bindings. This list shows the actual binding on this computer, including custom shortcuts. Change them in Settings → Keyboard. Hold Tab while dragging in the timeline for Override Connections.', see: ['preferences', 'command-reference'] },
  {
    id: 'video-scopes',
    section: 'Look',
    title: 'Video Scopes',
    summary: 'Measure the displayed image with luma and RGB waveforms, RGB parade, histogram and vectorscope.',
    keywords: 'scopes spectrogram luminance luma rgb parade waveform histogram vectorscope skin tone exposure color',
    body: `
Open **View → Video Scopes** ({{key:toggleVideoScopes}}), or click the scope icon beside the viewer's playback controls. Scopes are optional and off by default. They follow the image displayed in the viewer after grading, LUTs, effects and compositing.

Choose **Four scopes** or one larger view:

- **Luma waveform**: brightness from 0 to 100%, preserving the image's left-to-right position.
- **RGB waveform**: the three color channels overlaid at the same image positions.
- **RGB parade**: separate red, green and blue waveforms for comparing channel levels and color casts.
- **Histogram**: the number of pixels at each RGB and luma code value from 0 to 255. The pale trace is luma.
- **Vectorscope**: hue direction and chroma strength around a neutral center, with 75% color-bar targets and an optional approximate skin-hue guide.

**Gain** changes trace brightness only. **Log** switches the histogram between logarithmic and linear counts. **Hold** freezes the scopes without pausing the video. Resume to follow the viewer again. Drag the panel's lower-right corner to resize it. Close with the cross or the same menu command. Your layout and display settings are remembered.

The scopes read a sampled **8-bit SDR viewer signal**, not raw camera data or HDR luminance in nits. LOG and HDR sources are measured after their conversion to the viewer. Luma uses Rec.709 coefficients. The skin guide is a reference direction, not a target for every skin tone or light source.

**RGB at 255** is the fraction of sampled pixels with at least one channel at the upper code value. It does not by itself prove overexposure in the original source. Sampling and reduced preview resolution can miss small details or short peaks.

Scopes update up to eight times per second, reuse unchanged frames, and stop sampling when held or hidden. Closing the panel removes its sampler. Scopes and guide labels do not appear in exports. They are hidden during full-screen playback.

[[run:toggleVideoScopes|Show or Hide Video Scopes]]
`,
    see: ['color', 'hdr', 'playback'],
  },
  ...WORKFLOWS,
  ...CATALOG_ARTICLES,
];
