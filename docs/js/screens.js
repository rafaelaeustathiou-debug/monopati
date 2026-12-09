/* ==========================================================================
   TREKO — ΟΘΟΝΕΣ
   --------------------------------------------------------------------------
   Κάθε συνάρτηση επιστρέφει HTML. Τα κλικ δουλεύουν με data-action="..."
   και εκτελούνται από το js/app.js.
   ========================================================================== */

/* --------------------------------------------------------------------------
   ΚΟΙΝΑ ΚΟΜΜΑΤΙΑ
   -------------------------------------------------------------------------- */
function backButton(action) {
  return `<button class="back-button" data-action="${action || "back"}" aria-label="Πίσω">
      ${icon("back")}
    </button>`;
}

function favoriteButton(id, className) {
  var active = favorites().indexOf(id) !== -1;
  return `<button class="${cls(className || "favorite", active && "active")}"
      data-action="toggleFavorite" data-id="${esc(id)}" aria-pressed="${active}"
      aria-label="${active ? "Αφαίρεση από αγαπημένα" : "Προσθήκη στα αγαπημένα"}">
      ${icon("heart")}
    </button>`;
}

function weatherBadge(weather, loading) {
  if (!weather) {
    return loading ? '<span class="weather muted">Φόρτωση καιρού…</span>' : "";
  }
  return `<span class="${cls("weather", weather.rainy && "rainy")}">
      ${weatherIcon(weather.code, 14)}${weather.temp}° · ${esc(weather.label)}
    </span>`;
}

function weatherWarning(weather) {
  var strongWind = !!weather && weather.wind >= 35;
  if (!weather || (!weather.rainy && !strongWind)) return "";
  var english = S.language === "en";
  var message =
    weather.rainy && strongWind
      ? english
        ? "Unfavorable weather and strong winds are forecast. Be careful and consider changing your plans."
        : "Προβλέπονται δυσμενείς καιρικές συνθήκες και ισχυροί άνεμοι. Πρόσεχε και σκέψου να αλλάξεις τα σχέδιά σου."
      : weather.rainy
        ? english
          ? "Poor weather is forecast. Check conditions and take care before setting out."
          : "Προβλέπονται δυσμενείς καιρικές συνθήκες. Έλεγξε τον καιρό και πρόσεχε πριν ξεκινήσεις."
        : english
          ? "Strong winds are forecast. Be careful and consider changing your plans."
          : "Προβλέπονται ισχυροί άνεμοι. Πρόσεχε και σκέψου να αλλάξεις τα σχέδιά σου.";
  return `<div class="reason warn weather-warning" role="alert">
      ${svgIcon("warning", 14)}<span>${message}</span>
    </div>`;
}

function clothingAdvice(weather) {
  if (!weather) return "";

  var english = S.language === "en";
  var kind = weatherKind(weather.code);
  var outfit;
  var equipment = english
    ? ["Daypack", "Water and trail snacks", "Charged phone with the route saved offline"]
    : ["Σακίδιο ημέρας", "Νερό και σνακ διαδρομής", "Φορτισμένο κινητό με αποθηκευμένη τη διαδρομή"];

  if (weather.temp <= 5) {
    outfit = {
      title: english ? "Bundle up for the cold" : "Ντύσου ζεστά για το κρύο",
      summary: english
        ? "Cold mountain air calls for warm layers that you can adjust as you hike."
        : "Το κρύο στο βουνό θέλει ζεστές στρώσεις που μπορείς να προσαρμόζεις στη διαδρομή.",
      items: english
        ? ["Thermal base layer", "Fleece or warm mid-layer", "Insulated jacket"]
        : ["Ισοθερμική μπλούζα", "Fleece ή ζεστή ενδιάμεση στρώση", "Μονωτικό μπουφάν"]
    };
  } else if (weather.temp <= 12) {
    outfit = {
      title: english ? "Dress in warm layers" : "Ντύσου σε ζεστές στρώσεις",
      summary: english
        ? "A warm layer and a protective outer jacket will keep you comfortable."
        : "Μια ζεστή στρώση και ένα προστατευτικό πανωφόρι θα σε κρατήσουν άνετα.",
      items: english
        ? ["Long-sleeved base layer", "Light fleece or sweater", "Water-resistant jacket"]
        : ["Μακρυμάνικη μπλούζα", "Ελαφρύ fleece ή πουλόβερ", "Ανθεκτικό στο νερό μπουφάν"]
    };
  } else if (weather.temp <= 19) {
    outfit = {
      title: english ? "Keep a layer handy" : "Έχε μια στρώση πρόχειρη",
      summary: english
        ? "Mild weather can feel cooler on exposed trails, so bring a removable layer."
        : "Ο ήπιος καιρός μπορεί να δροσίσει στα ανοιχτά μονοπάτια· πάρε μια στρώση που αφαιρείται.",
      items: english
        ? ["Breathable long-sleeved top", "Light fleece or windbreaker", "Comfortable hiking trousers"]
        : ["Διαπνέουσα μπλούζα με μακριά μανίκια", "Ελαφρύ fleece ή αντιανεμικό", "Άνετο παντελόνι πεζοπορίας"]
    };
  } else if (weather.temp <= 26) {
    outfit = {
      title: english ? "Choose light, breathable clothes" : "Προτίμησε ελαφριά ρούχα",
      summary: english
        ? "Comfortable, breathable fabrics are best for a mild day outdoors."
        : "Άνετα υφάσματα που αναπνέουν είναι ιδανικά για μια ήπια μέρα έξω.",
      items: english
        ? ["Breathable T-shirt", "Light hiking trousers", "Comfortable hiking shoes"]
        : ["Διαπνέουσα κοντομάνικη μπλούζα", "Ελαφρύ παντελόνι πεζοπορίας", "Άνετα ορειβατικά παπούτσια"]
    };
  } else {
    outfit = {
      title: english ? "Stay cool in the heat" : "Μείνε δροσερά στη ζέστη",
      summary: english
        ? "Choose airy fabrics and protect yourself from the strong sun."
        : "Διάλεξε δροσερά υφάσματα και προστάτεψε το δέρμα σου από τον δυνατό ήλιο.",
      items: english
        ? ["Lightweight, breathable top", "Shorts or light trousers", "A light sun hat"]
        : ["Ελαφριά, διαπνέουσα μπλούζα", "Σορτς ή ελαφρύ παντελόνι", "Ελαφρύ καπέλο"]
    };
  }

  if (weather.temp <= 5) {
    equipment.push(english ? "A warm drink in an insulated flask" : "Ζεστό ρόφημα σε ισοθερμικό παγούρι");
  } else if (weather.temp > 26) {
    equipment.push(english ? "Extra water for hot conditions" : "Επιπλέον νερό για τη ζέστη");
  }

  var weatherTip;
  if (kind === "snow") {
    outfit.items.push(english ? "Waterproof boots and warm gloves" : "Αδιάβροχα μποτάκια και ζεστά γάντια");
    equipment.push(english ? "Trekking poles and gaiters" : "Μπατόν πεζοπορίας και γκέτες");
    weatherTip = english
      ? "Snow is in the forecast: choose grippy, waterproof footwear."
      : "Αναμένεται χιόνι: προτίμησε αδιάβροχα παπούτσια με καλή πρόσφυση.";
  } else if (kind === "rain" || kind === "storm" || weather.rain >= 50) {
    outfit.items.push(english ? "Waterproof shell and grippy shoes" : "Αδιάβροχο και παπούτσια με καλή πρόσφυση");
    equipment.push(english ? "Backpack rain cover and waterproof phone pouch" : "Κάλυμμα σακιδίου και αδιάβροχη θήκη κινητού");
    weatherTip = english
      ? "Rain is possible: pack a waterproof layer and keep your spare clothes dry."
      : "Υπάρχει πιθανότητα βροχής: πάρε αδιάβροχο και κράτησε στεγνά τα εφεδρικά ρούχα.";
  } else if (kind === "sun" || kind === "partly") {
    if (weather.temp <= 26) outfit.items.push(english ? "A sun hat" : "Καπέλο για τον ήλιο");
    equipment.push(english ? "Sunglasses and sunscreen" : "Γυαλιά ηλίου και αντηλιακό");
    weatherTip = english
      ? "Sunny conditions: wear a hat and reapply sunscreen during the hike."
      : "Με ήλιο, φόρεσε καπέλο και ανανέωσε το αντηλιακό στη διαδρομή.";
  } else if (kind === "fog") {
    equipment.push(english ? "Headlamp and offline map" : "Φακός κεφαλής και χάρτης εκτός σύνδεσης");
    weatherTip = english
      ? "Low visibility: wear a bright outer layer and stay on the marked trail."
      : "Περιορισμένη ορατότητα: φόρεσε ένα φωτεινό πανωφόρι και μείνε στο σηματοδοτημένο μονοπάτι.";
  } else {
    weatherTip = english
      ? "Mountain weather can change quickly; keep a light windproof layer in your pack."
      : "Ο καιρός στο βουνό αλλάζει γρήγορα· έχε ένα ελαφρύ αντιανεμικό στο σακίδιο.";
  }

  if (weather.wind >= 35) {
    outfit.items.push(english ? "A windproof outer layer" : "Αντιανεμικό πανωφόρι");
    equipment.push(english ? "Trekking poles for exposed sections" : "Μπατόν για τα εκτεθειμένα σημεία");
    weatherTip = english
      ? "Strong winds are expected: wear a windproof outer layer."
      : "Αναμένονται δυνατοί άνεμοι: φόρεσε αντιανεμικό πανωφόρι.";
  }

  return `<section class="clothing-advice" aria-label="${english ? "Clothing and equipment suggestions" : "Προτάσεις για ρούχα και εξοπλισμό"}">
      <div class="clothing-advice-heading">
        <span class="clothing-weather-icon">${weatherIcon(weather.code, 20)}</span>
        <div>
          <small>${english ? "WHAT TO WEAR" : "ΤΙ ΝΑ ΦΟΡΕΣΕΙΣ"} · ${weather.temp}°C</small>
          <h2>${outfit.title}</h2>
        </div>
      </div>
      <p class="clothing-summary">${outfit.summary}</p>
      <div class="clothing-advice-list">
        <div>
          <h3>${english ? "Clothing" : "Ρούχα"}</h3>
          <ul class="clothing-items">${outfit.items
            .map(function (item) {
              return `<li><span aria-hidden="true">✓</span>${item}</li>`;
            })
            .join("")}</ul>
        </div>
        <div>
          <h3>${english ? "Equipment" : "Εξοπλισμός"}</h3>
          <ul class="clothing-items">${equipment
            .map(function (item) {
              return `<li><span aria-hidden="true">✓</span>${item}</li>`;
            })
            .join("")}</ul>
        </div>
      </div>
      <p class="clothing-tip">${weatherTip}</p>
    </section>`;
}

function recommendationBadge(isExactMatch) {
    return `<span class="${cls("recommendation-match", isExactMatch ? "exact" : "alternative")}">
      ${isExactMatch ? "Ταιριάζει στις επιλογές σου" : "Κοντινή εναλλακτική με βάση τις επιλογές σου"}
    </span>`;
}

function featuredCard(d, weather, loading, reason, exactMatch, nearbyLabel) {
  return `<article class="destination-card featured clickable" role="button" tabindex="0"
      data-action="openDestination" data-id="${esc(d.id)}" aria-label="${esc(d.name)}">
      <div class="destination-photo">
        <img src="${esc(assetUrl(d.image))}" alt="${esc(d.name)}" loading="lazy">
        ${favoriteButton(d.id)}
        ${weatherBadge(weather, loading)}
      </div>
      <div class="destination-body">
        <div>
          <h3>${esc(d.name)}</h3>
          <p>${esc(d.area)}</p>
        </div>
        <div class="meta">
          <span>${icon("mountain")}${esc(d.activity)}</span>
          <span>${icon("sliders")}${esc(d.difficulty)}</span>
          <span>${icon("clock")}${d.hours} ώρες</span>
        </div>
        ${nearbyLabel ? `<span class="nearby-distance">${esc(nearbyLabel)}</span>` : ""}
        ${exactMatch == null ? "" : recommendationBadge(exactMatch)}
        ${weatherWarning(weather)}
        <div class="reason">${icon("compass")}${esc(reason)}</div>
      </div>
    </article>`;
}

function compactCard(d, weather, note, showFavorite, exactMatch, nearbyLabel) {
  return `<article class="destination-card compact clickable" role="button" tabindex="0"
      data-action="openDestination" data-id="${esc(d.id)}" aria-label="${esc(d.name)}">
      <img class="compact-photo" src="${esc(assetUrl(d.image))}" alt="${esc(d.name)}" loading="lazy">
      <div>
        <h3>${esc(d.name)}</h3>
        <p>${esc(d.area.split(",")[0])} · ${esc(d.difficulty)} · ${d.hours} ώρες</p>
        ${exactMatch == null ? "" : recommendationBadge(exactMatch)}
        ${nearbyLabel ? `<span class="nearby-distance">${esc(nearbyLabel)}</span>` : ""}
        ${note ? `<b>${esc(note)}</b>` : ""}
        ${
          weather
            ? `<span class="${cls("inline-weather", weather.rainy && "rainy")}">
                ${weatherIcon(weather.code, 14)}${weather.temp}° · ${esc(weather.label)}
              </span>`
            : ""
        }
        ${weatherWarning(weather)}
      </div>
      ${showFavorite ? favoriteButton(d.id, "favorite inline") : ""}
    </article>`;
}

function locationControl() {
  var statusMessage = {
    denied:
      S.language === "en"
        ? "Location permission was denied. Allow it in your browser settings or search for a place."
        : "Δεν δόθηκε άδεια τοποθεσίας. Επίτρεψέ την από τις ρυθμίσεις του browser ή αναζήτησε έναν τόπο.",
    timeout:
      S.language === "en"
        ? "Location lookup timed out. Try again or search for a place."
        : "Ο εντοπισμός άργησε. Δοκίμασε ξανά ή αναζήτησε έναν τόπο.",
    unavailable:
      S.language === "en"
        ? "Your location is unavailable. Try again or search for a place."
        : "Η τοποθεσία δεν είναι διαθέσιμη. Δοκίμασε ξανά ή αναζήτησε έναν τόπο.",
    unsupported:
      S.language === "en"
        ? "This browser does not support location. Search for a place instead."
        : "Ο browser δεν υποστηρίζει εντοπισμό τοποθεσίας. Αναζήτησε έναν τόπο."
  }[S.locationStatus];

  return `<div class="location-search-action">
      <button class="location-button" data-action="useMyLocation"
        ${S.locationStatus === "locating" ? "disabled" : ""}>
        ${svgIcon("pin", 18)}
        ${
          S.locationStatus === "locating"
            ? S.language === "en"
              ? "Finding your location…"
              : "Εντοπισμός τοποθεσίας…"
            : S.locationStatus === "ready"
              ? S.language === "en"
                ? "Using my location · tap to clear"
                : "Χρήση τοποθεσίας · πάτησε για κατάργηση"
              : S.language === "en"
                ? "Use my location"
                : "Χρήση της τοποθεσίας μου"
        }
      </button>
      <span class="location-status" role="status" aria-live="polite">${statusMessage || ""}</span>
      <small class="location-privacy">
        ${
          S.language === "en"
            ? "Used only to sort nearby places; not saved."
            : "Χρησιμοποιείται μόνο για κοντινές προτάσεις και δεν αποθηκεύεται."
        }
      </small>
    </div>`;
}

function avatarsHtml(people, max) {
  max = max || 4;
  var shown = people.slice(0, max).map(function (p) {
    return `<i title="${esc(p.name)}">${esc(initials(p.name))}</i>`;
  });
  var extra = people.length > max ? `<i class="more">+${people.length - max}</i>` : "";
  return `<span class="avatars">${shown.join("")}${extra}</span>`;
}

function tripWeatherSummary(weather, tripDate, compact) {
  var english = S.language === "en";
  if (!weather) {
    var unavailableText =
      daysUntil(tripDate) > 13
        ? english
          ? "Forecast available closer to the trip date."
          : "Η πρόγνωση θα είναι διαθέσιμη πιο κοντά στην ημερομηνία."
        : weatherState.loading
          ? english
            ? "Loading forecast for this date…"
            : "Φόρτωση πρόγνωσης για αυτή την ημερομηνία…"
          : weatherState.error
            ? english
              ? "Forecast is unavailable right now."
              : "Η πρόγνωση δεν είναι διαθέσιμη αυτή τη στιγμή."
            : english
              ? "No forecast available for this date."
              : "Δεν υπάρχει πρόγνωση για αυτή την ημερομηνία.";
    return `<div class="${cls("trip-weather-summary", compact && "compact", "unavailable")}">
        ${svgIcon("warning", 15)}<span>${unavailableText}</span>
      </div>`;
  }

  var min = weather.min == null ? weather.temp : weather.min;
  var max = weather.max == null ? weather.temp : weather.max;
  var temperatureText = english
    ? `High ${max}° · Low ${min}°`
    : `Μέγιστη ${max}° · Ελάχιστη ${min}°`;
  var forecastDetails = english
    ? `Trip-date forecast · ${formatDay(tripDate)} · ${weather.rain}% chance of rain · ${weather.wind} km/h wind`
    : `Πρόγνωση για την ημερομηνία · ${formatDay(tripDate)} · ${weather.rain}% πιθανότητα βροχής · άνεμος ${weather.wind} km/h`;

  return `<div class="${cls("trip-weather-summary", compact && "compact")}">
      ${weatherIcon(weather.code, compact ? 16 : 18)}
      <span>
        <b>${esc(weather.label)} · ${temperatureText}</b>
        <small>${esc(forecastDetails)}</small>
      </span>
    </div>`;
}

function tripCardHtml(trip) {
  var d = getDestination(trip.destinationId);
  if (!d) return "";
  var weather = weatherOf(d.id, trip.date);
  var joined = isParticipant(trip);
  var status = isOrganizer(trip)
    ? "Διοργανωτής"
    : joined
      ? "Συμμετέχεις"
      : S.language === "en"
        ? "Open to join"
        : "Ανοιχτή συμμετοχή";
  return `<article class="trip-card clickable" role="button" tabindex="0"
      data-action="openTrip" data-id="${esc(trip.id)}"
      aria-label="${esc(d.name)}, ${esc(formatDay(trip.date))}">
      <img src="${esc(assetUrl(d.image))}" alt="${esc(d.name)}" loading="lazy">
      <div class="trip-card-body">
        <span class="trip-date">${esc(formatDay(trip.date))} · ${esc(trip.time)}</span>
        <h3>${esc(d.name)}</h3>
        <p>${esc(trip.meetingPoint)}</p>
        ${tripWeatherSummary(weather, trip.date, true)}
        ${weatherWarning(weather)}
        <div class="trip-card-foot">
          ${avatarsHtml(trip.participants, 3)}
          <span class="${cls("status", joined && "joined")}">
            ${esc(status)}
          </span>
        </div>
      </div>
    </article>`;
}

function sheetHtml(title, body, action) {
  return `<div class="filter-layer" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <button class="scrim" data-action="closeSheet" aria-label="Κλείσιμο"></button>
      <section class="filter-sheet">
        <div class="grabber"></div>
        <header>
          <h2>${esc(title)}</h2>
          ${
            action ||
            `<button class="sheet-close" data-action="closeSheet" aria-label="Κλείσιμο">
              ${svgIcon("close")}
            </button>`
          }
        </header>
        ${body}
      </section>
    </div>`;
}

function emptyState(iconHtml, title, text, action) {
  return `<div class="empty-state">
      <span>${iconHtml}</span>
      <h2>${esc(title)}</h2>
      ${text ? `<p>${esc(text)}</p>` : ""}
      ${action || ""}
    </div>`;
}

var NAV_TABS = [
  { id: "home", label: "Αρχική", icon: "mountain" },
  { id: "explore", label: "Αναζήτηση", icon: "search" },
  { id: "trips", label: "Εκδρομές", svg: "users" },
  { id: "favorites", label: "Αγαπημένα", icon: "heart" },
  { id: "profile", label: "Προφίλ", icon: "user" }
];

var NAV_PARENT = {
  destination: "explore",
  trip: "trips",
  createTrip: "trips",
  onboarding: "profile"
};

function bottomNav() {
  var name = route().name;
  var isTab = NAV_TABS.some(function (t) {
    return t.id === name;
  });
  var active = isTab ? name : NAV_PARENT[name];
  var buttons = NAV_TABS.map(function (tab) {
    var on = active === tab.id;
    return `<button class="${on ? "active" : ""}" data-action="navTab" data-tab="${tab.id}"
        ${on ? 'aria-current="page"' : ""}>
        <span>${tab.icon ? icon(tab.icon) : svgIcon(tab.svg)}</span>${tab.label}
      </button>`;
  });
  return `<nav class="bottom-nav" aria-label="Κύριο μενού">${buttons.join("")}</nav>`;
}

function toastHtml() {
  if (!S.toast) return "";
  return `<div class="toast" role="status">${esc(S.toast)}</div>`;
}

function authPromptHtml() {
  if (!S.authPrompt) return "";
  return sheetHtml(
    "Χρειάζεσαι λογαριασμό",
    `<p class="sheet-text">${esc(S.authPrompt)}</p>
      <button class="button button-dark" data-action="promptSignup">Δημιουργία λογαριασμού</button>
      <button class="text-button" data-action="promptLogin">Έχω λογαριασμό — Σύνδεση</button>`
  );
}

/* --------------------------------------------------------------------------
   01 ΚΑΛΩΣΟΡΙΣΜΑ
   -------------------------------------------------------------------------- */
function welcomeScreen() {
  return `<main class="welcome">
      <div class="welcome-inner">
        <div class="brand" aria-label="Treko">
          ${icon("brandCircle", "brand-circle")}
          <i class="brand-mountain"></i>
          <i class="brand-word"></i>
        </div>

        <div class="hero-stage">
          <section class="hero-art">
            <div class="hero-label">STAY PEAKY.</div>
            <img src="${assetUrl('assets/hero.jpg')}" alt="Τρεις πεζοπόροι ανεβαίνουν ένα βουνό">
          </section>
        </div>

        <section class="welcome-copy">
          <h1>Βρες πού θέλεις να πας. Βρες την παρέα σου.</h1>
          <p>
            Προτάσεις εκδρομών στην Ελλάδα, πρόγνωση καιρού και ομαδικές εξορμήσεις — όλα σε ένα
            μέρος.
          </p>
        </section>

        <div class="welcome-actions">
          <button class="button button-light" data-action="goSignup">Δημιουργία λογαριασμού</button>
          <button class="button button-outline" data-action="goLogin">Σύνδεση</button>
          <button class="button button-outline guest-button" data-action="continueAsGuest">
            Συνέχεια χωρίς λογαριασμό
          </button>
        </div>
      </div>
    </main>`;
}

/* --------------------------------------------------------------------------
   02 ΕΓΓΡΑΦΗ / ΣΥΝΔΕΣΗ
   -------------------------------------------------------------------------- */
function fieldHtml(opts) {
  var error = opts.error;
  return `<label class="${cls("field", error && "has-error")}">
      <span>${esc(opts.label)}</span>
      <div class="input-shell">
        ${icon(opts.icon)}
        <input type="${opts.type || "text"}" name="${opts.name}" data-field="${opts.name}"
          placeholder="${esc(opts.placeholder)}" value="${esc(opts.value || "")}"
          ${opts.autoComplete ? `autocomplete="${opts.autoComplete}"` : ""}
          ${opts.required ? "required" : ""}
          aria-invalid="${!!error}">
      </div>
      ${
        error
          ? `<small class="error" role="alert">${esc(error)}</small>`
          : opts.hint
            ? `<small>${esc(opts.hint)}</small>`
            : ""
      }
    </label>`;
}

function signupScreen() {
  var d = S.ui.signupDraft || { name: "", email: "", password: "", accepted: true };
  var e = S.ui.submitted ? S.ui.errors || {} : {};
  return `<main class="paper-page auth-page">
      <div class="form-layout">
        ${backButton()}
        <header class="signup-heading">
          <h1>Δημιουργία λογαριασμού</h1>
          <p>Χρειαζόμαστε μόνο τα απαραίτητα. Εξηγούμε γιατί ζητάμε κάθε στοιχείο.</p>
        </header>

        <form class="signup-form" data-action="submitSignup" novalidate>
          <div class="fields">
            ${fieldHtml({
              label: "Εμφανιζόμενο όνομα",
              name: "name",
              placeholder: "π.χ. Μαρία Κ.",
              icon: "user",
              hint: "Το βλέπουν οι υπόλοιποι στις ομαδικές εκδρομές.",
              value: d.name,
              autoComplete: "nickname",
              error: e.name
            })}
            ${fieldHtml({
              label: "Email",
              name: "email",
              placeholder: "maria@email.com",
              icon: "mail",
              type: "email",
              required: true,
              hint: "Για επιβεβαίωση και ειδοποιήσεις εκδρομών.",
              value: d.email,
              autoComplete: "email",
              error: e.email
            })}
            ${fieldHtml({
              label: "Κωδικός πρόσβασης",
              name: "password",
              placeholder: "••••••••••",
              icon: "lock",
              type: "password",
              value: d.password,
              autoComplete: "new-password",
              error: e.password
            })}
          </div>

          <label class="terms">
            <input type="checkbox" name="accepted" data-field="accepted"
              ${d.accepted ? "checked" : ""}>
            <span class="check">${icon("check")}</span>
            <span>Αποδέχομαι τους Όρους Χρήσης και την Πολιτική Απορρήτου.</span>
          </label>

          <div class="signup-bottom">
            <div class="privacy-note">
              ${icon("shield")}
              <span>Δεν ζητάμε ηλικία ή άλλα ευαίσθητα στοιχεία.</span>
            </div>
            <button class="button button-dark" type="submit" ${d.accepted ? "" : "disabled"}>
              Συνέχεια
            </button>
            <p class="login-link">
              Έχεις ήδη λογαριασμό;
              <button type="button" data-action="replaceLogin">Σύνδεση</button>
            </p>
          </div>
        </form>
      </div>
    </main>`;
}

function loginScreen() {
  var d = S.ui.loginDraft || { email: "", password: "" };
  return `<main class="paper-page auth-page">
      <div class="form-layout">
        ${backButton()}
        <header class="signup-heading">
          <h1>Καλώς ήρθες ξανά</h1>
          <p>Συνδέσου για να δεις τις προτάσεις, τα αγαπημένα και τις εκδρομές σου.</p>
        </header>
        <form class="signup-form" data-action="submitLogin" novalidate>
          <div class="fields">
            ${fieldHtml({
              label: "Email",
              name: "email",
              placeholder: "maria@email.com",
              icon: "mail",
              type: "email",
              value: d.email,
              autoComplete: "email"
            })}
            ${fieldHtml({
              label: "Κωδικός πρόσβασης",
              name: "password",
              placeholder: "••••••••••",
              icon: "lock",
              type: "password",
              value: d.password,
              autoComplete: "current-password",
              error: S.ui.formError
            })}
          </div>
          <div class="signup-bottom">
            <div class="privacy-note">
              ${icon("shield")}
              <span>Τα στοιχεία σου αποθηκεύονται μόνο σε αυτή τη συσκευή.</span>
            </div>
            <button class="button button-dark" type="submit">Σύνδεση</button>
            <p class="login-link">
              Δεν έχεις λογαριασμό;
              <button type="button" data-action="replaceSignup">Δημιουργία</button>
            </p>
          </div>
        </form>
      </div>
    </main>`;
}

/* --------------------------------------------------------------------------
   03 ΕΡΩΤΗΜΑΤΟΛΟΓΙΟ ΠΡΟΤΙΜΗΣΕΩΝ
   -------------------------------------------------------------------------- */
var TRAIL_OPTIONS = [
  { name: "Κορυφές", icon: "peaks" },
  { name: "Φαράγγια", svg: "elevation" },
  { name: "Δασικά μονοπάτια", icon: "tree" },
  { name: "Λίμνες & ποτάμια", icon: "droplet" },
  { name: "Πέτρινα χωριά", svg: "landmark" },
  { name: "Συνδυασμός", icon: "layers" }
];

var DIFFICULTY_TEXT = {
  Εύκολη: "Ομαλά μονοπάτια, μικρή υψομετρική, ιδανικό για αρχάριους",
  Μέτρια: "Ανηφόρες και κατηφόρες, έως ~800 m υψομετρική",
  Δύσκολη: "Μεγάλες αναβάσεις, απαιτεί καλή φυσική κατάσταση"
};

var DURATION_TEXT = {
  "Λίγες ώρες": "Έως 3 ώρες περπάτημα",
  "Μισή μέρα": "Περίπου 4–5 ώρες στο μονοπάτι",
  "Ολόκληρη μέρα": "6+ ώρες, πρωί μέχρι απόγευμα"
};

var COMPANY_OPTIONS = [
  { name: "Με ομάδα", text: "Θέλω να βρίσκω ομαδικές πεζοπορίες και νέα παρέα", svg: "users" },
  { name: "Με φίλους", text: "Οργανώνω πεζοπορίες με τη δική μου παρέα", icon: "user" },
  { name: "Μόνος/η", text: "Περπατάω στο δικό μου ρυθμό", icon: "compass" }
];

function optionButton(opts) {
  return `<button class="${cls("landscape-option", opts.active && "active")}"
      data-action="${opts.action}" data-value="${esc(opts.value)}" aria-pressed="${!!opts.active}">
      <span>${opts.iconHtml}</span>
      <b>${esc(opts.label)}</b>
      ${opts.text ? `<small>${esc(opts.text)}</small>` : ""}
    </button>`;
}

function onboardingDraft() {
  if (!S.ui.onboarding) {
    var user = currentUser();
    var prefs = user ? user.prefs : EMPTY_PREFS;
    S.ui.onboarding = {
      step: 0,
      trails: prefs.trails.slice(),
      difficulty: prefs.difficulty,
      duration: prefs.duration,
      company: prefs.company
    };
  }
  return S.ui.onboarding;
}

function onboardingSteps(draft) {
  return [
    {
      title: "Τι μονοπάτια σε τραβούν στο βουνό;",
      text: "Μπορείς να διαλέξεις περισσότερα από ένα. Αλλάζει ανά πάσα στιγμή από το προφίλ σου.",
      single: false,
      content: TRAIL_OPTIONS.map(function (o) {
        return optionButton({
          active: draft.trails.indexOf(o.name) !== -1,
          action: "toggleTrail",
          value: o.name,
          iconHtml: o.icon ? icon(o.icon) : svgIcon(o.svg, 22),
          label: o.name
        });
      }).join("")
    },
    {
      title: "Πόσο απαιτητική πεζοπορία θέλεις;",
      text: "Διάλεξε το επίπεδο που σου ταιριάζει. Θα βλέπεις πρώτα αυτές τις διαδρομές.",
      single: true,
      content: DIFFICULTIES.map(function (d) {
        return optionButton({
          active: draft.difficulty === d,
          action: "pickDifficulty",
          value: d,
          iconHtml: icon("sliders"),
          label: d,
          text: DIFFICULTY_TEXT[d]
        });
      }).join("")
    },
    {
      title: "Πόση ώρα θέλεις να περπατάς;",
      text: "Η συνολική διάρκεια της πεζοπορίας, μαζί με τις στάσεις.",
      single: true,
      content: DURATIONS.map(function (d) {
        return optionButton({
          active: draft.duration === d,
          action: "pickDuration",
          value: d,
          iconHtml: icon("clock"),
          label: d,
          text: DURATION_TEXT[d]
        });
      }).join("")
    },
    {
      title: "Με ποιον ανεβαίνεις στο βουνό;",
      text: "Αν σου αρέσει η παρέα, θα σου προτείνουμε ομαδικές πεζοπορίες όπου μπορείς να συμμετέχεις.",
      single: true,
      content: COMPANY_OPTIONS.map(function (o) {
        return optionButton({
          active: draft.company === o.name,
          action: "pickCompany",
          value: o.name,
          iconHtml: o.icon ? icon(o.icon) : svgIcon(o.svg, 22),
          label: o.name,
          text: o.text
        });
      }).join("")
    }
  ];
}

function onboardingScreen(edit) {
  var draft = onboardingDraft();
  var steps = onboardingSteps(draft);
  var current = steps[draft.step];
  var last = draft.step === steps.length - 1;
  var dots = steps
    .map(function (_, i) {
      return `<i class="${i <= draft.step ? "done" : ""}"></i>`;
    })
    .join("");
  var progressLabel =
    S.language === "en"
      ? "Question " + (draft.step + 1) + " of " + steps.length
      : "Ερώτηση " + (draft.step + 1) + " από " + steps.length;
  var progressCount =
    S.language === "en"
      ? draft.step + 1 + " of " + steps.length
      : draft.step + 1 + " από " + steps.length;

  return `<main class="paper-page onboarding-page">
      <div class="preferences-layout">
        <div class="progress-row">
          ${
            draft.step > 0 || edit
              ? backButton("onboardingBack")
              : '<span class="back-placeholder"></span>'
          }
          <div class="progress" aria-label="${progressLabel}">
            ${dots}
          </div>
          <span>${progressCount}</span>
        </div>

        <header class="preferences-heading">
          <h1>${esc(current.title)}</h1>
          <p>${esc(current.text)}</p>
        </header>

        <div class="${cls("landscape-grid", current.single && "single")}">${current.content}</div>

        <div class="preferences-actions">
          <button class="button button-dark" data-action="onboardingNext">
            ${last ? (edit ? "Αποθήκευση" : "Δες τις πεζοπορίες σου") : "Συνέχεια"}
          </button>
          <button class="text-button" data-action="onboardingNext">Παράλειψη</button>
        </div>
      </div>
    </main>`;
}

/* --------------------------------------------------------------------------
   ΕΙΔΟΠΟΙΗΣΕΙΣ
   -------------------------------------------------------------------------- */
function notificationItems() {
  var items = [];
  S.trips
    .filter(function (t) {
      return isParticipant(t) && t.date >= todayISO() && daysUntil(t.date) <= 7;
    })
    .sort(function (a, b) {
      return a.date.localeCompare(b.date);
    })
    .forEach(function (t) {
      var d = getDestination(t.destinationId);
      if (!d) return;
      items.push({
        id: "soon-" + t.id,
        tripId: t.id,
        title: relativeDay(t.date) + ": " + d.name,
        text: "Συνάντηση " + t.time + " — " + t.meetingPoint
      });
      var w = weatherOf(d.id, t.date);
      if (w && w.rainy) {
        items.push({
          id: "rain-" + t.id,
          tripId: t.id,
          title: "Πιθανή βροχή στο " + d.name,
          text: w.rain + "% πιθανότητα βροχής την " + formatDay(t.date) + ". Πάρε αδιάβροχο.",
          warn: true
        });
      }
    });
  return items;
}

function notificationsSheet() {
  var items = notificationItems();
  var body =
    items.length === 0
      ? `<p class="sheet-text">
          Δεν έχεις νέες ειδοποιήσεις. Μπες σε μια ομαδική εκδρομή για να λαμβάνεις υπενθυμίσεις και
          ειδοποιήσεις καιρού.
        </p>`
      : `<div class="notification-list">
          ${items
            .map(function (n) {
              return `<button class="${cls("notification", n.warn && "warn")}"
                data-action="openTripFromNotification" data-id="${esc(n.tripId)}">
                <span>${n.warn ? svgIcon("warning", 18) : svgIcon("calendar", 18)}</span>
                <div>
                  <b>${esc(n.title)}</b>
                  <small>${esc(n.text)}</small>
                </div>
                ${svgIcon("chevron", 18)}
              </button>`;
            })
            .join("")}
        </div>`;
  return sheetHtml("Ειδοποιήσεις", body);
}

/* --------------------------------------------------------------------------
   04 ΑΡΧΙΚΗ
   -------------------------------------------------------------------------- */
function homeScreen() {
  var user = currentUser();
  var prefs = user ? user.prefs : EMPTY_PREFS;
  var date = S.ui.homeDate;
  var activity = S.ui.homeActivity;
  var saturday = nextSaturday();
  var hasPreferences =
    prefs.trails.length > 0 || !!prefs.difficulty || !!prefs.duration || !!prefs.company;

  var ranked = DESTINATIONS.filter(function (d) {
    return activity === "Όλα" || d.activity === activity;
  })
    .map(function (d) {
      var openGroupTrips = openTripsFor(d.id, S.trips).length;
      var weather = weatherOf(d.id, date);
      var r = recommend(d, prefs, weather, openGroupTrips);
      return {
        d: d,
        weather: weather,
        score: r.score,
        reason: r.reason,
        exactMatch: hasPreferences ? matchesPreferences(d, prefs, openGroupTrips) : null,
        distance: S.location ? distanceKm(S.location.lat, S.location.lon, d.lat, d.lon) : null
      };
    })
    .sort(function (a, b) {
      if (S.location) return a.distance - b.distance || b.score - a.score;
      return Number(b.exactMatch) - Number(a.exactMatch) || b.score - a.score;
    });

  var list = S.ui.homeShowAll ? ranked : ranked.slice(0, 5);
  var first = list[0];
  var rest = list.slice(1);

  var upcoming = S.trips
    .filter(function (t) {
      return t.date >= todayISO();
    })
    .sort(function (a, b) {
      return a.date.localeCompare(b.date);
    })
    .slice(0, 6);

  var notifications = notificationItems();
  var showPrefsCallout = !hasPreferences;

  var chips = ["Όλα"].concat(ACTIVITIES).map(function (chip) {
    return `<button class="${activity === chip ? "active" : ""}"
        data-action="setHomeActivity" data-value="${esc(chip)}">${esc(chip)}</button>`;
  });

  return `<main class="paper-page home-page">
      <div class="home-layout">
        <header class="home-heading top-bar">
          <div>
            <span>${greeting()}, ${esc(
              isGuest() ? "επισκέπτη" : user ? user.name.split(" ")[0] : ""
            )}</span>
            <h1>Πού θέλεις να πας;</h1>
          </div>
          <button class="circle-button" aria-label="Ειδοποιήσεις" data-action="openNotifications">
            ${icon("bell")}
            ${notifications.length > 0 ? '<i class="dot"></i>' : ""}
          </button>
        </header>

        <div class="search-box">
          ${icon("search")}
          <button class="search-trigger" data-action="goExploreFocus">
            Αναζήτηση μέρους ή περιοχής
          </button>
          <button class="filter-button" data-action="goExploreFilters" aria-label="Άνοιγμα φίλτρων">
            ${icon("filter")}
          </button>
        </div>
        ${locationControl()}

        <div class="category-scroll">
          <button class="${date ? "active" : ""}" data-action="toggleHomeDate"
            aria-pressed="${!!date}">${esc(formatDay(saturday))}</button>
          ${chips.join("")}
        </div>

        ${
          date
            ? `<p class="context-note">
                Προτάσεις και καιρός για ${esc(formatDay(date))}. Πάτησε ξανά την ημερομηνία για
                σήμερα.
              </p>`
            : ""
        }

        <div class="section-title">
          <h2>${
            S.location
              ? S.language === "en"
                ? "Closest options to you"
                : "Κοντινότερες επιλογές σε εσένα"
              : S.language === "en"
                ? "Recommended for you"
                : "Προτείνεται για εσένα"
          }</h2>
          ${
            ranked.length > 5
              ? `<button data-action="toggleShowAll">${
                  S.ui.homeShowAll ? "Λιγότερα" : "Όλα"
                }</button>`
              : ""
          }
        </div>
        ${
          hasPreferences
            ? `<p class="recommendation-note">
                Οι ακριβείς αντιστοιχίες εμφανίζονται πρώτες. Αν είναι λιγότερες από 5, συμπληρώνουμε
                τις προτάσεις με τις κοντινότερες εναλλακτικές.
              </p>`
            : ""
        }

        ${
          showPrefsCallout
            ? `<button class="prefs-callout" data-action="editPrefs">
                ${icon("compass")}
                <span>Πες μας τι πεζοπορίες σου αρέσουν για πιο προσωπικές προτάσεις</span>
                ${svgIcon("chevron", 18)}
              </button>`
            : ""
        }

        ${
          first
            ? `<div class="feed">
                ${featuredCard(
                  first.d,
                  first.weather,
                  weatherState.loading,
                  first.reason,
                  first.exactMatch,
                  S.location
                    ? S.language === "en"
                      ? Math.round(first.distance) + " km from your current location"
                      : Math.round(first.distance) + " χλμ. από την τρέχουσα τοποθεσία σου"
                    : null
                )}
                <div class="feed-list">
                  ${rest
                    .map(function (item) {
                      return compactCard(
                        item.d,
                        item.weather,
                        item.reason,
                        false,
                        item.exactMatch,
                        S.location
                          ? S.language === "en"
                            ? Math.round(item.distance) + " km from your current location"
                            : Math.round(item.distance) + " χλμ. από την τρέχουσα τοποθεσία σου"
                          : null
                      );
                    })
                    .join("")}
                </div>
              </div>`
            : emptyState(
                icon("search"),
                hasPreferences
                  ? "Δεν βρέθηκαν προορισμοί με όλες τις προτιμήσεις σου"
                  : "Δεν βρέθηκαν προορισμοί",
                hasPreferences
                  ? "Αλλάξτε τις προτιμήσεις ή τη δραστηριότητα για να δείτε περισσότερες προτάσεις."
                  : "Δοκίμασε άλλη δραστηριότητα.",
                hasPreferences
                  ? '<button class="button button-dark" data-action="editPrefs">Επεξεργασία προτιμήσεων</button>'
                  : ""
              )
        }
        ${
          S.location
            ? `<p class="nearby-places-hint">
                ${
                  S.language === "en"
                    ? "Distances are straight-line estimates, not road distances."
                    : "Οι αποστάσεις είναι σε ευθεία γραμμή, όχι οδικές."
                }
              </p>`
            : ""
        }

        <div class="section-title">
          <h2>Ομαδικές εκδρομές σύντομα</h2>
          <button data-action="navTab" data-tab="trips">Όλες</button>
        </div>
        <div class="trip-scroll">
          ${upcoming.map(tripCardHtml).join("")}
        </div>
      </div>
    </main>`;
}

/* --------------------------------------------------------------------------
   05 ΑΝΑΖΗΤΗΣΗ & ΦΙΛΤΡΑ
   -------------------------------------------------------------------------- */
function filterSheet() {
  if (!S.ui.filterDraft) S.ui.filterDraft = JSON.parse(JSON.stringify(S.filters));
  var draft = S.ui.filterDraft;

  var count = DESTINATIONS.filter(function (d) {
    return matchesFilters(d, draft, S.trips, weatherOf(d.id, null));
  }).length;
  if (count === 0 && draft.query && findSearchLocation(draft.query)) {
    var filtersWithoutQuery = Object.assign({}, draft, { query: "" });
    count = Math.min(
      5,
      DESTINATIONS.filter(function (d) {
        return matchesFilters(d, filtersWithoutQuery, S.trips, weatherOf(d.id, null));
      }).length
    );
  }

  var groups = [
    { title: "Περιοχή", key: "regions", items: REGIONS },
    { title: "Δραστηριότητα", key: "activities", items: ACTIVITIES },
    { title: "Δυσκολία", key: "difficulties", items: DIFFICULTIES },
    { title: "Διάρκεια", key: "durations", items: DURATIONS }
  ];

  var groupsHtml = groups
    .map(function (group) {
      var chips = group.items
        .map(function (item) {
          var selected = draft[group.key].indexOf(item) !== -1;
          return `<button class="${selected ? "selected" : ""}" aria-pressed="${selected}"
            data-action="toggleFilter" data-key="${group.key}" data-value="${esc(item)}">
            ${esc(item)}
          </button>`;
        })
        .join("");
      return `<div class="filter-group">
          <h3>${esc(group.title)}</h3>
          <div class="filter-chips">${chips}</div>
        </div>`;
    })
    .join("");

  var weatherChips = [
    ["avoid-rain", "Απόφυγε τη βροχή"],
    ["any", "Δεν με πειράζει η βροχή"]
  ]
    .map(function (pair) {
      var selected = draft.weather === pair[0];
      return `<button class="${selected ? "selected" : ""}" aria-pressed="${selected}"
        data-action="setFilterWeather" data-value="${pair[0]}">${esc(pair[1])}</button>`;
    })
    .join("");

  var body = `${groupsHtml}
    <div class="filter-group">
      <h3>Καιρός</h3>
      <div class="filter-chips">${weatherChips}</div>
    </div>
    <label class="toggle-row">
      <span>Μόνο με διαθέσιμη ομαδική εκδρομή</span>
      <input type="checkbox" data-action="toggleGroupOnly" ${draft.groupOnly ? "checked" : ""}>
      <i></i>
    </label>
    <button class="button button-dark" data-action="applyFilters" ${count === 0 ? "disabled" : ""}>
      ${
        count === 0
          ? "Κανένα αποτέλεσμα"
          : "Εμφάνιση " + count + " " + (count === 1 ? "αποτελέσματος" : "αποτελεσμάτων")
      }
    </button>`;

  return sheetHtml(
    "Φίλτρα",
    body,
    '<button data-action="clearFilterDraft">Καθαρισμός φίλτρων</button>'
  );
}

function exploreScreen() {
  var user = currentUser();
  var f = S.filters;

  var allResults = DESTINATIONS.map(function (d) {
    var weather = weatherOf(d.id, null);
    var r = recommend(
      d,
      user ? user.prefs : EMPTY_PREFS,
      weather,
      openTripsFor(d.id, S.trips).length
    );
    return { d: d, weather: weather, score: r.score, reason: r.reason };
  });
  var results = allResults
    .filter(function (r) {
      return matchesFilters(r.d, f, S.trips, r.weather);
    })
    .sort(function (a, b) {
      return b.score - a.score;
    });
  var searchedLocation = f.query ? findSearchLocation(f.query) : null;
  var nearbyLocation = S.location || searchedLocation;
  var nearbyPlaces = nearbyLocation ? nearbySearchPlaces(nearbyLocation, 10) : [];

  if (nearbyLocation) {
    var filtersWithoutQuery = Object.assign({}, f, { query: "" });
    results = allResults
      .filter(function (r) {
        return matchesFilters(r.d, filtersWithoutQuery, S.trips, r.weather);
      })
      .map(function (r) {
        return Object.assign({}, r, {
          distance: distanceKm(nearbyLocation.lat, nearbyLocation.lon, r.d.lat, r.d.lon)
        });
      })
      .sort(function (a, b) {
        return a.distance - b.distance || b.score - a.score;
      })
      .slice(0, 5);
  }
  var nearbyName = nearbyLocation
    ? S.location
      ? S.language === "en"
        ? "your current location"
        : "την τρέχουσα τοποθεσία σου"
      : searchLocationName(nearbyLocation)
    : "";

  var activeCount = activeFilterCount(f);

  var chips = [];
  ["regions", "activities", "difficulties", "durations"].forEach(function (key) {
    f[key].forEach(function (value) {
      chips.push({ label: value, key: key, value: value });
    });
  });
  if (f.weather === "avoid-rain") chips.push({ label: "Χωρίς βροχή", key: "weather" });
  if (f.groupOnly) chips.push({ label: "Με ομαδική εκδρομή", key: "groupOnly" });

  return `<main class="paper-page">
      <div class="home-layout">
        <header class="home-heading top-bar stacked">
          <h1>Αναζήτηση</h1>
          <div class="search-box">
            ${icon("search")}
            <input data-field="query" aria-label="Αναζήτηση"
              placeholder="Αναζήτηση μέρους ή περιοχής" value="${esc(f.query)}">
            ${
              f.query
                ? `<button class="clear-search" data-action="clearQuery"
                    aria-label="Καθαρισμός αναζήτησης">${svgIcon("close", 16)}</button>`
                : ""
            }
            <button class="filter-button" data-action="openFilters" aria-label="Άνοιγμα φίλτρων">
              ${icon("filter")}
              ${activeCount > 0 ? `<i class="count">${activeCount}</i>` : ""}
            </button>
          </div>
          ${locationControl()}
        </header>

        ${
          chips.length
            ? `<div class="category-scroll">
                ${chips
                  .map(function (chip) {
                    return `<button class="active removable" data-action="removeFilterChip"
                      data-key="${chip.key}" data-value="${esc(chip.value || "")}">
                      ${esc(chip.label)}${svgIcon("close", 14)}
                    </button>`;
                  })
                  .join("")}
              </div>`
            : ""
        }

        <div class="section-title">
          <h2>${
            nearbyLocation
              ? S.language === "en"
                ? "Closest places to " + nearbyName + " (" + results.length + ")"
                : S.location
                  ? "Κοντινότερες επιλογές από " + nearbyName + " (" + results.length + ")"
                  : "Κοντινότερες επιλογές στην " + nearbyName + " (" + results.length + ")"
              : results.length + " " + (results.length === 1 ? "προορισμός" : "προορισμοί")
          }</h2>
          ${
            activeCount > 0 || f.query
              ? '<button data-action="clearAllFilters">Καθαρισμός</button>'
              : ""
          }
        </div>

        ${
          results.length
            ? `<div class="results-grid">
                ${results
                  .map(function (r) {
                    var nearbyLabel = nearbyLocation
                      ? S.language === "en"
                        ? Math.round(r.distance) + " km from " + nearbyName
                        : "χλμ. από " + nearbyName
                      : null;
                    return compactCard(r.d, r.weather, r.reason, true, undefined, nearbyLabel);
                  })
                  .join("")}
              </div>`
            : emptyState(
                icon("search"),
                nearbyLocation
                  ? S.language === "en"
                    ? "No nearby destinations match your filters"
                    : "Δεν υπάρχουν κοντινοί προορισμοί με αυτά τα φίλτρα"
                  : "Δεν βρέθηκε κάτι",
                nearbyLocation
                  ? S.language === "en"
                    ? "Try removing a filter to see nearby destinations."
                    : "Αφαίρεσε κάποιο φίλτρο για να δεις κοντινούς προορισμούς."
                  : "Δοκίμασε άλλη λέξη ή λιγότερα φίλτρα.",
                `<button class="button button-dark" data-action="clearAllFilters">
                  Καθαρισμός όλων
                </button>`
              )
        }
        ${
          nearbyLocation
            ? `<p class="gazetteer-credit">
                ${
                  S.language === "en"
                    ? "Place-name data: "
                    : "Δεδομένα τοπωνυμίων: "
                }
                <a href="https://www.geonames.org/" target="_blank" rel="noreferrer">GeoNames</a>
                · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
              </p>`
            : ""
        }
        ${
          nearbyPlaces.length
            ? `<section class="nearby-places" aria-labelledby="nearby-places-title">
                <div class="section-title">
                  <h2 id="nearby-places-title">${
                    S.language === "en"
                      ? "Nearby towns and villages"
                      : "Κοντινές πόλεις και χωριά"
                  }</h2>
                  <span>${nearbyPlaces.length}</span>
                </div>
                <p class="nearby-places-hint">${
                  S.language === "en"
                    ? "Choose a place to see what is nearby."
                    : "Επίλεξε έναν τόπο για να δεις τι υπάρχει κοντά του."
                }</p>
                <div class="nearby-place-list">
                  ${nearbyPlaces
                    .map(function (result) {
                      var placeName = searchLocationName(result.place);
                      var population = result.place.population
                        ? new Intl.NumberFormat(S.language === "en" ? "en" : "el-GR").format(
                            result.place.population
                          ) +
                          (S.language === "en" ? " residents" : " κάτοικοι")
                        : S.language === "en"
                          ? "Populated place"
                          : "Οικισμός";
                      return `<button class="nearby-place" data-action="searchNearPlace"
                          data-value="${esc(placeName)}">
                          <span class="nearby-place-copy">
                            <strong>${esc(placeName)}</strong>
                            <small>${esc(population)}</small>
                          </span>
                          <span class="nearby-distance">
                            ${Math.round(result.distance)} ${
                              S.language === "en" ? "km away" : "χλμ. μακριά"
                            }
                          </span>
                        </button>`;
                    })
                    .join("")}
                </div>
                <p class="gazetteer-credit">
                  ${S.language === "en" ? "Place-name data: " : "Δεδομένα τοπωνυμίων: "}
                  <a href="https://www.geonames.org/" target="_blank" rel="noreferrer">GeoNames</a>
                  · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
                </p>
              </section>`
            : ""
        }
      </div>
    </main>`;
}

/* --------------------------------------------------------------------------
   06 ΣΕΛΙΔΑ ΠΡΟΟΡΙΣΜΟΥ (+ 07 καιρός 7 ημερών)
   -------------------------------------------------------------------------- */
function destinationPhotos(destination) {
  return [
    {
      image: destination.image,
      credit: destination.imageCredit,
      license: destination.imageLicense,
      licenseUrl: destination.imageLicenseUrl,
      sourceUrl: destination.imageSourceUrl
    }
  ].concat(destination.gallery || []);
}

function destinationRouteUrl(destination) {
  var route = destination.route;
  var params = [
    "api=1",
    "origin=" + encodeURIComponent(route.start),
    "destination=" + encodeURIComponent(route.end),
    "travelmode=walking"
  ];
  if (route.waypoints && route.waypoints.length) {
    params.push("waypoints=" + encodeURIComponent(route.waypoints.join("|")));
  }
  return "https://www.google.com/maps/dir/?" + params.join("&");
}

function distanceRouteButton(destination) {
  var route = destination.route;
  var english = S.language === "en";
  var routeVia =
    route.waypoints && route.waypoints.length
      ? english
        ? ` via ${esc(route.waypoints.join(", "))}`
        : ` μέσω ${esc(route.waypoints.join(", "))}`
      : "";
  var label = english
    ? `Open walking route in Google Maps from ${esc(route.start)}${routeVia} to ${esc(route.end)}`
    : `Άνοιγμα πεζοπορικής διαδρομής στους Χάρτες Google από ${esc(
        route.start
      )}${routeVia} έως ${esc(route.end)}`;

  return `<a class="distance-route-button" href="${esc(
    destinationRouteUrl(destination)
  )}" target="_blank" rel="noopener noreferrer" aria-label="${label}">
      <b>${destination.distanceApproximate ? "≈ " : ""}${esc(destination.distanceKm)} km</b>
      <span>${english ? "View walking route" : "Δες τη διαδρομή"}</span>
    </a>`;
}

function photoCarousel(destination, carouselId, small, overlay) {
  var photos = destinationPhotos(destination);
  var english = S.language === "en";
  var indexes = S.ui.photoIndexes || {};
  var index = Number(indexes[carouselId]) || 0;
  index = ((index % photos.length) + photos.length) % photos.length;
  var photo = photos[index];
  var count = photos.length;

  return `<div class="${cls("detail-hero", "photo-carousel", small && "small")}"
      role="region" aria-roledescription="carousel"
      aria-label="${english ? "Photos of " : "Φωτογραφίες για "}${esc(destination.name)}"
      data-photo-carousel="${esc(carouselId)}" data-destination-id="${esc(destination.id)}"
      tabindex="0">
      <img src="${esc(assetUrl(photo.image))}"
        alt="${english ? "Photo " : "Φωτογραφία "}${index + 1} ${english ? "of" : "από"} ${count} — ${esc(
          destination.name
        )}" draggable="false">
      ${
        count > 1
          ? `<button type="button" class="photo-nav previous" data-action="photoPrevious"
              data-carousel-id="${esc(carouselId)}" data-destination-id="${esc(destination.id)}"
              aria-label="${english ? "Previous photo" : "Προηγούμενη φωτογραφία"}">
              ${svgIcon("back", 18)}
            </button>
            <button type="button" class="photo-nav next" data-action="photoNext"
              data-carousel-id="${esc(carouselId)}" data-destination-id="${esc(destination.id)}"
              aria-label="${english ? "Next photo" : "Επόμενη φωτογραφία"}">
              ${svgIcon("back", 18)}
            </button>
            <span class="photo-count" aria-live="polite">${index + 1} / ${count}</span>
            <div class="photo-dots" role="group" aria-label="${
              english ? "Choose a photo" : "Επίλεξε φωτογραφία"
            }">
              ${photos
                .map(function (_, photoIndex) {
                  return `<button type="button" class="${cls(
                    "photo-dot",
                    photoIndex === index && "active"
                  )}" data-action="photoGoTo" data-index="${photoIndex}"
                    data-carousel-id="${esc(carouselId)}"
                    data-destination-id="${esc(destination.id)}"
                    aria-label="${english ? "Show photo " : "Εμφάνιση φωτογραφίας "}${
                      photoIndex + 1
                    }" aria-pressed="${photoIndex === index}"></button>`;
                })
                .join("")}
            </div>`
          : ""
      }
      ${photo.credit ? `<div class="photo-credit">
        <a href="${esc(photo.sourceUrl)}" target="_blank" rel="noopener noreferrer">
          ${english ? "Photo by " : "Φωτογραφία: "}${esc(photo.credit)}
        </a>
        · ${
          photo.licenseUrl
            ? `<a href="${esc(photo.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(
                photo.license
              )}</a>`
            : `<span>${esc(photo.license)}</span>`
        }
      </div>` : ""}
      ${overlay || ""}
    </div>`;
}

function destinationScreen(id) {
  var d = getDestination(id);
  if (!d) {
    return `<main class="paper-page"><div class="home-layout">
        ${emptyState(icon("search"), "Ο προορισμός δεν βρέθηκε", "")}
      </div></main>`;
  }

  var forecast = weatherState.data ? weatherState.data[d.id] : null;
  var now = weatherFor(forecast, null);
  var week = forecast ? forecast.daily.slice(0, 7) : [];
  var rainyDays = week.filter(function (day) {
    var w = weatherFor(forecast, day.date);
    return w && w.rainy;
  });
  var bestDay = week
    .filter(function (day) {
      var w = weatherFor(forecast, day.date);
      return w && !w.rainy;
    })
    .sort(function (a, b) {
      return a.rain - b.rain;
    })[0];

  var groupTrips = S.trips
    .filter(function (t) {
      return t.destinationId === d.id && t.date >= todayISO();
    })
    .sort(function (a, b) {
      return a.date.localeCompare(b.date);
    });

  var stats = [
    { icon: icon("sliders"), label: "Δυσκολία", value: d.difficulty },
    { icon: icon("clock"), label: "Διάρκεια", value: d.hours + " ώρες" },
    {
      icon: svgIcon("route", 16),
      label: "Απόσταση",
      value: d.distanceKm == null
        ? null
        : (d.distanceApproximate ? "≈ " : "") + d.distanceKm + " km",
      route: true
    },
    {
      icon: svgIcon("elevation", 16),
      label: "Υψομετρική",
      value: d.elevation == null ? null : d.elevation + " m"
    }
  ].filter(function (stat) {
    return stat.value != null;
  });

  return `<main class="paper-page">
      <div class="home-layout detail-layout">
        <header class="detail-bar top-bar">
          ${backButton()}
          <div>
            <b>${esc(d.name)}</b>
            <small>${esc(d.region)}</small>
          </div>
          ${favoriteButton(d.id, "favorite bar")}
        </header>

        ${photoCarousel(
          d,
          "destination-" + d.id,
          false,
          now
            ? `<span class="${cls("weather", now.rainy && "rainy")}">
                ${weatherIcon(now.code, 14)}${S.language === "en" ? "Now" : "Τώρα"} ${now.temp}° · ${esc(
                  now.label
                )}
              </span>`
            : ""
        )}

        <section class="detail-intro">
          <div class="tags">
            <span>${esc(d.activity)}</span>
            ${d.landscapes
              .map(function (l) {
                return `<span>${esc(l)}</span>`;
              })
              .join("")}
          </div>
          <h1>${esc(d.name)}</h1>
          <p class="area">${esc(d.area)}</p>
          <p>${esc(d.description)}</p>
        </section>

        <div class="stat-grid">
          ${stats
            .map(function (s) {
              return `<div>${s.icon}<small>${esc(s.label)}</small>${
                s.route && d.route
                  ? distanceRouteButton(d)
                  : `<b>${esc(s.value)}</b>`
              }</div>`;
            })
            .join("")}
        </div>

        ${weatherWarning(now)}
        ${clothingAdvice(now)}

        <section class="panel">
          <h2>Πρόγνωση 7 ημερών</h2>
          ${weatherState.loading ? '<p class="muted-text">Φόρτωση πρόγνωσης…</p>' : ""}
          ${
            weatherState.error
              ? '<p class="muted-text">Η πρόγνωση δεν είναι διαθέσιμη αυτή τη στιγμή.</p>'
              : ""
          }
          ${
            week.length
              ? `<div class="forecast-row">
                  ${week
                    .map(function (day) {
                      var w = weatherFor(forecast, day.date);
                      return `<div class="${cls(
                        "forecast-day",
                        w && w.rainy && "rainy",
                        bestDay && bestDay.date === day.date && "best"
                      )}">
                        <small>${esc(weekdayShort(day.date))}</small>
                        ${weatherIcon(day.code, 22)}
                        <b>${day.max}°</b>
                        <small>${day.min}°</small>
                        <small class="rain">${day.rain}%</small>
                      </div>`;
                    })
                    .join("")}
                </div>
                ${
                  bestDay
                    ? `<div class="reason">${icon("compass")}
                        Καλύτερη μέρα για εξόρμηση: ${esc(formatDay(bestDay.date))}
                        (${bestDay.max}°, ${bestDay.rain}% βροχή).
                      </div>`
                    : ""
                }
                ${
                  rainyDays.length
                    ? `<div class="reason warn">${svgIcon("warning", 14)}
                        Πιθανή βροχή: ${esc(
                          rainyDays
                            .map(function (day) {
                              return weekdayShort(day.date);
                            })
                            .join(", ")
                        )}.
                      </div>`
                    : ""
                }`
              : ""
          }
        </section>

        <section class="panel">
          <h2>Αξίζει να δεις</h2>
          <ul class="highlights">
            ${d.highlights
              .map(function (h) {
                return `<li>${esc(h)}</li>`;
              })
              .join("")}
          </ul>
          <div class="privacy-note">${icon("shield")}<span>${esc(d.tip)}</span></div>
        </section>

        ${destinationReviewsSection(d)}

        <section class="detail-trips">
          <div class="section-title">
            <h2>Ομαδικές εκδρομές</h2>
            <span class="muted-text">${groupTrips.length} διαθέσιμες</span>
          </div>
          ${
            groupTrips.length
              ? `<div class="trip-list">${groupTrips.map(tripCardHtml).join("")}</div>`
              : emptyState(
                  svgIcon("users", 26),
                  "Καμία ομάδα ακόμα",
                  "Γίνε ο πρώτος που θα οργανώσει εκδρομή εδώ."
                )
          }
          <button class="button button-dark with-icon" data-action="createTripHere"
            data-id="${esc(d.id)}">
            ${svgIcon("plus", 18)}Οργάνωσε ομαδική εκδρομή
          </button>
        </section>
      </div>
    </main>`;
}

function destinationReviewsSection(destination) {
  var english = S.language === "en";
  var reviews = S.reviewsByDestination[destination.id] || [];
  var reviewCards = reviews
    .map(function (review) {
      var date = new Date(review.createdAt);
      var dateLabel = Number.isNaN(date.getTime())
        ? ""
        : date.toLocaleDateString(english ? "en-GB" : "el-GR", {
            year: "numeric",
            month: "short",
            day: "numeric"
          });
      var photo =
        typeof review.photo === "string" && review.photo.startsWith("data:image/jpeg;base64,")
          ? `<img class="review-photo" src="${esc(review.photo)}" alt="${
              english ? "Photo shared in a review" : "Φωτογραφία σε αξιολόγηση"
            }" loading="lazy">`
          : "";
      var rating = Number(review.rating);
      var ratingDisplay =
        Number.isInteger(rating) && rating >= 1 && rating <= 5
          ? `<div class="review-rating-display" role="img" aria-label="${
              english
                ? `${rating} out of 5 stars`
                : `${rating} από 5 αστέρια`
            }">${[1, 2, 3, 4, 5]
              .map(function (star) {
                return `<span class="${star <= rating ? "filled" : ""}" aria-hidden="true">★</span>`;
              })
              .join("")}</div>`
          : "";
      var actions = canManageDestinationReview(review)
        ? `<div class="review-actions">
            ${
              photo
                ? `<button type="button" class="review-action" data-action="deleteReviewPhoto"
                    data-id="${esc(review.id)}" data-destination-id="${esc(destination.id)}">${
                      english ? "Remove photo" : "Αφαίρεση φωτογραφίας"
                    }</button>`
                : ""
            }
            <button type="button" class="review-action danger" data-action="deleteReview"
              data-id="${esc(review.id)}" data-destination-id="${esc(destination.id)}">${
                english ? "Delete review" : "Διαγραφή κριτικής"
              }</button>
          </div>`
        : "";

      return `<article class="review-card">
          <div class="review-meta">
            <b>${esc(review.author || (english ? "Guest" : "Επισκέπτης"))}</b>
            ${dateLabel ? `<time datetime="${esc(review.createdAt)}">${esc(dateLabel)}</time>` : ""}
          </div>
          ${ratingDisplay}
          ${review.text ? `<p>${esc(review.text)}</p>` : ""}
          ${photo}
          ${actions}
        </article>`;
    })
    .join("");

  return `<section class="panel reviews-panel" aria-labelledby="destination-reviews-title">
      <div>
        <div class="section-title">
          <h2 id="destination-reviews-title">${english ? "Reviews" : "Κριτικές"}</h2>
          <span class="muted-text">${reviews.length}</span>
        </div>
        <p class="reviews-intro">${
          english
            ? "Share your experience, a comment, or a photo from this place."
            : "Μοιράσου την εμπειρία σου, ένα σχόλιο ή μια φωτογραφία από αυτό το μέρος."
        }</p>
      </div>
      ${
        reviewCards
          ? `<div class="review-list">${reviewCards}</div>`
          : `<p class="reviews-empty">${
              english
                ? "No reviews yet. Be the first to share your experience."
                : "Δεν υπάρχουν ακόμα κριτικές. Μοιράσου πρώτος/η την εμπειρία σου."
            }</p>`
      }
      <form class="review-form" data-action="submitReview" data-destination-id="${esc(
        destination.id
      )}">
        <fieldset class="review-field review-rating-field">
          <legend>${english ? "Your rating" : "Η βαθμολογία σου"}</legend>
          <div class="rating-stars" role="radiogroup" aria-label="${
            english ? "Choose a rating from 1 to 5 stars" : "Επίλεξε βαθμολογία από 1 έως 5 αστέρια"
          }">
            ${[5, 4, 3, 2, 1]
              .map(function (rating) {
                var inputId = "review-rating-" + destination.id + "-" + rating;
                return `<input type="radio" id="${esc(inputId)}" name="reviewRating"
                    value="${rating}" aria-label="${
                      english ? `${rating} out of 5 stars` : `${rating} από 5 αστέρια`
                    }">
                  <label for="${esc(inputId)}" title="${
                    english ? `${rating} stars` : `${rating} αστέρια`
                  }" aria-hidden="true">★</label>`;
              })
              .join("")}
          </div>
        </fieldset>
        <label class="review-field">
          <span>${english ? "Your comment" : "Το σχόλιό σου"}</span>
          <textarea data-field="reviewText" rows="3" maxlength="1000" placeholder="${
            english ? "What should other visitors know?" : "Τι θα ήθελες να γνωρίζουν οι άλλοι;"
          }"></textarea>
        </label>
        <label class="review-field">
          <span>${english ? "Add a photo (optional)" : "Πρόσθεσε φωτογραφία (προαιρετικά)"}</span>
          <input class="review-file" type="file" data-field="reviewPhoto" accept="image/*">
          <small>${
            english
              ? "Images are resized before saving. Reviews are stored in this browser on this device."
              : "Οι εικόνες μικραίνουν πριν αποθηκευτούν. Οι κριτικές αποθηκεύονται σε αυτόν τον browser και τη συσκευή."
          }</small>
        </label>
        <p class="review-error" role="alert" aria-live="polite">${esc(S.ui.reviewError || "")}</p>
        <button class="button button-dark" type="submit">${
          english ? "Post review" : "Δημοσίευση κριτικής"
        }</button>
      </form>
    </section>`;
}

/* --------------------------------------------------------------------------
   08 ΕΚΔΡΟΜΕΣ
   -------------------------------------------------------------------------- */
function tripsScreen() {
  var tab = S.ui.tripsTab;
  var upcoming = S.trips
    .filter(function (t) {
      return t.date >= todayISO();
    })
    .sort(function (a, b) {
      return a.date.localeCompare(b.date);
    });
  var mine = S.trips.filter(isParticipant).sort(function (a, b) {
    return a.date.localeCompare(b.date);
  });
  var list = tab === "upcoming" ? upcoming : mine;

  return `<main class="paper-page">
      <div class="home-layout">
        <header class="home-heading top-bar">
          <div>
            <span>Βρες την παρέα σου</span>
            <h1>Ομαδικές εκδρομές</h1>
          </div>
          <button class="circle-button dark" aria-label="Νέα εκδρομή" data-action="createTripNew">
            ${svgIcon("plus")}
          </button>
        </header>

        <div class="segmented" role="tablist">
          <button role="tab" aria-selected="${tab === "upcoming"}"
            class="${tab === "upcoming" ? "active" : ""}"
            data-action="setTripsTab" data-value="upcoming">
            Επερχόμενες (${upcoming.length})
          </button>
          <button role="tab" aria-selected="${tab === "mine"}"
            class="${tab === "mine" ? "active" : ""}"
            data-action="setTripsTab" data-value="mine">
            Οι δικές μου (${mine.length})
          </button>
        </div>

        ${
          list.length
            ? `<div class="trip-list">${list.map(tripCardHtml).join("")}</div>`
            : emptyState(
                svgIcon("users", 26),
                tab === "mine" ? "Δεν συμμετέχεις σε εκδρομές" : "Καμία επερχόμενη εκδρομή",
                "Μπες σε μια ομάδα ή οργάνωσε τη δική σου εξόρμηση.",
                tab === "mine"
                  ? `<button class="button button-dark" data-action="setTripsTab"
                      data-value="upcoming">Δες τις επερχόμενες</button>`
                  : `<button class="button button-dark" data-action="createTripNew">
                      Οργάνωσε εκδρομή</button>`
              )
        }
      </div>
    </main>`;
}

/* --------------------------------------------------------------------------
   10 ΛΕΠΤΟΜΕΡΕΙΕΣ ΕΚΔΡΟΜΗΣ & ΟΜΑΔΙΚΗ ΣΥΝΟΜΙΛΙΑ
   -------------------------------------------------------------------------- */
function tripDetailScreen(id) {
  var trip = null;
  S.trips.forEach(function (t) {
    if (t.id === id) trip = t;
  });
  var d = trip ? getDestination(trip.destinationId) : null;

  if (!trip || !d) {
    return `<main class="paper-page"><div class="home-layout">
        <header class="detail-bar top-bar">${backButton()}</header>
        ${emptyState(
          svgIcon("users", 26),
          "Η εκδρομή δεν υπάρχει πια",
          "Μπορεί να ακυρώθηκε από τον διοργανωτή."
        )}
      </div></main>`;
  }

  var m = me();
  var joined = isParticipant(trip);
  var organizer = isOrganizer(trip);
  var past = trip.date < todayISO();
  var weather = weatherOf(d.id, trip.date);
  var startCoordinates = trip.startCoordinates
    ? parseCoordinates(trip.startCoordinates.lat + ", " + trip.startCoordinates.lon)
    : null;
  startCoordinates = startCoordinates || parseCoordinates(trip.meetingPoint);
  var meetingPointQuery = trip.meetingPoint + ", " + d.name + ", " + d.area + ", Greece";
  var meetingPointMapUrl = startCoordinates
    ? "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(startCoordinates.lat + "," + startCoordinates.lon)
    : "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(meetingPointQuery);

  var actions;
  if (past) {
    actions = '<p class="muted-text">Αυτή η εκδρομή έχει ολοκληρωθεί.</p>';
  } else if (organizer) {
    actions = S.ui.confirmCancel
      ? `<div class="confirm">
          <p>Σίγουρα θέλεις να ακυρώσεις την εκδρομή για όλους;</p>
          <button class="button button-danger" data-action="cancelTrip" data-id="${esc(trip.id)}">
            Ναι, ακύρωση
          </button>
          <button class="text-button" data-action="dismissCancel">Όχι</button>
        </div>`
      : `<button class="button button-outline-dark" data-action="askCancel">
          Ακύρωση εκδρομής
        </button>`;
  } else if (joined) {
    actions = `<button class="button button-outline-dark" data-action="leaveTrip"
        data-id="${esc(trip.id)}">Αποχώρηση από την ομάδα</button>`;
  } else {
    actions = `<button class="button button-dark" data-action="joinTrip" data-id="${esc(trip.id)}">
        ${S.language === "en" ? "Join the trip" : "Συμμετοχή στην εκδρομή"}
      </button>`;
  }

  var chat = joined
    ? `<div class="messages" data-scroll-bottom>
        ${trip.messages.length === 0 ? '<p class="muted-text">Πες ένα γεια στην ομάδα!</p>' : ""}
        ${trip.messages
          .map(function (msg) {
            var mineMsg = !!m && msg.author.email === m.email;
            return `<div class="${cls("message", mineMsg && "mine")}">
              ${!mineMsg ? `<b>${esc(msg.author.name)}</b>` : ""}
              <p>${esc(msg.text)}</p>
              <small>${esc(formatTime(msg.at))}</small>
            </div>`;
          })
          .join("")}
      </div>
      <form class="chat-input" data-action="sendMessage" data-id="${esc(trip.id)}">
        <input name="text" data-field="message" placeholder="Γράψε ένα μήνυμα…" aria-label="Μήνυμα">
        <button type="submit" aria-label="Αποστολή">${svgIcon("send", 18)}</button>
      </form>`
    : '<p class="muted-text">Η συνομιλία είναι διαθέσιμη μόνο στα μέλη της ομάδας.</p>';

  return `<main class="paper-page">
      <div class="home-layout detail-layout">
        <header class="detail-bar top-bar">
          ${backButton()}
          <div>
            <b>${esc(d.name)}</b>
            <small>Ομαδική εκδρομή</small>
          </div>
          <span class="back-placeholder"></span>
        </header>

        ${photoCarousel(
          d,
          "trip-" + trip.id,
          true,
          `<button type="button" class="weather photo-open-destination" data-action="openDestination"
            data-id="${esc(d.id)}">${S.language === "en" ? "View destination" : "Δες τον προορισμό"}</button>`
        )}

        <section class="detail-intro">
          <span class="trip-date">${esc(relativeDay(trip.date))}</span>
          <h1>${esc(d.name)}</h1>
          <p>${esc(trip.description)}</p>
        </section>

        <section class="panel info-list">
          <div>
            ${svgIcon("calendar", 18)}
            <span>
              <b>${esc(formatLongDay(trip.date))}</b>
              <small>Συνάντηση στις ${esc(trip.time)}</small>
            </span>
          </div>
          <div>
            ${svgIcon("pin", 18)}
            <span>
              <b>${esc(trip.meetingPoint)}</b>
              <small>${esc(d.area)}</small>
              <a class="meeting-map-link" href="${esc(meetingPointMapUrl)}"
                target="_blank" rel="noopener noreferrer">
                ${svgIcon("pin", 14)}${
                  startCoordinates
                    ? S.language === "en"
                      ? "Navigate to exact GPS pin in Google Maps"
                      : "Πλοήγηση στο ακριβές GPS σημείο στους Χάρτες Google"
                    : S.language === "en"
                      ? "Open starting place in Google Maps"
                      : "Άνοιγμα σημείου εκκίνησης στους Χάρτες Google"
                }
              </a>
            </span>
          </div>
          <div class="trip-route-row">
            ${svgIcon("route", 18)}
            <span>
              <b>${S.language === "en" ? "Distance and walking route" : "Απόσταση και πεζοπορική διαδρομή"}</b>
              ${d.route ? distanceRouteButton(d) : `<small>${S.language === "en" ? "Route unavailable" : "Η διαδρομή δεν είναι διαθέσιμη"}</small>`}
            </span>
          </div>
        </section>

        ${tripWeatherSummary(weather, trip.date, false)}
        ${weatherWarning(weather)}
        ${clothingAdvice(weather)}

        <section class="panel">
          <div class="section-title">
            <h2>Συμμετέχοντες</h2>
            <span class="muted-text">${
              S.language === "en"
                ? trip.participants.length + " participants"
                : trip.participants.length + " συμμετέχοντες"
            }</span>
          </div>
          <ul class="people">
            ${trip.participants
              .map(function (p) {
                var isOrg = p.email && p.email === trip.organizer.email;
                var isMe = m && p.email === m.email && !isOrg;
                return `<li>
                  <i>${esc(initials(p.name))}</i>
                  <span>${esc(p.name)}</span>
                  ${isOrg ? "<small>Διοργανωτής</small>" : ""}
                  ${isMe ? "<small>Εσύ</small>" : ""}
                </li>`;
              })
              .join("")}
          </ul>
        </section>

        <section class="panel chat">
          <h2>${svgIcon("chat", 18)} Συνομιλία ομάδας</h2>
          ${chat}
        </section>

        <div class="trip-actions">${actions}</div>
      </div>
    </main>`;
}

/* --------------------------------------------------------------------------
   09 ΔΗΜΙΟΥΡΓΙΑ ΕΚΔΡΟΜΗΣ
   -------------------------------------------------------------------------- */
function createTripDraft(destinationId) {
  if (!S.ui.createTrip) {
    S.ui.createTrip = {
      dest: destinationId || DESTINATIONS[0].id,
      date: addDays(7),
      time: "09:00",
      meetingPoint: "",
      startCoordinates: null,
      description: ""
    };
  }
  return S.ui.createTrip;
}

function createTripScreen(destinationId) {
  var t = createTripDraft(destinationId);
  var weather = weatherOf(t.dest, t.date);
  var errors = S.ui.submitted
    ? {
        date: t.date < todayISO() ? "Διάλεξε μελλοντική ημερομηνία." : "",
        meetingPoint:
          t.meetingPoint.trim().length < 3
            ? S.language === "en"
              ? "Enter the exact starting point."
              : "Γράψε το ακριβές σημείο εκκίνησης."
            : ""
      }
    : {};

  return `<main class="paper-page">
      <div class="home-layout">
        <header class="detail-bar top-bar">
          ${backButton()}
          <div>
            <b>Νέα ομαδική εκδρομή</b>
            <small>Οργάνωσε και βρες παρέα</small>
          </div>
          <span class="back-placeholder"></span>
        </header>

        <form class="trip-form" data-action="submitTrip" novalidate>
          <label class="field">
            <span>Προορισμός</span>
            <div class="input-shell">
              ${svgIcon("pin", 20)}
              <select data-field="dest" data-action="updateTripField">
                ${DESTINATIONS.map(function (d) {
                  return `<option value="${esc(d.id)}" ${t.dest === d.id ? "selected" : ""}>
                    ${esc(d.name)} — ${esc(d.region)}
                  </option>`;
                }).join("")}
              </select>
            </div>
          </label>

          <div class="field-row">
            <label class="${cls("field", errors.date && "has-error")}">
              <span>Ημερομηνία</span>
              <div class="input-shell">
                <input type="date" min="${todayISO()}" value="${esc(t.date)}"
                  data-field="date" data-action="updateTripField">
              </div>
              ${errors.date ? `<small class="error">${esc(errors.date)}</small>` : ""}
            </label>
            <label class="field">
              <span>Ώρα</span>
              <div class="input-shell">
                <input type="time" value="${esc(t.time)}" data-field="time"
                  data-action="updateTripField">
              </div>
            </label>
          </div>

          ${
            weather
              ? `<div class="${cls("reason", weather.rainy && "warn")}">
                  ${weatherIcon(weather.code, 14)}
                  Πρόγνωση: ${weather.temp}° · ${esc(weather.label)} · ${weather.rain}% βροχή
                </div>`
              : ""
          }
          ${clothingAdvice(weather)}

          <div class="${cls("field", errors.meetingPoint && "has-error")}">
            <label class="meeting-point-label" for="meeting-point">${
              S.language === "en" ? "Exact starting point" : "Ακριβές σημείο εκκίνησης"
            }</label>
            <div class="input-shell">
              ${svgIcon("pin", 20)}
              <input id="meeting-point" value="${esc(t.meetingPoint)}" data-field="meetingPoint"
                placeholder="${
                  S.language === "en"
                    ? "e.g. trail entrance, street address, or coordinates"
                    : "π.χ. είσοδος μονοπατιού, διεύθυνση ή συντεταγμένες"
                }">
            </div>
            <div class="meeting-point-actions">
              <button class="meeting-location-button" type="button" data-action="useMeetingLocation">
                ${svgIcon("pin", 16)}
                ${S.language === "en" ? "Use my current location" : "Χρήση της τρέχουσας τοποθεσίας μου"}
              </button>
              <small>${
                S.language === "en"
                  ? "Use GPS to save exact coordinates; attendees can navigate straight to the pin in Google Maps."
                  : "Χρησιμοποίησε GPS για ακριβείς συντεταγμένες· οι συμμετέχοντες θα πλοηγούνται κατευθείαν στο σημείο στους Χάρτες Google."
              }</small>
            </div>
            ${
              errors.meetingPoint
                ? `<small class="error">${esc(errors.meetingPoint)}</small>`
                : ""
            }
          </div>

          <p class="unlimited-note">${
            S.language === "en"
              ? "No attendee limit — everyone is welcome."
              : "Χωρίς όριο συμμετεχόντων — όλοι είναι ευπρόσδεκτοι."
          }</p>

          <label class="field">
            <span>Περιγραφή</span>
            <textarea rows="4" data-field="description"
              placeholder="Διαδρομή, ρυθμός, τι να φέρουν οι συμμετέχοντες…">${esc(
                t.description
              )}</textarea>
          </label>

          <button class="button button-dark" type="submit">Δημιουργία εκδρομής</button>
        </form>
      </div>
    </main>`;
}

/* --------------------------------------------------------------------------
   ΑΓΑΠΗΜΕΝΑ
   -------------------------------------------------------------------------- */
function favoritesScreen() {
  var list = favorites()
    .map(getDestination)
    .filter(function (d) {
      return !!d;
    });

  return `<main class="paper-page">
      <div class="home-layout">
        <header class="home-heading top-bar">
          <div>
            <span>Οι επιλογές σου</span>
            <h1>Αγαπημένα</h1>
          </div>
        </header>
        ${
          list.length
            ? `<div class="results-grid">
                ${list
                  .map(function (d) {
                    return compactCard(d, weatherOf(d.id, null), null, true);
                  })
                  .join("")}
              </div>`
            : emptyState(
                icon("heart"),
                "Δεν έχεις αγαπημένα ακόμα",
                "Πάτησε την καρδιά σε έναν προορισμό για να τον αποθηκεύσεις εδώ.",
                `<button class="button button-dark" data-action="navTab" data-tab="explore">
                  Εξερεύνηση προορισμών
                </button>`
              )
        }
      </div>
    </main>`;
}

/* --------------------------------------------------------------------------
   11 ΠΡΟΦΙΛ
   -------------------------------------------------------------------------- */
function profileScreen() {
  var user = currentUser();
  if (!user) return "";
  var guest = isGuest();
  var joined = S.trips.filter(isParticipant).length;
  var organized = S.trips.filter(isOrganizer).length;
  var prefs = []
    .concat(user.prefs.trails, [user.prefs.difficulty, user.prefs.duration, user.prefs.company])
    .filter(function (p) {
      return !!p;
    });

  return `<main class="paper-page">
      <div class="home-layout">
        <header class="home-heading top-bar">
          <div>
            <span>Ο λογαριασμός σου</span>
            <h1>Προφίλ</h1>
          </div>
        </header>

        <section class="profile-card">
          <span class="avatar">${guest ? "?" : esc(initials(user.name))}</span>
          <div>
            <h2>${guest ? "Επισκέπτης" : esc(user.name)}</h2>
            <p>${guest ? "Χωρίς λογαριασμό" : esc(user.email)}</p>
          </div>
        </section>

        ${
          guest
            ? `<section class="guest-callout">
                <b>Δημιούργησε λογαριασμό</b>
                <p>
                  Για να μπαίνεις σε ομαδικές εκδρομές, να οργανώνεις τις δικές σου και να
                  συνομιλείς με την ομάδα.
                </p>
                <button class="button button-light" data-action="goSignup">
                  Δημιουργία λογαριασμού
                </button>
              </section>`
            : ""
        }

        <div class="stat-grid three">
          <div><b>${joined}</b><small>Εκδρομές</small></div>
          <div><b>${organized}</b><small>Διοργάνωσες</small></div>
          <div><b>${favorites().length}</b><small>Αγαπημένα</small></div>
        </div>

        <section class="panel">
          <div class="section-title">
            <h2>Οι προτιμήσεις πεζοπορίας σου</h2>
            <button data-action="editPrefs">Επεξεργασία</button>
          </div>
          ${
            prefs.length
              ? `<div class="tags">${prefs
                  .map(function (p) {
                    return `<span>${esc(p)}</span>`;
                  })
                  .join("")}</div>`
              : '<p class="muted-text">Δεν έχεις ορίσει προτιμήσεις ακόμα.</p>'
          }
        </section>

        <div class="profile-actions">
          <button data-action="navTab" data-tab="trips">
            ${svgIcon("users")}Οι εκδρομές μου${svgIcon("chevron", 18)}
          </button>
          <button data-action="navTab" data-tab="favorites">
            ${icon("heart")}Αγαπημένα${svgIcon("chevron", 18)}
          </button>
          <button data-action="editPrefs">
            ${icon("peaks")}Προτιμήσεις πεζοπορίας${svgIcon("chevron", 18)}
          </button>
          <button data-action="resetDemo">
            ${icon("layers")}Επαναφορά δεδομένων demo${svgIcon("chevron", 18)}
          </button>
        </div>

        <button class="button button-outline-dark with-icon" data-action="logout">
          ${svgIcon("logout", 18)}${guest ? "Έξοδος" : "Αποσύνδεση"}
        </button>
        <p class="footnote">
          Τα δεδομένα αποθηκεύονται τοπικά σε αυτή τη συσκευή. Καιρός: Open-Meteo.
        </p>
      </div>
    </main>`;
}
