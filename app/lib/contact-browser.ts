type TrackerWindow = Window & {
  acrTracker?: { track?: (event: string, payload: Record<string, unknown>) => void };
};

const timeZoneCodes: Record<string, string> = {
  "Asia/Jakarta": "+62|ID",
  "Asia/Makassar": "+62|ID",
  "Asia/Jayapura": "+62|ID",
  "Asia/Manila": "+63|PH",
  "Europe/London": "+44|GB",
  "Australia/Sydney": "+61|AU",
  "Australia/Melbourne": "+61|AU",
  "Pacific/Auckland": "+64|NZ",
  "Asia/Singapore": "+65|SG",
  "Asia/Kolkata": "+91|IN",
  "Asia/Dubai": "+971|AE",
};

function countrySelect(form: HTMLFormElement | null) {
  return form?.querySelector<HTMLSelectElement>('select[aria-label="Country code"]');
}

function updateReferral(form: HTMLFormElement) {
  const referral = form.querySelector<HTMLSelectElement>('select[name="referral"]');
  const existing = form.querySelector<HTMLInputElement>('input[name="referralSpecify"]');
  if (referral?.value !== "Other") {
    existing?.closest("label")?.remove();
    return;
  }
  if (existing) return;
  const label = document.createElement("label");
  const input = document.createElement("input");
  label.textContent = "Please Specify *";
  input.name = "referralSpecify";
  input.required = true;
  label.append(input);
  form.querySelector('.sa-error, button[type="submit"]')?.before(label);
}

export function mountContactForm(form: HTMLFormElement, endpoint: string, encoding: "json" | "form", deferCountry = false) {
  let pending = false;
  let countryInitialized = false;
  const initializeCountry = () => {
    if (countryInitialized) return;
    countryInitialized = true;
    const select = countrySelect(form);
    if (select?.value !== "+1|US") return;
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (timeZoneCodes[zone]) select.value = timeZoneCodes[zone];
  };
  // Time-zone resolution can initialize ICU on a cold browser. The phone
  // selector is below the first viewport on mobile, so initialize its default
  // as it becomes visible, or before the user first interacts with the form.
  const select = countrySelect(form);
  const countryObserver = deferCountry && select && typeof IntersectionObserver !== "undefined"
    ? new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        countryObserver?.disconnect();
        initializeCountry();
      }
    })
    : undefined;
  if (countryObserver && select) countryObserver.observe(select);
  const countryTimer = deferCountry && !countryObserver ? afterContactPaint(initializeCountry) : undefined;
  if (!deferCountry) initializeCountry();
  form.addEventListener("focusin", initializeCountry, { once: true });

  function change(event: Event) {
    if (event.target === select) countryInitialized = true;
    if (event.target instanceof HTMLSelectElement && event.target.name === "referral") {
      updateReferral(form);
    }
  }

  updateReferral(form);
  form.addEventListener("change", change);

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    if (pending) return;
    initializeCountry();
    updateReferral(form);
    if (!form.reportValidity()) return;
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (!button) return;
    const data = new FormData(form);
    if (String(data.get("website_url") || "").trim()) return;
    const firstName = String(data.get("firstName") || "").trim();
    const lastName = String(data.get("lastName") || "").trim();
    const code = countrySelect(form)?.value.split("|")[0] || "+1";
    const phone = `${code} ${String(data.get("phoneLocal") || "").trim()}`.trim();
    const payload: Record<string, string> = {
      firstName,
      lastName,
      name: `${firstName} ${lastName}`.trim(),
      fullName: `${firstName} ${lastName}`.trim(),
      email: String(data.get("email") || ""),
      businessEmail: String(data.get("email") || ""),
      phone,
      companyName: String(data.get("companyName") || ""),
      company: String(data.get("companyName") || ""),
      website: String(data.get("website") || ""),
      industry: String(data.get("industry") || ""),
      positions: String(data.get("positions") || ""),
      positionsToFill: String(data.get("positions") || ""),
      referral: String(data.get("referral") || ""),
      howTheyHeard: String(data.get("referral") || ""),
      referralSpecify: String(data.get("referralSpecify") || ""),
      message: String(data.get("message") || ""),
      source: "contact-form",
      formId: "contactPageForm",
    };
    pending = true;
    button.disabled = true;
    const buttonLabel = button.textContent;
    button.textContent = "Submitting...";
    form.querySelector(".sa-error")?.remove();
    try {
      const request = encoding === "form"
        ? { method: "POST", body: new URLSearchParams(payload) }
        : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) };
      const response = await fetch(endpoint, request);
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.accepted) {
        throw new Error("Lead endpoint rejected the request");
      }
      try {
        // ACR captures the native submit event once. Record acceptance separately.
        (window as TrackerWindow).acrTracker?.track?.("contact_accepted", { source: "contact-us" });
      } catch {
        // Analytics must not block the accepted lead's confirmation page.
      }
      window.location.assign("/thank-you");
    } catch {
      const error = document.createElement("p");
      error.className = "sa-error";
      error.setAttribute("role", "alert");
      error.textContent = "We could not submit your request. Please try again.";
      button.before(error);
      pending = false;
      button.disabled = false;
      button.textContent = buttonLabel;
    }
  }

  form.addEventListener("submit", submit);
  return () => {
    countryTimer?.();
    countryObserver?.disconnect();
    form.removeEventListener("focusin", initializeCountry);
    form.removeEventListener("change", change);
    form.removeEventListener("submit", submit);
  };
}

const CTA_SELECTOR = 'a[href],button:not([type="submit"]),[role="button"]';
const BOOKING_SELECTOR = 'iframe[src*="oncehub.com"],iframe[src*="scheduleonce.com"]';
const TRACKABLE_SELECTOR = CTA_SELECTOR + "," + BOOKING_SELECTOR;

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "action";
}

export function mountCtaTracking() {
  const labelCtas = () => {
    const used = new Set<string>();
    document.querySelectorAll<HTMLElement>(CTA_SELECTOR).forEach(element => {
      if (element.closest("form") || element.id.startsWith("cta-")) {
        if (element.id) used.add(element.id);
        return;
      }

      const scope = element.closest("header")
        ? "global-header"
        : element.closest("footer")
          ? "global-footer"
          : slug(location.pathname === "/" ? "home" : location.pathname);
      const raw = slug(element.textContent || element.getAttribute("aria-label") || element.getAttribute("href") || "action");
      let id = `cta-${scope}-${raw}`;
      let suffix = 2;
      while (used.has(id) || document.getElementById(id)) id = `cta-${scope}-${raw}-${suffix++}`;
      element.id = id;
      used.add(id);
    });

    document.querySelectorAll<HTMLIFrameElement>(BOOKING_SELECTOR).forEach(frame => {
      const wrapper = frame.parentElement;
      if (wrapper && !wrapper.dataset.acrTrack) wrapper.dataset.acrTrack = "contact-booking-iframe";
    });
  };

  labelCtas();
  const observer = new MutationObserver(records => {
    // Script injection, text changes and form-field updates cannot add new CTA or booking targets.
    const addedTrackable = records.some(record => Array.from(record.addedNodes).some(node =>
      node instanceof Element && (node.matches(TRACKABLE_SELECTOR) || node.querySelector(TRACKABLE_SELECTOR))
    ));
    if (addedTrackable) labelCtas();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  return () => observer.disconnect();
}

export function mountContactDocument() {
  const main = document.querySelector<HTMLElement>("main");
  const skipLink = document.querySelector<HTMLAnchorElement>("a.skip-link");
  if (main && skipLink) {
    main.id = "main-content";
    main.tabIndex = -1;
    skipLink.addEventListener("click", event => {
      event.preventDefault();
      main.focus({ preventScroll: true });
      main.scrollIntoView({ block: "start" });
      history.replaceState(null, "", "#main-content");
    });
  }
  // The tracker reads these IDs before it initializes. Do the DOM traversal
  // in its own task after the first paint, or immediately on early interaction.
  let ctasMounted = false;
  const labelCtas = () => {
    if (ctasMounted) return;
    ctasMounted = true;
    document.removeEventListener("pointerdown", labelCtas, true);
    document.removeEventListener("keydown", labelCtas, true);
    mountCtaTracking();
  };
  document.addEventListener("pointerdown", labelCtas, { capture: true, once: true });
  document.addEventListener("keydown", labelCtas, { capture: true, once: true });
  afterContactPaint(labelCtas);

  const form = document.querySelector<HTMLFormElement>("#contactPageForm[data-contact-endpoint]");
  if (form && form.dataset.contactEndpoint) {
    mountContactForm(form, form.dataset.contactEndpoint, form.dataset.contactEncoding === "form" ? "form" : "json", true);
  }
  return labelCtas;
}

// Let the browser finish the next rendering opportunity before scheduling
// independent startup work. A timer also covers background or hidden tabs.
function afterContactPaint(task: () => void) {
  let timer = window.setTimeout(run, 200);
  let idle: number | undefined;
  const frame = window.requestAnimationFrame(() => {
    window.clearTimeout(timer);
    if (typeof window.requestIdleCallback === "function") {
      idle = window.requestIdleCallback(run, { timeout: 100 });
    } else {
      timer = window.setTimeout(run, 0);
    }
  });
  let called = false;
  function run() {
    if (called) return;
    called = true;
    window.clearTimeout(timer);
    window.cancelAnimationFrame(frame);
    if (idle !== undefined) window.cancelIdleCallback(idle);
    task();
  }
  return () => {
    called = true;
    window.clearTimeout(timer);
    window.cancelAnimationFrame(frame);
    if (idle !== undefined) window.cancelIdleCallback(idle);
  };
}
