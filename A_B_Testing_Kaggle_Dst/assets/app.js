// Embeds the Tableau dashboard and wires up the export buttons.
//
// Uses the Tableau Embedding API v3 (<tableau-viz> web component). The older
// tableau.Viz JavaScript API v2 is deprecated, and its export dialogs stopped
// working reliably in newer browsers.

const VIZ_URL =
    "https://public.tableau.com/views/A-B-Testing/Dashboard3";

const container = document.getElementById("vizContainer");
const status = document.getElementById("vizStatus");
const exportPDFButton = document.getElementById("exportPDF");
const exportImageButton = document.getElementById("exportImage");

let viz;

function setStatus(message) {
    if (status) status.textContent = message;
}

function showFallback() {
    container.innerHTML = `
        <div class="viz-fallback">
            <p>The embedded dashboard could not load.</p>
            <p><a href="${VIZ_URL}" target="_blank" rel="noopener">
                Open it directly on Tableau Public →
            </a></p>
        </div>`;
}

function initViz() {
    viz = document.createElement("tableau-viz");
    viz.setAttribute("src", VIZ_URL);
    viz.setAttribute("toolbar", "bottom");
    viz.setAttribute("hide-tabs", "true");
    // "automatic" lets the viz size itself to the container, which keeps the
    // dashboard usable on narrow screens instead of clipping it.
    viz.setAttribute("device", "desktop");
    viz.style.width = "100%";

    viz.addEventListener("firstinteractive", () => {
        setStatus("Dashboard ready.");
        exportPDFButton.disabled = false;
        exportImageButton.disabled = false;
    });

    viz.addEventListener("vizloaderror", (event) => {
        console.error("Tableau viz failed to load:", event);
        setStatus("");
        showFallback();
    });

    container.replaceChildren(viz);

    // The web component fires no event if the API script itself never loads,
    // so fall back after a reasonable wait.
    setTimeout(() => {
        if (exportPDFButton.disabled) {
            setStatus("");
            showFallback();
        }
    }, 15000);
}

exportPDFButton?.addEventListener("click", async () => {
    try {
        await viz.displayDialogAsync("export-pdf");
    } catch (error) {
        console.error("PDF export failed:", error);
        setStatus("PDF export unavailable — use the dashboard toolbar instead.");
    }
});

exportImageButton?.addEventListener("click", async () => {
    try {
        await viz.displayDialogAsync("export-image");
    } catch (error) {
        console.error("Image export failed:", error);
        setStatus("Image export unavailable — use the dashboard toolbar instead.");
    }
});

if (container) {
    initViz();
}
