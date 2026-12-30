import { projects } from "../data/quote-projects.js";

const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

function node(tag, text, className = "") {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}

// Send only the resized, re-encoded photos. The unnamed picker is never submitted.
async function makePhoto(file) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 10_000_000)
    throw new Error("Choose a JPG, PNG or WebP photo of 10 MB or less.");
  const image = await createImageBitmap(file).catch(() => null);
  if (!image) throw new Error("We couldn’t read this image. Try a different photo.");
  const canvas = node("canvas");
  const scale = Math.min(1, 1440 / Math.max(image.width, image.height));
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  const ctx = canvas.getContext("2d");
  try {
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  } finally {
    image.close();
  }
  const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", .82));
  if (!blob || blob.size > 3_000_000) throw new Error("Please try a smaller photo.");
  return { blob, url: URL.createObjectURL(blob) };
}

function initQuote(form) {
  const one = selector => form.querySelector(selector);
  const all = selector => [...form.querySelectorAll(selector)];
  const field = name => form.elements.namedItem(name);
  const steps = all("[data-step]");
  const trail = all(".q-trail button");
  const next = one("[data-next]");
  const back = one("[data-back]");
  const send = one("[data-send]");
  const error = one("[data-error]");
  const preview = form.dataset.preview === "yes" || location.hostname.endsWith(".vercel.app") || location.hostname === "localhost";
  const selected = new Set();
  const attachments = one("[data-attachments]");
  const picker = one("[data-photos] input[type=file]");
  const panel = one("[data-body]");
  const photos = [];
  const animations = new Set();
  const scope = one("[data-scope]");
  const callback = field("Best time to call");
  const unsure = "Not sure yet";
  const project = () => projects.find(item => item.value === field("type").value);
  let step = 0;
  let unlocked = 0;
  let busy = false;
  let sending = false;
  let editing = false;

  function animate(el, frames, duration = 300, delay = 0) {
    if (motion.matches || !el.animate) return;
    const anim = el.animate(frames, { duration, delay, easing: "cubic-bezier(.22,.72,.24,1)", fill: "backwards" });
    animations.add(anim);
    anim.onfinish = anim.oncancel = () => animations.delete(anim);
  }
  function measure() {
    const height = panel.getBoundingClientRect().height;
    for (const a of animations) a.cancel();
    animations.clear();
    return height;
  }
  motion.addEventListener?.("change", measure);
  function resize(from) {
    const to = panel.getBoundingClientRect().height;
    if (Math.abs(from - to) > 1) animate(panel, [{ height: from + "px" }, { height: to + "px" }], 330);
  }
  function enter(el, direction = 1, delay = 0) {
    animate(el, [{ opacity: .3, transform: "translateX(" + direction * 15 + "px)" },
      { opacity: 1, transform: "translateX(0)" }], 310, delay);
  }

  function clearError() {
    error.hidden = true;
    error.textContent = "";
    for (const el of all("[aria-invalid]")) {
      el.removeAttribute("aria-invalid");
      el.removeAttribute("aria-errormessage");
    }
  }
  function report(message, control) {
    if (control) {
      const group = control.closest("label, [data-options], [data-photos]") || control;
      group.after(error);
    } else one("[data-actions]").before(error);
    error.textContent = message;
    error.hidden = false;
    if (control) {
      control.setAttribute("aria-invalid", "true");
      control.setAttribute("aria-errormessage", error.id);
    }
    (control || error).focus({ preventScroll: true });
    (control || error).scrollIntoView({ block: "center", behavior: motion.matches ? "instant" : "smooth" });
    return false;
  }
  function updateWindow() {
    const phone = field("phone").value.trim();
    const active = field("phone").required || Boolean(phone);
    one("[data-window]").hidden = !active;
    callback.disabled = !active;
  }

  function displayProject(item) {
    if (item !== project()) selected.clear();
    field("type").value = item.value;
    for (const card of all("[data-service]"))
      card.setAttribute("aria-pressed", String(card.dataset.service === item.slug));
    one("#hg-scope").textContent = item.question;
    field("message").placeholder = item.placeholder;
    one("[data-tip]").textContent = item.photoTip;
    scope.value = [...selected].join(", ");
    const holder = one("[data-options]");
    holder.replaceChildren(...[...item.options, unsure].map(choice => {
      const btn = node("button", choice);
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(selected.has(choice)));
      btn.onclick = () => {
        clearError();
        if (selected.has(choice)) selected.delete(choice);
        else {
          if (choice === unsure) selected.clear();
          selected.delete(unsure);
          selected.add(choice);
        }
        scope.value = [...selected].join(", ");
        for (const b of holder.children) b.setAttribute("aria-pressed", String(selected.has(b.textContent)));
      };
      return btn;
    }));
  }

  function thumbs(editable) {
    return photos.map((photo, i) => {
      const image = node("img");
      image.alt = "Project photo " + (i + 1);
      image.src = photo.url;
      if (!editable) return image;
      const remove = node("button");
      remove.type = "button";
      remove.setAttribute("aria-label", "Remove photo " + (i + 1));
      remove.append(image, node("span", "×"));
      remove.onclick = () => {
        if (busy) return;
        photos.splice(i, 1);
        URL.revokeObjectURL(photo.url);
        paintPhotos();
        clearError();
        picker.focus();
      };
      return remove;
    });
  }
  function paintPhotos() {
    // Separate file fields work with FormSubmit's multipart upload handling.
    const inputs = photos.map(({ blob }, i) => {
      const input = node("input");
      input.type = "file";
      input.name = i ? "attachment" + (i + 1) : "attachment";
      const dt = new DataTransfer();
      dt.items.add(new File([blob], "project-" + (i + 1) + ".jpg", { type: "image/jpeg" }));
      input.files = dt.files;
      if (!input.files.length) throw new Error("Photos aren’t supported here. Please send your enquiry without them.");
      return input;
    });
    attachments.replaceChildren(...inputs);
    one("[data-thumbs]").replaceChildren(...thumbs(true));
    one("[data-photo-count]").textContent = photos.length ? photos.length + " of 3 photos added" : "";
  }
  async function upload(files) {
    if (!files.length || busy || step !== 1) return;
    clearError();
    if (photos.length + files.length > 3) return report("You can add up to three photos.", picker);
    const batch = [];
    const count = one("[data-photo-count]");
    const before = photos.length;
    const lastCount = count.textContent;
    count.textContent = "Preparing photos…";
    busy = next.disabled = back.disabled = picker.disabled = true;
    try {
      for (const file of files) batch.push(await makePhoto(file));
      photos.push(...batch);
      paintPhotos();
      enter(one("[data-thumbs]"));
    } catch (err) {
      photos.splice(before);
      for (const item of batch) URL.revokeObjectURL(item.url);
      count.textContent = lastCount;
      report(err.message || "Photo upload failed. Try another image.");
    } finally {
      busy = next.disabled = back.disabled = picker.disabled = false;
    }
  }
  const drop = one("[data-photos]");
  if (window.createImageBitmap && window.DataTransfer && HTMLCanvasElement.prototype.toBlob) {
    drop.hidden = false;
    picker.onchange = () => {
      const files = [...picker.files];
      picker.value = "";
      upload(files);
    };
    drop.ondragover = event => { event.preventDefault(); drop.classList.add("q-drag"); };
    drop.ondragleave = () => drop.classList.remove("q-drag");
    drop.ondrop = event => {
      event.preventDefault();
      drop.classList.remove("q-drag");
      upload([...event.dataTransfer.files]);
    };
  }
  function review() {
    const list = one("[data-review]");
    list.replaceChildren();
    function group(label, target, lines) {
      const block = node("div", "", "q-recap");
      const heading = node("div", "", "q-row");
      const edit = node("button", "Edit");
      edit.type = "button";
      edit.setAttribute("aria-label", "Edit " + label.toLowerCase());
      edit.onclick = () => { editing = true; go(target); };
      heading.append(node("h3", label), edit);
      block.append(heading);
      for (const value of lines.filter(Boolean)) block.append(node("p", value));
      list.append(block);
      return block;
    }
    const value = name => field(name).value.trim();
    group("Project", 0, [project()?.label, value("area")]);
    const details = group("Details", 1, [scope.value, "Start · " + value("Ideal start"), "Budget · " + value("Budget"), value("message")]);
    if (photos.length) {
      const gallery = node("div", "", "q-thumbs");
      gallery.append(...thumbs(false));
      details.append(gallery);
    }
    group("Contact", 2, [value("name"), value("phone"), value("email"), callback.disabled ? "" : "Best time to call · " + callback.value]);
  }

  function validate(index) {
    clearError();
    const bad = (message, target) => {
      if (index !== step) go(index);
      return report(message, target);
    };
    if (index === 0 && !project()) return bad("Choose a project to get started.", one("[data-service]"));
    if (index === 1) {
      if (!selected.size) return bad("Choose one or more options, or select “Not sure yet”.", one("[data-options] button"));
      if (field("area").value.trim().length < 2) return bad("Please enter a postcode or area.", field("area"));
    }
    if (index === 2) {
      updateWindow();
      if (field("name").value.trim().length < 2) return bad("Please enter your name.", field("name"));
      const phone = field("phone").value.trim();
      if ((phone || field("phone").required) && (!/^[\d()+\s.-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))))
        return bad("Please enter a valid phone number.", field("phone"));
      if (!field("email").validity.valid) return bad("Please enter a valid email address.", field("email"));
    }
    return true;
  }
  function go(target, move = true) {
    if (busy || sending) return;
    const previous = step;
    const height = measure();
    clearError();
    step = target;
    unlocked = Math.max(unlocked, step);
    if (step === 3) {
      editing = false;
      review();
    }
    steps.forEach((el, i) => {
      el.hidden = step !== i;
      trail[i].disabled = i === step || i > unlocked;
      trail[i].classList.toggle("q-done", i < step);
      if (i === step) trail[i].setAttribute("aria-current", "step");
      else trail[i].removeAttribute("aria-current");
    });
    one("[data-count]").textContent = "Step " + (step + 1) + " of 4";
    one("[data-privacy]").hidden = send.hidden = step !== 3;
    next.hidden = step === 0 || step === 3;
    next.textContent = step === 2 || editing ? "Review enquiry →" : "Continue →";
    one("[data-actions]").hidden = step === 0;
    back.hidden = step === 0;
    back.textContent = step === 1 ? "← Project" : "← Back";
    if (!move) return;
    const heading = steps[step].querySelector("h2");
    heading.focus({ preventScroll: true });
    const top = form.getBoundingClientRect().top;
    if (top < 82 || top > innerHeight * .42)
      form.scrollIntoView({ block: "start", behavior: motion.matches ? "instant" : "smooth" });
    resize(height);
    enter(steps[step], target > previous ? 1 : -1);
    if (step === 3) all(".q-recap").forEach((el, i) => enter(el, 1, 35 * i));
  }
  const advance = target => {
    if (busy || sending) return;
    if (target > step) {
      for (let i = 0; i < target; i++) if (!validate(i)) return;
    }
    if (step === 3 && target < 3) editing = true;
    go(target);
  };
  trail.forEach((btn, i) => btn.onclick = () => advance(i));
  back.onclick = () => { editing = false; go(step - 1); };
  next.onclick = () => advance(editing ? 3 : step + 1);
  for (const card of all("[data-service]")) {
    card.onclick = () => {
      displayProject(projects.find(item => item.slug === card.dataset.service));
      go(1);
    };
  }
  const more = one("[data-more]");
  const others = one(".q-other");
  more.onclick = () => {
    const height = measure();
    others.hidden = !others.hidden;
    more.setAttribute("aria-expanded", String(!others.hidden));
    more.querySelector("b").textContent = others.hidden ? "Show more ＋" : "Show less −";
    resize(height);
    if (!others.hidden) {
      enter(others);
      others.scrollIntoView({ block: "nearest", behavior: motion.matches ? "instant" : "smooth" });
    }
  };
  const callOptions = all("[data-window] button");
  for (const button of callOptions) button.onclick = () => {
    callback.value = button.textContent;
    for (const item of callOptions) item.setAttribute("aria-pressed", String(item === button));
  };
  form.addEventListener("input", () => {
    clearError();
    updateWindow();
    if (step === 3) review();
  });
  form.addEventListener("submit", event => {
    // Only the final explicit submit is allowed through to the existing analytics and email flow.
    if (busy || sending || step !== 3 || event.submitter !== send || ![0, 1, 2].every(validate)) {
      event.preventDefault();
      return;
    }
    if (preview) {
      event.preventDefault();
      const note = one("[data-preview-label]");
      note.textContent = "Preview complete. Nothing was sent to Hangard.";
      note.tabIndex = -1;
      note.focus({ preventScroll: true });
      form.scrollIntoView({ block: "start", behavior: motion.matches ? "instant" : "smooth" });
      return;
    }
    sending = true;
    send.textContent = "Sending…";
    send.setAttribute("aria-disabled", "true");
    // Recover if the browser cancels navigation.
    window.setTimeout(resetSending, 15000);
  });
  function resetSending() {
    sending = false;
    send.removeAttribute("aria-disabled");
    send.textContent = preview ? "Finish preview →" : "Send enquiry →";
  }
  window.addEventListener("pageshow", resetSending);
  error.id = form.id + "-error";
  if (preview) {
    form.removeAttribute("action");
    form.method = "dialog";
    one("[data-preview-label]").hidden = false;
    send.disabled = false;
    resetSending();
  }
  // Contact links and the site's quote tool can prefill before or after hydration.
  field("type").addEventListener("change", () => {
    if (busy || sending) return;
    const item = project();
    selected.clear();
    editing = false;
    unlocked = 0;
    if (item) displayProject(item);
    go(item ? 1 : 0, false);
  });
  const initial = project();
  if (initial) displayProject(initial);
  updateWindow();
  for (const el of all("[data-fallback]")) el.hidden = true;
  for (const el of all("[data-enhanced], [data-progress]")) el.hidden = false;
  form.noValidate = true;
  form.dataset.ready = "yes";
  go(initial ? 1 : 0, false);
}

const forms = [...document.querySelectorAll("form.hg-quote")];
forms.forEach(initQuote);

// Keep the fixed WhatsApp control available whenever it clears the form.
// On wider screens only its label may overlap, so keep the icon there.
const chat = document.querySelector(".wa-fab");
if (chat && forms.length) {
  let pending = false;
  const updateChat = () => {
    pending = false;
    const button = chat.getBoundingClientRect();
    const icon = chat.lastElementChild.getBoundingClientRect();
    const rects = forms.map(form => form.getBoundingClientRect());
    const overlaps = r => rects.some(f => r.left < f.right + 4 && r.right > f.left - 4 &&
      r.top < f.bottom + 4 && r.bottom > f.top - 4);
    chat.classList.toggle("q-overlap", overlaps(icon));
    chat.classList.toggle("q-compact", overlaps(button));
  };
  const schedule = () => {
    if (!pending) requestAnimationFrame(updateChat);
    pending = true;
  };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("pageshow", schedule);
  if (window.ResizeObserver) {
    const observer = new ResizeObserver(schedule);
    for (const form of forms) observer.observe(form);
    observer.observe(chat);
  }
  updateChat();
}
