/* ==========================================================================
   TREKO — ΣΥΝΔΕΣΗ ΟΛΩΝ
   --------------------------------------------------------------------------
   1) render()  → ζωγραφίζει την τρέχουσα οθόνη
   2) ένας listener για τα κλικ, έναν για τις φόρμες, έναν για τα πεδία
   Κάθε κουμπί δηλώνει τι κάνει με data-action="..." και το βρίσκουμε εδώ.
   ========================================================================== */

/* --------------------------------------------------------------------------
   RENDER
   -------------------------------------------------------------------------- */
function currentScreenHtml() {
  var r = route();

  if (r.name === "welcome") return welcomeScreen();
  if (r.name === "login") return loginScreen();
  if (r.name === "signup") return signupScreen();

  var user = currentUser();
  if (!user) return welcomeScreen();

  /* Το ερωτηματολόγιο δείχνεται σε πλήρη οθόνη, χωρίς το κάτω μενού */
  if (r.name === "onboarding") return onboardingScreen(!!r.edit);

  var page;
  switch (r.name) {
    case "explore":
      page = exploreScreen();
      break;
    case "trips":
      page = tripsScreen();
      break;
    case "favorites":
      page = favoritesScreen();
      break;
    case "profile":
      page = profileScreen();
      break;
    case "destination":
      page = destinationScreen(r.id);
      break;
    case "trip":
      page = tripDetailScreen(r.id);
      break;
    case "createTrip":
      page = createTripScreen(r.destinationId);
      break;
    default:
      page = homeScreen();
  }
  return '<div class="app-shell">' + page + bottomNav() + "</div>";
}

function overlaysHtml() {
  var out = "";
  if (S.ui.sheet === "filters") out += filterSheet();
  if (S.ui.sheet === "notifications") out += notificationsSheet();
  out += authPromptHtml();
  out += toastHtml();
  return out;
}

function render() {
  var root = document.getElementById("root");
  var focus = captureFocus();

  root.innerHTML = currentScreenHtml() + overlaysHtml();
  root.insertAdjacentHTML(
    "beforeend",
    '<div class="language-switcher" role="group" aria-label="' +
      (S.language === "en" ? "Language" : "Γλώσσα") +
      '">' +
      '<button type="button" data-action="setLanguage" data-value="en" aria-pressed="' +
      (S.language === "en") +
      '">English</button>' +
      '<button type="button" data-action="setLanguage" data-value="el" aria-pressed="' +
      (S.language === "el") +
      '">' +
      (S.language === "en" ? "Greek" : "Ελληνικά") +
      "</button>" +
      "</div>"
  );
  document.documentElement.lang = S.language;
  document.title =
    S.language === "en" ? "Treko — Find your next adventure" : "Treko — Βρες πού θέλεις να πας";
  var description = document.querySelector('meta[name="description"]');
  if (description) {
    description.content =
      S.language === "en"
        ? "Trip ideas in Greece, weather forecasts, and group outings."
        : "Treko — προτάσεις εκδρομών στην Ελλάδα, πρόγνωση καιρού και ομαδικές εξορμήσεις.";
  }
  localizeRenderedContent(root);

  restoreFocus(focus);
  document.querySelectorAll("[data-scroll-bottom]").forEach(function (box) {
    box.scrollTop = box.scrollHeight;
  });
}

function requestCurrentLocation() {
  if (!navigator.geolocation) {
    S.locationStatus = "unsupported";
    render();
    return;
  }
  var locationRequestId = ++S.locationRequestId;
  S.locationStatus = "locating";
  render();
  navigator.geolocation.getCurrentPosition(
    function (position) {
      if (locationRequestId !== S.locationRequestId) return;
      S.location = {
        lat: position.coords.latitude,
        lon: position.coords.longitude
      };
      S.locationStatus = "ready";
      S.filters = Object.assign({}, S.filters, { query: "" });
      render();
    },
    function (error) {
      if (locationRequestId !== S.locationRequestId) return;
      S.location = null;
      S.locationStatus =
        error.code === error.PERMISSION_DENIED
          ? "denied"
          : error.code === error.TIMEOUT
            ? "timeout"
            : "unavailable";
      render();
    },
    { enableHighAccuracy: false, maximumAge: 300000, timeout: 12000 }
  );
}

/* Κρατάει το πεδίο που έγραφε ο χρήστης ενεργό μετά το redraw */
function captureFocus() {
  var el = document.activeElement;
  if (!el || !el.dataset || !el.dataset.field) return null;
  return {
    field: el.dataset.field,
    start: el.selectionStart,
    end: el.selectionEnd
  };
}

function restoreFocus(focus) {
  if (!focus) return;
  var el = document.querySelector('[data-field="' + focus.field + '"]');
  if (!el) return;
  el.focus();
  if (focus.start != null && el.setSelectionRange) {
    try {
      el.setSelectionRange(focus.start, focus.end);
    } catch (e) {
      /* τα date/time/select πεδία δεν υποστηρίζουν selection */
    }
  }
}

/* --------------------------------------------------------------------------
   ΚΛΙΚ
   -------------------------------------------------------------------------- */
function closeOverlays() {
  S.ui.sheet = null;
  S.ui.filterDraft = null;
  S.authPrompt = null;
}

function setPhotoCarouselIndex(carouselId, destinationId, index) {
  var destination = getDestination(destinationId);
  if (!destination) return;
  var count = destinationPhotos(destination).length;
  if (count < 2) return;

  S.ui.photoIndexes = S.ui.photoIndexes || {};
  S.ui.photoIndexes[carouselId] = ((index % count) + count) % count;
  render();
}

document.addEventListener("click", function (event) {
  /* Τα πεδία φόρμας τα χειρίζονται οι listeners input/change */
  if (event.target.closest("input, select, textarea")) return;

  var el = event.target.closest("[data-action]");
  if (!el || el.tagName === "FORM") return;

  var action = el.dataset.action;
  var id = el.dataset.id;
  var value = el.dataset.value;
  var draft;

  switch (action) {
    case "setLanguage":
      S.language = value === "en" ? "en" : "el";
      storageSet("treko:language", S.language);
      render();
      return;
    /* --- Πλοήγηση --- */
    case "back":
      back();
      return;
    case "goSignup":
      closeOverlays();
      go({ name: "signup" });
      return;
    case "goLogin":
      closeOverlays();
      go({ name: "login" });
      return;
    case "replaceLogin":
      replaceRoute({ name: "login" });
      return;
    case "replaceSignup":
      replaceRoute({ name: "signup" });
      return;
    case "continueAsGuest":
      continueAsGuest();
      return;
    case "logout":
      logout();
      return;
    case "navTab":
      closeOverlays();
      resetTo(
        el.dataset.tab === "explore" ? { name: "explore", focus: true } : { name: el.dataset.tab }
      );
      return;
    case "openDestination":
      go({ name: "destination", id: id });
      return;
    case "photoPrevious":
      setPhotoCarouselIndex(
        el.dataset.carouselId,
        el.dataset.destinationId,
        (Number(S.ui.photoIndexes && S.ui.photoIndexes[el.dataset.carouselId]) || 0) - 1
      );
      return;
    case "photoNext":
      setPhotoCarouselIndex(
        el.dataset.carouselId,
        el.dataset.destinationId,
        (Number(S.ui.photoIndexes && S.ui.photoIndexes[el.dataset.carouselId]) || 0) + 1
      );
      return;
    case "photoGoTo":
      setPhotoCarouselIndex(
        el.dataset.carouselId,
        el.dataset.destinationId,
        Number(el.dataset.index)
      );
      return;
    case "openTrip":
      go({ name: "trip", id: id });
      return;
    case "openTripFromNotification":
      closeOverlays();
      go({ name: "trip", id: id });
      return;
    case "createTripHere":
      if (requireAccount("Για να οργανώσεις ομαδική εκδρομή χρειάζεσαι λογαριασμό.")) {
        go({ name: "createTrip", destinationId: id });
      }
      return;
    case "createTripNew":
      if (requireAccount("Για να οργανώσεις ομαδική εκδρομή χρειάζεσαι λογαριασμό.")) {
        go({ name: "createTrip" });
      }
      return;
    case "editPrefs":
      go({ name: "onboarding", edit: true });
      return;
    case "goExploreFocus":
      go({ name: "explore", focus: true });
      return;
    case "goExploreFilters":
      go({ name: "explore", openFilters: true });
      return;
    case "promptSignup":
      S.authPrompt = null;
      go({ name: "signup" });
      return;
    case "promptLogin":
      S.authPrompt = null;
      logout({ name: "login" });
      return;

    /* --- Αρχική --- */
    case "setHomeActivity":
      S.ui.homeActivity = value;
      render();
      return;
    case "toggleHomeDate":
      S.ui.homeDate = S.ui.homeDate ? null : nextSaturday();
      render();
      return;
    case "toggleShowAll":
      S.ui.homeShowAll = !S.ui.homeShowAll;
      render();
      return;
    case "openNotifications":
      S.ui.sheet = "notifications";
      render();
      return;

    /* --- Αναζήτηση & φίλτρα --- */
    case "openFilters":
      S.ui.sheet = "filters";
      S.ui.filterDraft = JSON.parse(JSON.stringify(S.filters));
      render();
      return;
    case "closeSheet":
      closeOverlays();
      render();
      return;
    case "clearQuery":
      S.filters = Object.assign({}, S.filters, { query: "" });
      render();
      return;
    case "searchNearPlace":
      S.locationRequestId += 1;
      S.location = null;
      S.locationStatus = null;
      S.filters = Object.assign({}, S.filters, { query: value });
      render();
      return;
    case "useMyLocation": {
      if (S.locationStatus === "ready") {
        S.locationRequestId += 1;
        S.location = null;
        S.locationStatus = null;
        render();
        return;
      }
      requestCurrentLocation();
      return;
    }
    case "useMeetingLocation": {
      if (!navigator.geolocation) {
        showToast(
          S.language === "en"
            ? "This browser cannot access your location."
            : "Αυτός ο browser δεν μπορεί να εντοπίσει την τοποθεσία σου."
        );
        return;
      }
      navigator.geolocation.getCurrentPosition(
        function (position) {
          if (route().name !== "createTrip") return;
          var lat = position.coords.latitude;
          var lon = position.coords.longitude;
          createTripDraft().startCoordinates = { lat: lat, lon: lon };
          createTripDraft().meetingPoint =
            lat.toFixed(6) + ", " + lon.toFixed(6);
          showToast(
            S.language === "en"
              ? "Exact starting coordinates added."
              : "Προστέθηκαν οι ακριβείς συντεταγμένες εκκίνησης."
          );
        },
        function (error) {
          var message =
            error.code === error.PERMISSION_DENIED
              ? S.language === "en"
                ? "Location permission was denied. Enter the starting point manually."
                : "Δεν δόθηκε άδεια τοποθεσίας. Γράψε το σημείο εκκίνησης χειροκίνητα."
              : error.code === error.TIMEOUT
                ? S.language === "en"
                  ? "Location lookup timed out. Try again or enter the point manually."
                  : "Ο εντοπισμός άργησε. Δοκίμασε ξανά ή γράψε το σημείο χειροκίνητα."
                : S.language === "en"
                  ? "Your location is unavailable. Enter the starting point manually."
                  : "Η τοποθεσία δεν είναι διαθέσιμη. Γράψε το σημείο εκκίνησης χειροκίνητα.";
          showToast(message);
        },
        { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 }
      );
      return;
    }
    case "clearAllFilters":
      S.filters = JSON.parse(JSON.stringify(DEFAULT_FILTERS));
      render();
      return;
    case "removeFilterChip": {
      var key = el.dataset.key;
      var next = Object.assign({}, S.filters);
      if (key === "weather") next.weather = null;
      else if (key === "groupOnly") next.groupOnly = false;
      else
        next[key] = next[key].filter(function (x) {
          return x !== value;
        });
      S.filters = next;
      render();
      return;
    }
    case "toggleFilter": {
      draft = S.ui.filterDraft;
      var list = draft[el.dataset.key];
      draft[el.dataset.key] =
        list.indexOf(value) !== -1
          ? list.filter(function (x) {
              return x !== value;
            })
          : list.concat([value]);
      render();
      return;
    }
    case "setFilterWeather":
      draft = S.ui.filterDraft;
      draft.weather = draft.weather === value ? null : value;
      render();
      return;
    case "clearFilterDraft":
      S.ui.filterDraft = Object.assign(JSON.parse(JSON.stringify(DEFAULT_FILTERS)), {
        query: S.ui.filterDraft.query
      });
      render();
      return;
    case "applyFilters":
      S.filters = S.ui.filterDraft;
      closeOverlays();
      render();
      return;

    /* --- Ερωτηματολόγιο --- */
    case "toggleTrail":
      draft = onboardingDraft();
      draft.trails =
        draft.trails.indexOf(value) !== -1
          ? draft.trails.filter(function (x) {
              return x !== value;
            })
          : draft.trails.concat([value]);
      render();
      return;
    case "pickDifficulty":
      draft = onboardingDraft();
      draft.difficulty = draft.difficulty === value ? null : value;
      render();
      return;
    case "pickDuration":
      draft = onboardingDraft();
      draft.duration = draft.duration === value ? null : value;
      render();
      return;
    case "pickCompany":
      draft = onboardingDraft();
      draft.company = draft.company === value ? null : value;
      render();
      return;
    case "onboardingBack":
      draft = onboardingDraft();
      if (draft.step > 0) {
        draft.step -= 1;
        render();
      } else {
        back();
      }
      return;
    case "onboardingNext": {
      draft = onboardingDraft();
      var edit = !!route().edit;
      if (draft.step < 3) {
        draft.step += 1;
        render();
        return;
      }
      updatePrefs({
        trails: draft.trails,
        difficulty: draft.difficulty,
        duration: draft.duration,
        company: draft.company
      });
      showToast(
        edit ? "Οι προτιμήσεις σου ενημερώθηκαν" : "Έτοιμοι! Ορίστε οι πεζοπορίες για σένα."
      );
      if (edit) back();
      else resetTo({ name: "home" });
      return;
    }

    /* --- Εκδρομές --- */
    case "setTripsTab":
      S.ui.tripsTab = value;
      render();
      return;
    case "joinTrip":
      joinTrip(id);
      return;
    case "leaveTrip":
      leaveTrip(id);
      return;
    case "askCancel":
      S.ui.confirmCancel = true;
      render();
      return;
    case "dismissCancel":
      S.ui.confirmCancel = false;
      render();
      return;
    case "cancelTrip":
      cancelTrip(id);
      back();
      return;

    /* --- Διάφορα --- */
    case "toggleFavorite":
      toggleFavorite(id);
      return;
    case "deleteReview":
      if (
        !window.confirm(
          S.language === "en"
            ? "Delete this review and its photo?"
            : "Να διαγραφεί αυτή η κριτική και η φωτογραφία της;"
        )
      ) {
        return;
      }
      showToast(
        deleteDestinationReview(el.dataset.destinationId, id)
          ? S.language === "en"
            ? "Review deleted."
            : "Η κριτική διαγράφηκε."
          : S.language === "en"
            ? "Could not delete the review. Try again."
            : "Δεν ήταν δυνατή η διαγραφή. Δοκίμασε ξανά."
      );
      return;
    case "deleteReviewPhoto":
      if (
        !window.confirm(
          S.language === "en"
            ? "Remove the photo from this review?"
            : "Να αφαιρεθεί η φωτογραφία από αυτή την κριτική;"
        )
      ) {
        return;
      }
      showToast(
        deleteDestinationReviewPhoto(el.dataset.destinationId, id)
          ? S.language === "en"
            ? "Photo removed."
            : "Η φωτογραφία αφαιρέθηκε."
          : S.language === "en"
            ? "Could not remove the photo. Try again."
            : "Δεν ήταν δυνατή η αφαίρεση. Δοκίμασε ξανά."
      );
      return;
    case "resetDemo":
      resetDemo();
      return;
    default:
      return;
  }
});

var photoSwipeStart = null;
document.addEventListener(
  "touchstart",
  function (event) {
    var carousel = event.target.closest("[data-photo-carousel]");
    var touch = event.changedTouches[0];
    photoSwipeStart =
      carousel && touch
        ? {
            carouselId: carousel.dataset.photoCarousel,
            destinationId: carousel.dataset.destinationId,
            x: touch.clientX
          }
        : null;
  },
  { passive: true }
);
document.addEventListener(
  "touchend",
  function (event) {
    if (!photoSwipeStart) return;
    var touch = event.changedTouches[0];
    var carousel = event.target.closest("[data-photo-carousel]");
    if (!touch || !carousel || carousel.dataset.photoCarousel !== photoSwipeStart.carouselId) {
      photoSwipeStart = null;
      return;
    }

    var distance = touch.clientX - photoSwipeStart.x;
    if (Math.abs(distance) >= 45) {
      var index =
        Number(S.ui.photoIndexes && S.ui.photoIndexes[photoSwipeStart.carouselId]) || 0;
      setPhotoCarouselIndex(
        photoSwipeStart.carouselId,
        photoSwipeStart.destinationId,
        index + (distance < 0 ? 1 : -1)
      );
    }
    photoSwipeStart = null;
  },
  { passive: true }
);
document.addEventListener("touchcancel", function () {
  photoSwipeStart = null;
});

/* Πληκτρολόγιο: Escape κλείνει τα φύλλα, Enter/Space ενεργοποιεί τις κάρτες */
document.addEventListener("keydown", function (event) {
  var carousel = event.target.closest("[data-photo-carousel]");
  if (carousel && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
    var carouselId = carousel.dataset.photoCarousel;
    var index = Number(S.ui.photoIndexes && S.ui.photoIndexes[carouselId]) || 0;
    setPhotoCarouselIndex(
      carouselId,
      carousel.dataset.destinationId,
      index + (event.key === "ArrowRight" ? 1 : -1)
    );
    event.preventDefault();
    return;
  }
  if (event.key === "Escape") {
    if (S.ui.sheet || S.authPrompt) {
      closeOverlays();
      render();
    }
    return;
  }
  if (event.key !== "Enter" && event.key !== " ") return;
  var el = event.target;
  if (!el.dataset || !el.dataset.action || el.getAttribute("role") !== "button") return;
  event.preventDefault();
  el.click();
});

/* --------------------------------------------------------------------------
   ΠΕΔΙΑ: γράψιμο (input) και αλλαγή (change)
   -------------------------------------------------------------------------- */
document.addEventListener("input", function (event) {
  var el = event.target;
  var field = el.dataset ? el.dataset.field : null;
  if (!field) return;

  /* Η αναζήτηση φιλτράρει καθώς γράφεις */
  if (field === "query") {
    S.locationRequestId += 1;
    S.location = null;
    S.locationStatus = null;
    S.filters = Object.assign({}, S.filters, { query: el.value });
    render();
    return;
  }

  /* Τα υπόλοιπα κρατιούνται σιωπηλά — δεν χρειάζεται redraw σε κάθε γράμμα */
  if (field === "meetingPoint" || field === "description") {
    var tripDraft = createTripDraft();
    tripDraft[field] = el.value;
    if (field === "meetingPoint") tripDraft.startCoordinates = null;
    return;
  }
  if (route().name === "signup") {
    S.ui.signupDraft = S.ui.signupDraft || { name: "", email: "", password: "", accepted: true };
    if (field === "name" || field === "email" || field === "password") {
      S.ui.signupDraft[field] = el.value;
    }
    return;
  }
  if (route().name === "login") {
    S.ui.loginDraft = S.ui.loginDraft || { email: "", password: "" };
    if (field === "email" || field === "password") S.ui.loginDraft[field] = el.value;
  }
});

document.addEventListener("change", function (event) {
  var el = event.target;
  var action = el.dataset ? el.dataset.action : null;
  var field = el.dataset ? el.dataset.field : null;

  if (action === "toggleGroupOnly") {
    S.ui.filterDraft.groupOnly = el.checked;
    render();
    return;
  }
  if (field === "accepted") {
    S.ui.signupDraft = S.ui.signupDraft || { name: "", email: "", password: "", accepted: true };
    S.ui.signupDraft.accepted = el.checked;
    render();
    return;
  }
  /* Προορισμός / ημερομηνία / ώρα: αλλάζουν την πρόγνωση, άρα ξανασχεδιάζουμε */
  if (field === "dest" || field === "date" || field === "time") {
    createTripDraft()[field] = el.value;
    render();
  }
});

/* --------------------------------------------------------------------------
   ΦΟΡΜΕΣ
   -------------------------------------------------------------------------- */
function readForm(form) {
  var values = {};
  form.querySelectorAll("[data-field]").forEach(function (el) {
    values[el.dataset.field] = el.type === "checkbox" ? el.checked : el.value;
  });
  return values;
}

function encodeReviewPhoto(file) {
  return new Promise(function (resolve, reject) {
    var reader = new FileReader();
    reader.onerror = function () {
      reject(new Error("read"));
    };
    reader.onload = function () {
      var image = new Image();
      image.onerror = function () {
        reject(new Error("decode"));
      };
      image.onload = function () {
        try {
          var scale = Math.min(1, 1000 / Math.max(image.naturalWidth, image.naturalHeight));
          var canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
          canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
          var photo = canvas.toDataURL("image/jpeg", 0.72);
          if (photo.length > 1200000) {
            reject(new Error("large"));
            return;
          }
          resolve(photo);
        } catch (error) {
          reject(error);
        }
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function setReviewFormError(form, message) {
  var error = form.querySelector(".review-error");
  if (error) error.textContent = message;
}

document.addEventListener("submit", function (event) {
  var form = event.target.closest("form[data-action]");
  if (!form) return;
  event.preventDefault();
  var action = form.dataset.action;

  if (action === "submitSignup") {
    var v = readForm(form);
    S.ui.signupDraft = {
      name: v.name || "",
      email: v.email || "",
      password: v.password || "",
      accepted: !!v.accepted
    };
    S.ui.submitted = true;
    S.ui.errors = {
      name: (v.name || "").trim().length < 2 ? "Γράψε τουλάχιστον 2 χαρακτήρες." : "",
      email: !emailOk(v.email || "")
        ? "Αυτή η διεύθυνση email δεν φαίνεται έγκυρη. Έλεγξέ την και δοκίμασε ξανά."
        : "",
      password: !passwordOk(v.password || "")
        ? "Ο κωδικός πρέπει να έχει τουλάχιστον 6 χαρακτήρες."
        : ""
    };
    var valid =
      !S.ui.errors.name && !S.ui.errors.email && !S.ui.errors.password && S.ui.signupDraft.accepted;
    if (!valid) {
      render();
      return;
    }
    signup(v.name, v.email, v.password).then(function (error) {
      if (error) {
        S.ui.errors = { email: error };
        render();
      }
    });
    return;
  }

  if (action === "submitLogin") {
    var l = readForm(form);
    S.ui.loginDraft = { email: l.email || "", password: l.password || "" };
    if (!emailOk(l.email || "") || !l.password) {
      S.ui.formError = "Μη έγκυρο email ή κωδικός πρόσβασης.";
      render();
      return;
    }
    login(l.email, l.password).then(function (error) {
      if (error) {
        S.ui.formError = error;
        render();
      }
    });
    return;
  }

  if (action === "submitTrip") {
    var t = createTripDraft();
    var f = readForm(form);
    t.dest = f.dest || t.dest;
    t.date = f.date || t.date;
    t.time = f.time || t.time;
    t.meetingPoint = f.meetingPoint || "";
    t.description = f.description || "";
    S.ui.submitted = true;

    if (t.date < todayISO() || t.meetingPoint.trim().length < 3) {
      render();
      return;
    }
    var newId = createTrip({
      destinationId: t.dest,
      date: t.date,
      time: t.time,
      meetingPoint: t.meetingPoint.trim(),
      startCoordinates: t.startCoordinates || parseCoordinates(t.meetingPoint),
      description: t.description.trim() || "Ομαδική εξόρμηση — έλα να γνωριστούμε!"
    });
    if (newId) replaceRoute({ name: "trip", id: newId });
    return;
  }

  if (action === "sendMessage") {
    var input = form.querySelector('[data-field="message"]');
    var text = input ? input.value : "";
    if (!text.trim()) return;
    sendMessage(form.dataset.id, text);
    render();
    var box = document.querySelector("[data-scroll-bottom]");
    if (box) box.scrollTop = box.scrollHeight;
    return;
  }

  if (action === "submitReview") {
    var commentField = form.querySelector('[data-field="reviewText"]');
    var photoField = form.querySelector('[data-field="reviewPhoto"]');
    var ratingField = form.querySelector('input[name="reviewRating"]:checked');
    var comment = commentField ? commentField.value.trim() : "";
    var photoFile = photoField && photoField.files ? photoField.files[0] : null;
    var rating = ratingField ? Number(ratingField.value) : 0;
    var english = S.language === "en";
    if (rating < 1 || rating > 5) {
      setReviewFormError(
        form,
        english ? "Choose a star rating from 1 to 5." : "Επίλεξε βαθμολογία από 1 έως 5 αστέρια."
      );
      return;
    }
    if (!comment && !photoFile) {
      setReviewFormError(
        form,
        english ? "Add a comment or choose a photo." : "Γράψε ένα σχόλιο ή επίλεξε φωτογραφία."
      );
      return;
    }
    if (photoFile && photoFile.size > 8 * 1024 * 1024) {
      setReviewFormError(
        form,
        english ? "Choose an image smaller than 8 MB." : "Επίλεξε εικόνα μικρότερη από 8 MB."
      );
      return;
    }
    if (photoFile && photoFile.type && !photoFile.type.startsWith("image/")) {
      setReviewFormError(
        form,
        english ? "Choose a valid image file." : "Επίλεξε έγκυρο αρχείο εικόνας."
      );
      return;
    }

    var submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) submitButton.disabled = true;
    (photoFile ? encodeReviewPhoto(photoFile) : Promise.resolve(""))
      .then(function (photo) {
        if (!addDestinationReview(form.dataset.destinationId, comment, photo, rating)) {
          if (submitButton) submitButton.disabled = false;
          setReviewFormError(
            form,
            english
              ? "Could not save the review. Browser storage may be full."
              : "Δεν ήταν δυνατή η αποθήκευση. Ίσως ο χώρος του browser να έχει γεμίσει."
          );
          return;
        }
        S.ui.reviewError = null;
        render();
      })
      .catch(function () {
        if (submitButton) submitButton.disabled = false;
        setReviewFormError(
          form,
          english
            ? "The photo could not be processed. Try another image."
            : "Δεν ήταν δυνατή η επεξεργασία της φωτογραφίας. Δοκίμασε άλλη εικόνα."
        );
      });
  }
});

/* --------------------------------------------------------------------------
   ΕΚΚΙΝΗΣΗ
   -------------------------------------------------------------------------- */
render();
loadForecasts(render);
requestCurrentLocation();
