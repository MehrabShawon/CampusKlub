# Campus Klub for iOS

SwiftUI + WKWebView shell in `CampusKlub/CampusKlubApp.swift`, wrapping the
same web app as Android and the browser version. `localStorage` persists in
WKWebView, so onboarding, members and tasks work offline the same way.

Build steps (needs a Mac with Xcode — Apple does not allow building or
signing iOS apps on Linux/Windows):

1. Xcode → New Project → iOS App, name **Campus Klub**,
   bundle identifier `com.shawon.campusklub`, interface SwiftUI.
2. Replace the generated app file with `CampusKlub/CampusKlubApp.swift`.
3. Drag `index.html`, `styles.css`, `app.js`, `data.js`, `config.js`
   from the repo root into the project as a **www** folder reference,
   added to the app target.
4. Run on simulator/device. For sharing, Archive and sign with an
   Apple ID (free personal team works for your own devices, 7-day expiry;
   TestFlight/App Store needs the paid developer program).
