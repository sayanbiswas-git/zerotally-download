const SCENARIOS = {
  intra_sale: {
    party: "Acme Trading Co.",
    supply: "West Bengal → West Bengal",
    amount: "₹10,000.00 · 18%",
    totalDr: "11,800.00",
    totalCr: "11,800.00",
    note: "Intra-state sale splits GST equally into Output CGST and Output SGST with a New Ref bill allocation.",
    rows: [
      { ledger: "Acme Trading Co.", group: "Sundry Debtors", dr: "11,800.00", cr: "" },
      { ledger: "Sales", group: "Sales Accounts", dr: "", cr: "10,000.00" },
      { ledger: "Output CGST", group: "Duties & Taxes", dr: "", cr: "900.00" },
      { ledger: "Output SGST", group: "Duties & Taxes", dr: "", cr: "900.00" },
    ],
    xml: `<VOUCHER REMOTEID="6f2f6a3c-4e82-51bc-9d2a-8c3e1f4d9a12" VCHTYPE="Sales" ACTION="Create" OBJVIEW="Accounting Voucher View">
  <DATE>20261226</DATE>
  <EFFECTIVEDATE>20261226</EFFECTIVEDATE>
  <VOUCHERTYPENAME>Sales</VOUCHERTYPENAME>
  <VOUCHERNUMBER>INV-2026-042</VOUCHERNUMBER>
  <PARTYLEDGERNAME>Acme Trading Co.</PARTYLEDGERNAME>
  <STATENAME>West Bengal</STATENAME>
  <PLACEOFSUPPLY>West Bengal</PLACEOFSUPPLY>
  <COUNTRYOFRESIDENCE>India</COUNTRYOFRESIDENCE>
  <GSTREGISTRATIONTYPE>Unregistered/Consumer</GSTREGISTRATIONTYPE>
  <ALLLEDGERENTRIES.LIST>
    <LEDGERNAME>Acme Trading Co.</LEDGERNAME>
    <ISDEEMEDPOSITIVE>Yes</ISDEEMEDPOSITIVE>
    <AMOUNT>-11800.00</AMOUNT>
    <BILLALLOCATIONS.LIST>
      <NAME>INV-2026-042</NAME>
      <BILLTYPE>New Ref</BILLTYPE>
      <AMOUNT>-11800.00</AMOUNT>
    </BILLALLOCATIONS.LIST>
  </ALLLEDGERENTRIES.LIST>
  <!-- Sales 10000.00 + Output CGST 900.00 + Output SGST 900.00 -->
</VOUCHER>`,
  },
  inter_purchase: {
    party: "Maharashtra Mart",
    supply: "Maharashtra → West Bengal",
    amount: "₹25,000.00 · 18%",
    totalDr: "29,500.00",
    totalCr: "29,500.00",
    note: "Inter-state purchase automatically routes tax to Input IGST, tracked as an ITC Asset on your Balance Sheet.",
    rows: [
      { ledger: "Purchases", group: "Purchase Accounts", dr: "25,000.00", cr: "" },
      { ledger: "Input IGST", group: "Duties & Taxes (Asset)", dr: "4,500.00", cr: "" },
      { ledger: "Maharashtra Mart", group: "Sundry Creditors", dr: "", cr: "29,500.00" },
    ],
    xml: `<VOUCHER REMOTEID="1a94d8c0-74be-5f09-a641-29a7ef5c0121" VCHTYPE="Purchase" ACTION="Create" OBJVIEW="Accounting Voucher View">
  <DATE>20261226</DATE>
  <EFFECTIVEDATE>20261226</EFFECTIVEDATE>
  <VOUCHERTYPENAME>Purchase</VOUCHERTYPENAME>
  <PARTYLEDGERNAME>Maharashtra Mart</PARTYLEDGERNAME>
  <STATENAME>Maharashtra</STATENAME>
  <PLACEOFSUPPLY>Maharashtra</PLACEOFSUPPLY>
  <GSTREGISTRATIONTYPE>Regular</GSTREGISTRATIONTYPE>
  <PARTYGSTIN>27AABCU9603R1ZM</PARTYGSTIN>
  <ALLLEDGERENTRIES.LIST>
    <LEDGERNAME>Input IGST</LEDGERNAME>
    <ISDEEMEDPOSITIVE>Yes</ISDEEMEDPOSITIVE>
    <AMOUNT>-4500.00</AMOUNT>
  </ALLLEDGERENTRIES.LIST>
  <!-- Purchases -25000.00 + Maharashtra Mart 29500.00 -->
</VOUCHER>`,
  },
  advance_receipt: {
    party: "Aarav Sharma",
    supply: "HDFC Bank · Advance",
    amount: "₹5,000.00 · No GST",
    totalDr: "5,000.00",
    totalCr: "5,000.00",
    note: "Advances post directly to the unified party ledger with BILLTYPE=Advance instead of splitting into a separate ledger.",
    rows: [
      { ledger: "HDFC Bank", group: "Bank Accounts", dr: "5,000.00", cr: "" },
      { ledger: "Aarav Sharma", group: "Sundry Debtors", dr: "", cr: "5,000.00" },
    ],
    xml: `<VOUCHER REMOTEID="c8e35b12-901a-53fa-b107-4b65c0f3f890" VCHTYPE="Receipt" ACTION="Create" OBJVIEW="Accounting Voucher View">
  <DATE>20261226</DATE>
  <VOUCHERTYPENAME>Receipt</VOUCHERTYPENAME>
  <PARTYLEDGERNAME>Aarav Sharma</PARTYLEDGERNAME>
  <ALLLEDGERENTRIES.LIST>
    <LEDGERNAME>HDFC Bank</LEDGERNAME>
    <ISDEEMEDPOSITIVE>Yes</ISDEEMEDPOSITIVE>
    <AMOUNT>-5000.00</AMOUNT>
  </ALLLEDGERENTRIES.LIST>
  <ALLLEDGERENTRIES.LIST>
    <LEDGERNAME>Aarav Sharma</LEDGERNAME>
    <ISDEEMEDPOSITIVE>No</ISDEEMEDPOSITIVE>
    <AMOUNT>5000.00</AMOUNT>
    <BILLALLOCATIONS.LIST>
      <NAME>ADV-20261226-01</NAME>
      <BILLTYPE>Advance</BILLTYPE>
      <AMOUNT>5000.00</AMOUNT>
    </BILLALLOCATIONS.LIST>
  </ALLLEDGERENTRIES.LIST>
</VOUCHER>`,
  },
  credit_note: {
    party: "Acme Trading Co.",
    supply: "Agst Ref INV-2026-042",
    amount: "₹2,000.00 · 18%",
    totalDr: "2,360.00",
    totalCr: "2,360.00",
    note: "Sales return reverses Output CGST/SGST and reduces the open receivable balance tied to INV-2026-042.",
    rows: [
      { ledger: "Sales", group: "Sales Accounts", dr: "2,000.00", cr: "" },
      { ledger: "Output CGST", group: "Duties & Taxes", dr: "180.00", cr: "" },
      { ledger: "Output SGST", group: "Duties & Taxes", dr: "180.00", cr: "" },
      { ledger: "Acme Trading Co.", group: "Sundry Debtors", dr: "", cr: "2,360.00" },
    ],
    xml: `<VOUCHER REMOTEID="92d71f40-310c-5ab7-8a1e-f14d94ce8831" VCHTYPE="Credit Note" ACTION="Create" OBJVIEW="Accounting Voucher View">
  <DATE>20261226</DATE>
  <VOUCHERTYPENAME>Credit Note</VOUCHERTYPENAME>
  <PARTYLEDGERNAME>Acme Trading Co.</PARTYLEDGERNAME>
  <ALLLEDGERENTRIES.LIST>
    <LEDGERNAME>Acme Trading Co.</LEDGERNAME>
    <ISDEEMEDPOSITIVE>No</ISDEEMEDPOSITIVE>
    <AMOUNT>2360.00</AMOUNT>
    <BILLALLOCATIONS.LIST>
      <NAME>INV-2026-042</NAME>
      <BILLTYPE>Agst Ref</BILLTYPE>
      <AMOUNT>2360.00</AMOUNT>
    </BILLALLOCATIONS.LIST>
  </ALLLEDGERENTRIES.LIST>
  <!-- Reverses Sales -2000.00, Output CGST -180.00, Output SGST -180.00 -->
</VOUCHER>`,
  },
};

function renderScenario(key) {
  const data = SCENARIOS[key] || SCENARIOS.intra_sale;
  document.getElementById("pvParty").textContent = data.party;
  document.getElementById("pvSupply").textContent = data.supply;
  document.getElementById("pvAmount").textContent = data.amount;
  document.getElementById("pvTotalDr").textContent = data.totalDr;
  document.getElementById("pvTotalCr").textContent = data.totalCr;
  document.getElementById("pvNote").textContent = data.note;
  document.getElementById("pvXmlCode").textContent = data.xml;

  const tbody = document.getElementById("pvLedgerRows");
  tbody.innerHTML = data.rows
    .map(
      (r) => `
      <tr>
        <td><strong>${r.ledger}</strong></td>
        <td class="group-cell">${r.group}</td>
        <td class="num dr-val">${r.dr || "—"}</td>
        <td class="num cr-val">${r.cr || "—"}</td>
      </tr>`
    )
    .join("");
}

document.querySelectorAll(".preview-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".preview-tab").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderScenario(btn.dataset.scenario);
  });
});

document.querySelectorAll("[data-pv-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-pv-view]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const isXml = btn.dataset.pvView === "xml";
    document.getElementById("pvLedgerPane").classList.toggle("hidden", isXml);
    document.getElementById("pvXmlPane").classList.toggle("hidden", !isXml);
  });
});

document.getElementById("landingThemeToggle")?.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") || "light";
  const next = cur === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem("zt_theme", next);
  } catch {}
});

/* OS detection & desktop installer links */
function detectOS() {
  const platform = (
    navigator.userAgentData?.platform ||
    navigator.platform ||
    navigator.userAgent ||
    ""
  ).toLowerCase();
  if (platform.includes("win")) return "windows";
  if (platform.includes("mac")) return "macos";
  if (platform.includes("linux") && !platform.includes("android")) return "linux";
  return "web";
}

function setButtonPrimary(el, makePrimary) {
  if (!el) return;
  el.classList.toggle("btn-primary", makePrimary);
  el.classList.toggle("btn-secondary", !makePrimary);
}

const detectedOS = detectOS();
const OS_LABELS = {
  windows: "Get from Microsoft Store",
  macos: "Download for macOS",
  linux: "Download for Linux",
};

function highlightRecommendedOS() {
  document.querySelectorAll(".dl-card").forEach((card) => {
    const isMatch = card.dataset.platform === detectedOS;
    card.classList.toggle("recommended", isMatch);
    const mainBtn = card.querySelector(".dl-actions .btn");
    setButtonPrimary(mainBtn, isMatch);
  });
  const heroBtn = document.getElementById("heroDownloadBtn");
  if (heroBtn && OS_LABELS[detectedOS]) {
    heroBtn.textContent = OS_LABELS[detectedOS];
  }
  const storeUrl =
    typeof window.ZEROTALLY_MICROSOFT_STORE_URL === "string"
      ? window.ZEROTALLY_MICROSOFT_STORE_URL.trim()
      : "";
  if (heroBtn && detectedOS === "windows" && /^https?:\/\//i.test(storeUrl)) {
    heroBtn.setAttribute("href", storeUrl);
    heroBtn.setAttribute("target", "_blank");
    heroBtn.setAttribute("rel", "noopener");
  }
}

let downloadState = { configured: false, urls: {} };

function openDownloadInfoModal(platformName) {
  const modal = document.getElementById("downloadInfoModal");
  const titleEl = document.getElementById("dlModalTitle");
  if (!modal) return;
  if (titleEl) {
    titleEl.textContent = `${platformName} installer not published yet`;
  }
  modal.classList.remove("hidden");
}

function closeDownloadInfoModal() {
  document.getElementById("downloadInfoModal")?.classList.add("hidden");
}

document.getElementById("dlModalCloseBtn")?.addEventListener("click", closeDownloadInfoModal);
document.getElementById("dlModalDismissBtn")?.addEventListener("click", closeDownloadInfoModal);
document.getElementById("downloadInfoModal")?.addEventListener("click", (e) => {
  if (e.target.id === "downloadInfoModal") closeDownloadInfoModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDownloadInfoModal();
});

function bindDownloadButtons() {
  const labels = {
    windows: "Windows Setup (.exe)",
    "windows-portable": "Windows Portable (.exe)",
    macos: "macOS (.dmg)",
    linux: "Linux (.tar.gz)",
  };
  document.querySelectorAll("[data-dl-platform]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const key = link.dataset.dlPlatform;
      if (!downloadState.configured || !downloadState.urls[key]) {
        e.preventDefault();
        openDownloadInfoModal(labels[key] || "Desktop");
      }
    });
  });
}

function applyDownloadConfig(cfg) {
  if (!cfg) return;
  const verEl = document.getElementById("dlVersionText");
  if (verEl && cfg.version) verEl.textContent = cfg.version;

  if (!cfg.configured) return;
  const dl = cfg.downloads || {};
  downloadState = {
    configured: true,
    urls: {
      windows: dl.windows?.url || "",
      "windows-portable": dl.windows?.portable_url || "",
      macos: dl.macos?.url || "",
      linux: dl.linux?.url || "",
    },
  };

  const map = [
    ["dlWindowsSetupLink", downloadState.urls.windows],
    ["dlWindowsPortableLink", downloadState.urls["windows-portable"]],
    ["dlMacosBtn", downloadState.urls.macos],
    ["dlLinuxBtn", downloadState.urls.linux],
  ];
  map.forEach(([id, url]) => {
    const el = document.getElementById(id);
    if (!el || !url) return;
    el.setAttribute("href", url);
    el.setAttribute("download", "");
    el.classList.remove("hidden");
  });

  const checksumsEl = document.getElementById("dlChecksumsLink");
  if (checksumsEl && cfg.checksums_url) {
    checksumsEl.setAttribute("href", cfg.checksums_url);
    checksumsEl.classList.remove("hidden");
  }
}

async function loadDownloadConfig() {
  // Static-hosting override support (e.g., GitHub Pages / Cloudflare Pages).
  if (typeof window.ZEROTALLY_RELEASES_URL === "string" && window.ZEROTALLY_RELEASES_URL.trim()) {
    const base = window.ZEROTALLY_RELEASES_URL.trim().replace(/\/+$/, "");
    if (/^https?:\/\//i.test(base)) {
      applyDownloadConfig({
        version: window.ZEROTALLY_APP_VERSION || "1.0.0",
        configured: true,
        checksums_url: `${base}/SHA256SUMS.txt`,
        downloads: {
          windows: {
            url: `${base}/ZeroTally-Setup.exe`,
            portable_url: `${base}/ZeroTally.exe`,
          },
          macos: { url: `${base}/ZeroTally-macOS.dmg` },
          linux: { url: `${base}/ZeroTally-Linux.tar.gz` },
        },
      });
      return;
    }
  }

  try {
    const res = await fetch("/api/downloads", { cache: "no-store" });
    if (!res.ok) return;
    applyDownloadConfig(await res.json());
  } catch {
    // Running as pure static file without backend API — modal explains release setup.
  }
}

/* Optional PWA install button on the Web App card */
let deferredInstallPrompt = null;
const webInstallBtn = document.getElementById("dlWebInstallBtn");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  webInstallBtn?.classList.remove("hidden");
});

webInstallBtn?.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  try {
    await deferredInstallPrompt.userChoice;
  } catch {}
  deferredInstallPrompt = null;
  webInstallBtn.classList.add("hidden");
});

if (false && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}

highlightRecommendedOS();
bindDownloadButtons();
loadDownloadConfig();
renderScenario("intra_sale");
