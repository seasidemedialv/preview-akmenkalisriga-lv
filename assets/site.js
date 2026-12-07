/* akmenkalisriga.lv - menu, work tiles ("Gribu ko līdzīgu"), the lead form. Photo + send code from the shared kit. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const LANG = (document.documentElement.lang || "lv").slice(0, 2);
  const I18N = {
    lv: { required: "Lūdzu, aizpildiet šo lauku.", phone: "Lūdzu, ierakstiet tālruņa numuru (vismaz 8 cipari).", sending: "Sūtām…",
          error: "Neizdevās nosūtīt. Pārbaudiet interneta savienojumu un mēģiniet vēlreiz.",
          done: "<strong>Paldies! Pieteikums saņemts.</strong> Sazināsimies ar Jums, lai pārrunātu ideju un piedāvājumu.",
          uploading: "Augšupielādējam foto…", uploadFailed: "Foto neizdevās augšupielādēt. Mēģiniet vēlreiz vai noņemiet foto un nosūtiet pieteikumu bez tā.",
          fileTooBig: "Fails ir par lielu, līdz 10 MB.", fileWrongType: "Der JPG, PNG vai WebP fails.", tooManyFiles: "Var pievienot līdz 3 foto.",
          photoRemove: "Noņemt foto", photoCount: (n) => `Pievienoti foto: ${n} no 3`, photosRestored: "Pārlūks restartējās. Foto ir saglabāti." },
    en: { required: "Please fill in this field.", phone: "Please enter a phone number (at least 8 digits).", sending: "Sending…",
          error: "Your request could not be sent. Check your internet connection and try again.",
          done: "<strong>Thank you! We have received your request.</strong> We will contact you to talk through your idea and the quote.",
          uploading: "Uploading photos…", uploadFailed: "The photo could not be uploaded. Try again, or remove the photo and send the request without it.",
          fileTooBig: "The file is too large, 10 MB at most.", fileWrongType: "Use a JPG, PNG or WebP file.", tooManyFiles: "You can add up to 3 photos.",
          photoRemove: "Remove photo", photoCount: (n) => `Photos added: ${n} of 3`, photosRestored: "The browser restarted. Your photos have been kept." },
    ru: { required: "Пожалуйста, заполните это поле.", phone: "Пожалуйста, укажите номер телефона (не менее 8 цифр).", sending: "Отправляем…",
          error: "Не удалось отправить. Проверьте подключение к интернету и попробуйте еще раз.",
          done: "<strong>Спасибо! Заявка получена.</strong> Мы свяжемся с Вами, чтобы обсудить идею и предложение.",
          uploading: "Загружаем фото…", uploadFailed: "Фото не удалось загрузить. Попробуйте еще раз или уберите фото и отправьте заявку без него.",
          fileTooBig: "Файл слишком большой, не более 10 МБ.", fileWrongType: "Подойдет файл JPG, PNG или WebP.", tooManyFiles: "Можно добавить до 3 фото.",
          photoRemove: "Убрать фото", photoCount: (n) => `Добавлено фото: ${n} из 3`, photosRestored: "Браузер перезапустился. Фото сохранены." },
  };
  const MSG = I18N[LANG] || I18N.lv;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- mobile menu ---- */
  const burger = $(".burger"), nav = $("#nav"), backdrop = $(".backdrop");
  const setOpen = (open) => {
    nav.classList.toggle("on", open);
    document.documentElement.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
  };
  burger.addEventListener("click", () => setOpen(!nav.classList.contains("on")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  backdrop.addEventListener("click", () => setOpen(false));
  matchMedia("(min-width: 1181px)").addEventListener("change", (m) => { if (m.matches) setOpen(false); });

  /* ---- form jumps, work tiles ---- */
  const forms = $$("[data-lead-form]");
  const toForm = (form) => {
    const r = form.getBoundingClientRect();
    if (r.top < 0 || r.top > innerHeight * 0.5) form.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    form.classList.remove("flash"); void form.offsetWidth; form.classList.add("flash");
  };
  const autoLine = new WeakMap();
  const want = (title, kind, pic) => {
    const form = forms[0];
    if (!form) return;
    const idea = form.elements.description, prev = autoLine.get(form);
    form.elements.service.value = kind;
    const line = form.dataset.like + title + ".";
    idea.value = prev && idea.value.includes(prev) ? idea.value.replace(prev, line) : (idea.value ? idea.value + "\n" : "") + line;
    autoLine.set(form, line);
    const s = $(".sample", form);
    $("img", s).src = pic.currentSrc || pic.src; $("span", s).textContent = form.dataset.sample + title; s.classList.add("on");
    toForm(form);
  };
  $$(".work").forEach((w) => $(".want", w).addEventListener("click", () => want(w.dataset.title, w.dataset.kind, $("img", w))));

  /* ---- the spotlight: labels switch the exhibit ---- */
  const tabs = $$(".labels button"), shots = $$(".exhibit img"), plaqueBtn = $(".plaque .want");
  tabs.forEach((b, i) => b.addEventListener("click", () => {
    tabs.forEach((t) => t.setAttribute("aria-pressed", String(t === b)));
    shots.forEach((m, j) => { m.classList.toggle("on", i === j); m.setAttribute("aria-hidden", String(i !== j)); if (i === j) m.loading = "eager"; });
    $(".plaque b").textContent = b.dataset.title; $(".plaque small").textContent = b.dataset.kind;
    plaqueBtn.dataset.title = b.dataset.title; plaqueBtn.dataset.kind = b.dataset.kind;
  }));
  if (plaqueBtn) plaqueBtn.addEventListener("click", () => want(plaqueBtn.dataset.title, plaqueBtn.dataset.kind, $(".exhibit img.on")));
  forms.forEach((form) => $(".sample button", form).addEventListener("click", () => {
    const idea = form.elements.description;
    $(".sample", form).classList.remove("on");
    idea.value = idea.value.replace(autoLine.get(form) || "", "").trim();
    autoLine.delete(form);
  }));
  $$("[data-pick]").forEach((a) => a.addEventListener("click", (e) => { if (!forms[0]) return; e.preventDefault(); forms[0].elements.service.value = a.dataset.pick; toForm(forms[0]); }));
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (nav.classList.contains("on")) { setOpen(false); burger.focus(); }
  });

  /* ---- the sticky phone button steps aside while a form is on screen ---- */
  const sticky = $(".stickycta");
  if (sticky && "IntersectionObserver" in window) {
    const seen = new Set();
    const io = new IntersectionObserver((es) => {
      es.forEach((en) => (en.isIntersecting ? seen.add(en.target) : seen.delete(en.target)));
      sticky.classList.toggle("is-away", seen.size > 0);
    }, { threshold: 0.1 });
    forms.forEach((f) => io.observe(f));
  }

  /* ---- optional photos (recipe: Microsite Building/Photo-in-a-form-recipe) ----
     Downscaled once at add time, one at a time; only the small blobs stay in memory. Each form keeps them in
     sessionStorage, because Android can kill the tab while the camera app is open. Upload happens before the webhook and
     a failed upload stops the send. The field exists only when site_config.json form.image_worker_url is set. */
  const MAX_IMAGES = 3, MAX_BYTES = 10 * 1024 * 1024, MAX_EDGE = 2000, THUMB_EDGE = 320, JPEG_Q = 0.82;
  const TYPES = ["image/jpeg", "image/png", "image/webp"];
  const storeKey = (id) => `lead_photos_v1:${id}`;
  const blobToDataUrl = (blob) => new Promise((res) => {
    const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = () => res(null); fr.readAsDataURL(blob);
  });
  const dataUrlToBlob = (url) => {
    try {
      const [head, b64] = url.split(",");
      const bin = atob(b64), arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return new Blob([arr], { type: (head.match(/:(.*?);/) || [])[1] || "image/jpeg" });
    } catch (e) { return null; }
  };
  const savePhotos = async (id, files) => {
    try {
      if (!files.length) { sessionStorage.removeItem(storeKey(id)); return; }
      const packed = [];
      for (const f of files) packed.push({ name: f.displayName, size: f.displaySize, upload: await blobToDataUrl(f), thumb: await blobToDataUrl(f.thumbBlob || f) });
      sessionStorage.setItem(storeKey(id), JSON.stringify(packed));
    } catch (e) { try { sessionStorage.removeItem(storeKey(id)); } catch (e2) { /* private mode: photos still work in this tab */ } }
  };
  const loadPhotos = (id) => {
    try {
      return JSON.parse(sessionStorage.getItem(storeKey(id)) || "[]").map((p) => {
        const blob = dataUrlToBlob(p.upload);
        if (!blob) return null;
        blob.displayName = p.name; blob.displaySize = p.size; blob.thumbBlob = dataUrlToBlob(p.thumb) || blob;
        return blob;
      }).filter(Boolean);
    } catch (e) { return []; }
  };
  const clearPhotos = (id) => { try { sessionStorage.removeItem(storeKey(id)); } catch (e) { /* nothing stored */ } };
  // <img> + drawImage scaled by the LONG edge: the smallest decode on phones, never upscales. Falls back to the file itself.
  const downscale = (file, edge, q) => new Promise((resolve) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.decoding = "async";
    let settled = false;
    const finish = (blob) => {
      if (settled) return;                       // clearing src fires a phantom onerror
      settled = true;
      URL.revokeObjectURL(url);
      img.onload = img.onerror = null;
      img.removeAttribute("src");
      resolve(blob || file);
    };
    img.onload = () => {
      try {
        const w = img.naturalWidth, h = img.naturalHeight, scale = Math.min(1, edge / Math.max(w, h));
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(w * scale)); c.height = Math.max(1, Math.round(h * scale));
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        c.toBlob((b) => { c.width = c.height = 0; finish(b); }, "image/jpeg", q);
      } catch (e) { finish(null); }
    };
    img.onerror = () => finish(null);
    img.src = url;
  });
  const sizeText = (n) => (n < 1048576 ? `${Math.round(n / 1024)} KB` : `${(n / 1048576).toFixed(1).replace(".0", "")} MB`);
  const initPhotoField = (field) => {
    const input = $("[data-photo-input]", field), drop = $("[data-photo-drop]", field), list = $("[data-photo-list]", field), count = $("[data-photo-count]", field);
    const camera = $("[data-photo-camera]", field), gallery = $("[data-photo-gallery]", field);
    const form = input.form, id = form.id, files = [], urls = [];
    field.photoFiles = files;
    let reserved = 0, chain = Promise.resolve();   // slots are claimed at pick time: downscaling is async and files.length lags
    const note = (text, isErr) => {
      let n = $(".file-status", field);
      if (!n) { n = document.createElement("small"); n.className = "file-status"; field.append(n); }
      n.textContent = text; n.classList.toggle("is-err", !!isErr);
    };
    const render = () => {
      urls.splice(0).forEach(URL.revokeObjectURL);
      list.textContent = "";
      files.forEach((file) => {
        const url = URL.createObjectURL(file.thumbBlob || file); urls.push(url);
        const item = document.createElement("div"), img = document.createElement("img"), size = document.createElement("span"), rm = document.createElement("button");
        item.className = "photo-item"; img.className = "photo-thumb"; img.src = url; img.alt = "";
        size.className = "photo-size"; size.textContent = sizeText(file.displaySize || file.size);
        rm.type = "button"; rm.className = "photo-remove"; rm.setAttribute("aria-label", MSG.photoRemove);
        rm.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
        rm.addEventListener("click", () => {      // by identity: render() rebuilds the list, an index would go stale
          const at = files.indexOf(file);
          if (at !== -1) { files.splice(at, 1); reserved = Math.max(0, reserved - 1); }
          savePhotos(id, files); render(); note("", false);
        });
        item.append(img, size, rm); list.append(item);
      });
      field.classList.toggle("has-file", files.length > 0);
      field.classList.toggle("is-full", Math.max(files.length, reserved) >= MAX_IMAGES);
      count.textContent = files.length ? MSG.photoCount(files.length) : "";
    };
    const accept = (incoming) => {
      const picked = Array.from(incoming || []);
      if (!picked.length) return;
      let problem = "";
      const queue = [];
      for (const file of picked) {
        if (reserved >= MAX_IMAGES) { problem = MSG.tooManyFiles; break; }
        if (!TYPES.includes(file.type)) { problem = MSG.fileWrongType; continue; }
        if (file.size > MAX_BYTES) { problem = MSG.fileTooBig; continue; }
        if (files.some((f) => f.displayName === file.name && f.displaySize === file.size) || queue.some((f) => f.name === file.name && f.size === file.size)) continue;
        reserved++; queue.push(file);
      }
      input.value = "";                           // the same file can be picked again, the camera reopened
      note(problem, !!problem);
      if (!queue.length) return;
      field.classList.toggle("is-full", reserved >= MAX_IMAGES);
      chain = chain.then(async () => {
        for (const file of queue) {               // one decode at a time; the original is dropped after this loop
          const upload = await downscale(file, MAX_EDGE, JPEG_Q);
          upload.displayName = file.name; upload.displaySize = file.size;
          upload.thumbBlob = await downscale(upload, THUMB_EDGE, 0.7);
          if (files.length < MAX_IMAGES) { files.push(upload); await savePhotos(id, files); } else reserved = Math.max(files.length, reserved - 1);
          render();
          await new Promise((r) => setTimeout(r, 0));
        }
      }).catch(() => {});
    };
    input.addEventListener("change", () => accept(input.files));
    // bare capture, never capture="environment": naming a camera makes some Android camera apps restart the tab
    const openPicker = (cam) => {
      if (reserved >= MAX_IMAGES) { note(MSG.tooManyFiles, true); return; }
      if (cam) { input.setAttribute("capture", ""); input.removeAttribute("multiple"); } else { input.removeAttribute("capture"); input.setAttribute("multiple", ""); }
      input.click();
    };
    camera.addEventListener("click", () => openPicker(true));
    gallery.addEventListener("click", () => openPicker(false));
    ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("dragging"); }));
    ["dragleave", "dragend"].forEach((ev) => drop.addEventListener(ev, () => drop.classList.remove("dragging")));
    drop.addEventListener("drop", (e) => { e.preventDefault(); drop.classList.remove("dragging"); accept(e.dataTransfer && e.dataTransfer.files); });
    const restored = loadPhotos(id).slice(0, MAX_IMAGES);
    if (restored.length) { files.push(...restored); reserved = files.length; note(MSG.photosRestored, false); }
    render();
  };
  // one photo to the Worker, returns its public URL; a retry after a failed send reuses it
  const uploadImage = async (worker, blob) => {
    if (blob.uploadedUrl) return blob.uploadedUrl;
    const fd = new FormData();
    fd.append("file", blob, blob.displayName || "photo.jpg");   // no Content-Type by hand: the browser adds the boundary
    // the site's own /api/foto first (passes it on to the Worker), then the Worker directly (FORM-FIX-GUIDE)
    const tryUpload = async (url) => {
      const res = await fetch(url, { method: "POST", body: fd });
      const out = await res.json();
      if (!res.ok || !out.success || !out.image_url) throw new Error(out.error || "upload failed");
      return out;
    };
    const out = await tryUpload("/api/foto").catch(() => tryUpload(worker));
    blob.uploadedUrl = out.image_url;
    return out.image_url;
  };
  $$("[data-photo-field]").forEach(initPhotoField);

  /* ---- lead forms (the only contact channel) ---- */
  const valid = (form) => {
    let ok = true, firstBad = null;
    $$("[required]", form).forEach((el) => {
      let bad = !String(el.value || "").trim();
      if (!bad && el.name === "phone") bad = String(el.value).replace(/\D/g, "").length < 8;
      el.setAttribute("aria-invalid", bad ? "true" : "false");
      const hint = el.parentElement.querySelector(".field__err");
      if (bad) {
        ok = false; firstBad = firstBad || el;
        if (!hint) { const s = document.createElement("small"); s.className = "field__err"; s.textContent = el.name === "phone" ? MSG.phone : MSG.required; el.after(s); }
      } else if (hint) hint.remove();
    });
    if (firstBad) firstBad.focus();
    return ok;
  };

  $$("[data-lead-form]").forEach((form) => {
    const status = $(".form__status", form);
    const btn = form.querySelector("button[type=submit]");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (form.company_website && form.company_website.value) return;          // honeypot
      if (!valid(form)) return;
      const data = Object.fromEntries(new FormData(form).entries());
      // optional choice groups (site_config.json form.choice): a group with nothing chosen still sends its key, empty
      $$("input[type=radio][name]", form).forEach((r) => { if (!(r.name in data)) data[r.name] = ""; });
      delete data.company_website;
      delete data.photo;                                                        // the input's value, not the image
      const field = $("[data-photo-field]", form), photos = (field && field.photoFiles) || [];
      const payload = {
        ...data,
        source: location.href,
        page_path: location.pathname,
        language: document.documentElement.lang || "lv",
        site: location.hostname,
        request_id: (crypto.randomUUID && crypto.randomUUID()) || String(Date.now()),
        image_urls: [],
      };
      btn.disabled = true; btn.setAttribute("aria-busy", "true"); status.className = "form__status"; status.textContent = photos.length ? MSG.uploading : MSG.sending;
      if (photos.length) {
        try {
          field.classList.add("uploading");
          payload.image_urls = await Promise.all(photos.map((b) => uploadImage(form.dataset.imageWorker, b)));
          status.textContent = MSG.sending;
        } catch (err) {                                                         // never send a photo-less lead silently
          status.className = "form__status is-err"; status.textContent = MSG.uploadFailed;
          btn.removeAttribute("aria-busy"); btn.disabled = false;
          return;
        } finally { field.classList.remove("uploading"); }
      }
      // Route (FORM-FIX-GUIDE): the site's own /api/forma/pieteikums first (Cloudflare saves it and forwards to
      // Activepieces with up to 5 tries), twice; then Activepieces directly as a last resort. Some Wi-Fi networks,
      // DNS filters and in-app browsers block cloud.activepieces.com, but the visitor already reached this site.
      // No endpoint yet (lead flow not connected): fail visibly, never pretend the request was sent.
      const post = (url, body, ms) => {
        const c = new AbortController(), timer = setTimeout(() => c.abort(), ms);
        return fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: c.signal })
          .catch(() => ({ ok: false }))                                         // network error counts as a failed attempt
          .finally(() => clearTimeout(timer));
      };
      const proxy = form.dataset.endpoint, direct = form.dataset.direct, id = payload.request_id;
      const pause = () => new Promise((r) => setTimeout(r, 1500));
      try {
        let res = { ok: false };
        if (proxy) {
          res = await post(proxy, { ...payload, client_id: id, attempt: "proxy-1" }, 35000);
          if (!res.ok) { await pause(); res = await post(proxy, { ...payload, client_id: id, attempt: "proxy-2" }, 35000); }
        }
        if (!res.ok && direct) {
          if (proxy) await pause();
          res = await post(direct, { ...payload, via: "direct-fallback", record_id: id }, 20000);
          if (res.ok && proxy) post(proxy, { action: "direct_ok", id }, 8000);   // so the overview doesn't list it as lost
        }
        if (!res.ok) throw new Error(String(res.status));
        form.classList.add("is-sent");
        clearPhotos(form.id);
        status.innerHTML = `<div class="form__done">${MSG.done}</div>`;
        if (window.dataLayer) window.dataLayer.push({ event: "lead_submit", form: form.id });
      } catch (err) {
        status.className = "form__status is-err"; status.textContent = MSG.error;
      } finally {
        btn.removeAttribute("aria-busy");
        if (!form.classList.contains("is-sent")) btn.disabled = false;
      }
    });
  });
})();
