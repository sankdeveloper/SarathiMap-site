"use strict";

document.documentElement.classList.add("js");

const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

if (menu && navigation) {
  const closeMenu = () => menu.setAttribute("aria-expanded", "false");
  menu.addEventListener("click", () => {
    menu.setAttribute(
      "aria-expanded",
      String(menu.getAttribute("aria-expanded") !== "true"),
    );
  });
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menu.getAttribute("aria-expanded") === "true"
    ) {
      closeMenu();
      menu.focus();
    }
  });
}

document.querySelectorAll('[role="tablist"]').forEach((tablist) => {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const activateTab = (selectedTab) => {
    tabs.forEach((tab) => {
      const selected = tab === selectedTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute("aria-controls"));
      if (panel) panel.hidden = !selected;
    });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft")
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = tabs.length - 1;
      else return;
      event.preventDefault();
      activateTab(tabs[nextIndex]);
      tabs[nextIndex].focus();
    });
  });
});

document.querySelectorAll('a[href^="#source-"]').forEach((link) => {
  link.addEventListener("click", () => {
    const sources = document.querySelector(".comparison-sources");
    if (sources) sources.open = true;
  });
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

// Metadata is served by this site alongside the APK; no private API or token is used.
const downloadDetails = document.querySelector("[data-download-details]");
if (downloadDetails) {
  fetch(new URL("assets/downloads/latest.json", document.baseURI), {
    cache: "no-cache",
  })
    .then((response) => {
      if (!response.ok) throw new Error("Download metadata is unavailable");
      return response.json();
    })
    .then((metadata) => {
      if (
        typeof metadata.build === "string" &&
        Number.isFinite(metadata.bytes) &&
        metadata.bytes > 0
      ) {
        const size = (metadata.bytes / 1024 / 1024).toFixed(1);
        downloadDetails.textContent = `${metadata.build} · ${size} MB · Signed Android APK`;
      }
      if (
        typeof metadata.sha256 === "string" &&
        /^[0-9a-f]{64}$/i.test(metadata.sha256)
      ) {
        const downloadUrl = new URL(
          "assets/downloads/sarathi-map.apk",
          document.baseURI,
        );
        downloadUrl.searchParams.set("sha256", metadata.sha256);
        document
          .querySelectorAll('a[download="sarathi-map.apk"]')
          .forEach((link) => {
            link.href = downloadUrl.href;
          });
      }
    })
    .catch(() => {
      // The fixed download and alternative download links work without metadata or JavaScript.
    });
}
