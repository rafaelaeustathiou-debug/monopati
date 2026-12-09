/* ==========================================================================
   TREKO — ΒΟΗΘΗΤΙΚΕΣ ΣΥΝΑΡΤΗΣΕΙΣ
   Ημερομηνίες στα ελληνικά, αναζήτηση/φίλτρα και ο αλγόριθμος προτάσεων.
   ========================================================================== */

/* Διαδρομές αρχείων.
   Στην κανονική έκδοση επιστρέφει τη διαδρομή όπως είναι ("images/vikos-gorge.jpg").
   Στην έκδοση ΕΝΟΣ αρχείου ο πίνακας INLINE_ASSETS είναι γεμάτος και επιστρέφει
   την ενσωματωμένη εικόνα, ώστε να μη χρειάζεται κανένα εξωτερικό αρχείο. */
var INLINE_ASSETS = {};

function assetUrl(path) {
  return INLINE_ASSETS[path] || path;
}

/* Ασφαλής εμφάνιση κειμένου μέσα σε HTML (π.χ. ονόματα, μηνύματα χρηστών) */
function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cls() {
  var out = [];
  for (var i = 0; i < arguments.length; i++) {
    if (arguments[i]) out.push(arguments[i]);
  }
  return out.join(" ");
}

function emailOk(email) {
  var address = String(email).trim();
  if (address.length > 254) return false;

  var at = address.indexOf("@");
  if (at < 1 || at !== address.lastIndexOf("@")) return false;

  var local = address.slice(0, at);
  var domain = address.slice(at + 1);
  var atom = "[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+";
  if (local.length > 64 || !new RegExp("^" + atom + "(?:\\." + atom + ")*$").test(local)) {
    return false;
  }

  var labels = domain.split(".");
  if (labels.length < 2 || labels.some(function (label) {
    return (
      label.length === 0 ||
      label.length > 63 ||
      !/^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(label)
    );
  })) {
    return false;
  }

  var topLevelDomain = labels[labels.length - 1];
  return /^(?:[A-Za-z]{2,63}|xn--[A-Za-z0-9-]{2,59})$/i.test(topLevelDomain);
}

function passwordOk(password) {
  return String(password).length >= 6;
}

/* --------------------------------------------------------------------------
   ΗΜΕΡΟΜΗΝΙΕΣ
   -------------------------------------------------------------------------- */
function pad(n) {
  return String(n).padStart(2, "0");
}

function toISO(date) {
  return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
}

function todayISO() {
  return toISO(new Date());
}

function addDays(days, from) {
  var date = new Date(from || new Date());
  date.setDate(date.getDate() + days);
  return toISO(date);
}

function nextSaturday() {
  var now = new Date();
  var diff = (6 - now.getDay() + 7) % 7;
  return addDays(diff, now);
}

function parseISO(iso) {
  return new Date(iso + "T12:00:00");
}

function formatDay(iso) {
  return new Intl.DateTimeFormat(S.language === "en" ? "en-GB" : "el-GR", {
    weekday: "short",
    day: "numeric",
    month: "short"
  })
    .format(parseISO(iso))
    .replace(",", "");
}

function formatLongDay(iso) {
  return new Intl.DateTimeFormat(S.language === "en" ? "en-GB" : "el-GR", {
    weekday: "long",
    day: "numeric",
    month: "long"
  }).format(parseISO(iso));
}

function weekdayShort(iso) {
  if (iso === todayISO()) return S.language === "en" ? "Today" : "Σήμερα";
  return new Intl.DateTimeFormat(S.language === "en" ? "en-GB" : "el-GR", {
    weekday: "short"
  }).format(parseISO(iso));
}

function daysUntil(iso) {
  return Math.round((parseISO(iso).getTime() - parseISO(todayISO()).getTime()) / 86400000);
}

function relativeDay(iso) {
  var days = daysUntil(iso);
  if (S.language === "en") {
    if (days === 0) return "Today";
    if (days === 1) return "Tomorrow";
    if (days > 1) return "In " + days + " days";
    return "Completed";
  }
  if (days === 0) return "Σήμερα";
  if (days === 1) return "Αύριο";
  if (days > 1) return "Σε " + days + " μέρες";
  return "Ολοκληρώθηκε";
}

function formatTime(iso) {
  return new Intl.DateTimeFormat(S.language === "en" ? "en-GB" : "el-GR", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(
    new Date(iso)
  );
}

/* --------------------------------------------------------------------------
   ΑΝΑΖΗΤΗΣΗ & ΦΙΛΤΡΑ
   -------------------------------------------------------------------------- */
/* Αγνοεί τόνους και κεφαλαία, ώστε "βικος" να βρίσκει το "Βίκου" */
function normalizeText(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

var placeSearchIndex = null;

function indexPlaceName(index, name, place) {
  var key = normalizeText(name);
  if (key.length < 2) return;

  var current = index[key];
  if (!current) {
    index[key] = place;
    return;
  }

  var isCanonical = key === normalizeText(place.name) || key === normalizeText(place.ascii);
  var currentIsCanonical =
    key === normalizeText(current.name) || key === normalizeText(current.ascii);
  if (
    (isCanonical && !currentIsCanonical) ||
    (isCanonical === currentIsCanonical && place.population > current.population)
  ) {
    index[key] = place;
  }
}

function findSearchLocation(query) {
  if (!placeSearchIndex) {
    placeSearchIndex = Object.create(null);
    GREEK_PLACES.forEach(function (place) {
      [place.name, place.ascii]
        .concat(place.aliases ? place.aliases.split(",") : [])
        .forEach(function (name) {
          indexPlaceName(placeSearchIndex, name, place);
        });
    });
  }

  var normalized = normalizeText(query);
  var words = normalized.split(/[^a-z0-9\u0370-\u03ff]+/).filter(function (word) {
    return word.length >= 3;
  });
  var candidates = [normalized].concat(words).sort(function (a, b) {
    return b.length - a.length;
  });
  for (var i = 0; i < candidates.length; i++) {
    if (placeSearchIndex[candidates[i]]) return placeSearchIndex[candidates[i]];
  }
  return null;
}

function searchLocationName(place) {
  if (S.language === "en") return place.ascii || place.name;
  if (/[\u0370-\u03ff]/.test(place.name)) return place.name;
  var greekAlias = (place.aliases || "").split(",").find(function (name) {
    return /[\u0370-\u03ff]/.test(name);
  });
  return greekAlias || place.ascii || place.name;
}

function nearbySearchPlaces(location, limit) {
  return GREEK_PLACES.map(function (place) {
    return {
      place: place,
      distance: distanceKm(location.lat, location.lon, place.lat, place.lon)
    };
  })
    .filter(function (result) {
      return result.distance >= 0.5;
    })
    .sort(function (a, b) {
      return a.distance - b.distance || b.place.population - a.place.population;
    })
    .slice(0, limit);
}

function distanceKm(lat1, lon1, lat2, lon2) {
  var radians = Math.PI / 180;
  var latitudeDelta = (lat2 - lat1) * radians;
  var longitudeDelta = (lon2 - lon1) * radians;
  var haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(lat1 * radians) * Math.cos(lat2 * radians) * Math.sin(longitudeDelta / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}

function openTripsFor(destinationId, trips) {
  return trips.filter(function (t) {
    return t.destinationId === destinationId && t.date >= todayISO();
  });
}

function parseCoordinates(value) {
  var match = /^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/.exec(String(value || "").trim());
  if (!match) return null;
  var lat = Number(match[1]);
  var lon = Number(match[2]);
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
    return null;
  }
  return { lat: lat, lon: lon };
}

function matchesPreferences(destination, prefs, openGroupTrips) {
  var trailsMatch =
    !(prefs.trails || []).length ||
    (prefs.trails || []).some(function (trail) {
      return trail === "Συνδυασμός"
        ? destination.trails.length > 1
        : destination.trails.indexOf(trail) !== -1;
    });
  return (
    trailsMatch &&
    (!prefs.difficulty || destination.difficulty === prefs.difficulty) &&
    (!prefs.duration || destination.duration === prefs.duration) &&
    (prefs.company !== "Με ομάδα" || openGroupTrips > 0)
  );
}

function matchesFilters(d, f, trips, weather) {
  if (f.query) {
    var haystack =
      d.name +
        " " +
        d.area +
        " " +
        d.region +
        " " +
        d.activity +
        " " +
        d.landscapes.join(" ") +
        " " +
        d.trails.join(" ");
    if (S.language === "en") haystack += " " + translateToEnglish(haystack);
    haystack = normalizeText(haystack);
    if (haystack.indexOf(normalizeText(f.query)) === -1) return false;
  }
  if (f.regions.length && f.regions.indexOf(d.region) === -1) return false;
  if (f.activities.length && f.activities.indexOf(d.activity) === -1) return false;
  if (f.difficulties.length && f.difficulties.indexOf(d.difficulty) === -1) return false;
  if (f.durations.length && f.durations.indexOf(d.duration) === -1) return false;
  if (f.weather === "avoid-rain" && weather && weather.rainy) return false;
  if (f.groupOnly && openTripsFor(d.id, trips).length === 0) return false;
  return true;
}

function activeFilterCount(f) {
  return (
    f.regions.length +
    f.activities.length +
    f.difficulties.length +
    f.durations.length +
    (f.weather ? 1 : 0) +
    (f.groupOnly ? 1 : 0)
  );
}

/* --------------------------------------------------------------------------
   ΠΡΟΤΑΣΕΙΣ
   Το Treko είναι για βουνό: οι πεζοπορίες προηγούνται πάντα. Μετά μετράει
   πόσο ταιριάζει ο προορισμός στις προτιμήσεις και στον καιρό.
   -------------------------------------------------------------------------- */
function recommend(d, prefs, weather, openTrips) {
  var score = 0;
  var reasons = [];
  var hiking = d.activity === "Πεζοπορία";
  var selectedTrails = prefs.trails || [];
  var trails = selectedTrails.filter(function (t) {
    return t === "Συνδυασμός" ? d.trails.length > 1 : d.trails.indexOf(t) !== -1;
  });

  score += hiking ? 4 : d.trails.length ? 0 : -3;
  if (selectedTrails.length) {
    score += trails.length ? 12 + trails.length : -8;
  }
  if (trails.length) {
    reasons.push("Σου αρέσουν: " + trails.join(", ").toLowerCase() + ".");
  }
  if (prefs.difficulty) {
    if (prefs.difficulty === d.difficulty) {
      score += 12;
      reasons.push("Πεζοπορία στο επίπεδό σου: " + d.difficulty.toLowerCase() + ".");
    } else {
      score -= 5;
    }
  }
  if (prefs.duration) {
    if (prefs.duration === d.duration) {
      score += 10;
      reasons.push("Διάρκεια όπως τη θέλεις: " + d.duration.toLowerCase() + ".");
    } else {
      score -= 4;
    }
  }
  if (prefs.company === "Με ομάδα") {
    if (openTrips > 0) {
      score += 8;
      reasons.push("Υπάρχει ομαδική εκδρομή στον προορισμό.");
    } else {
      score -= 3;
    }
  } else if (prefs.company === "Με φίλους") {
    score += 3;
    reasons.push("Καλή επιλογή για εξόρμηση με φίλους.");
  } else if (prefs.company === "Μόνος/η") {
    score += 3;
    reasons.push("Καλή επιλογή για ατομική εξόρμηση.");
  }
  if (weather) {
    if (weather.rainy) {
      score -= 3;
    } else {
      score += 1;
      reasons.push(
        "Καλός καιρός στο βουνό: " + weather.temp + "° και " + weather.label.toLowerCase() + "."
      );
    }
  }
  return { score: score, reason: reasons[0] || d.highlights[0] };
}

/* Αρχικά ονόματος για τα avatar: "Μαρία Κ." → "ΜΚ" */
function initials(name) {
  return String(name)
    .split(" ")
    .map(function (part) {
      return part[0] || "";
    })
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function greeting() {
  var hour = new Date().getHours();
  if (S.language === "en") {
    if (hour < 12) return "Good morning";
    if (hour < 19) return "Good afternoon";
    return "Good evening";
  }
  if (hour < 12) return "Καλημέρα";
  if (hour < 19) return "Καλό απόγευμα";
  return "Καλησπέρα";
}
