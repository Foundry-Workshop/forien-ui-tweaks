import {setting} from "settings";

export default function render() {
  Hooks.on("renderSidebar", (sidebar, _html, _context, _options) => {
    if (setting("autoExpandSidebar")) {
      let tab = setting("defaultTab");
      if (tab === "last")
        tab = setting("lastOpened");

      if (tab) sidebar.changeTab(tab, "primary");

      sidebar.expand();
    }
  });

  let hotbarExpanded;

  Hooks.on("renderHotbar", (hotbar, html, context, options) => {
    if (!setting("collapsibleHotbar")) return;

    if (options.isFirstRender) hotbarExpanded = !setting("hotbarDefaultCollapsed");

    function toggleHotbar(html, button, expanded) {
      hotbarExpanded = expanded;
      button.classList.remove("fa-bars", "fa-caret-left", "fa-caret-right");
      const pointsLeft = expanded === (setting("hotbarPosition") !== "right");
      button.classList.add(`fa-caret-${pointsLeft ? "left" : "right"}`);
      button.dataset.tooltip = `APPLICATION.ACTIONS.${expanded ? "Collapse" : "Expand"}`;
      button.ariaLabel = game.i18n.localize(button.dataset.tooltip);

      const bar = html.querySelector("#action-bar");
      const controls = html.querySelector("#hotbar-controls-right");

      if (expanded) {
        bar.classList.remove("collapsed");
        controls.classList.remove("collapsed");
      } else {
        bar.classList.add("collapsed");
        controls.classList.add("collapsed");
      }
    }

    const button = html.querySelector("[data-action='menu']");
    button.dataset.action = "toggleHotbar";
    toggleHotbar(html, button, hotbarExpanded);

    button.addEventListener("click", () => {
      toggleHotbar(html, button, !hotbarExpanded);
    });
  });

  Hooks.on("renderPlayers", (players, html, _context, _options) => {
    if (!setting("hidePerformance")) return;

    const performanceStats = html.querySelector("#performance-stats");
    performanceStats.classList.add("hidden");
  });

  Hooks.on("renderGamePause", (pause, html, _context, _options) => {
    if (!setting("lowerPauseBanner")) return;

    html.style.top = "calc(72vh - 100px)";
  });
}
