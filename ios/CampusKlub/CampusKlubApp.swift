import SwiftUI
import WebKit

// Campus Klub iOS shell (WKWebView). Build in Xcode on macOS:
// 1. New iOS App project named "Campus Klub", bundle id com.shawon.campusklub
// 2. Replace the generated App/ContentView files with the two files in this folder
// 3. Add index.html, styles.css, app.js, data.js, config.js from the repo root
//    to the app target (Copy Bundle Resources), in a "www" folder reference
// 4. Run on device/simulator; archive with your Apple ID signing for distribution
// A signed .ipa cannot be produced on Linux — Apple requires macOS + Xcode.

@main
struct CampusKlubApp: App {
    var body: some Scene { WindowGroup { ContentView() } }
}

struct ContentView: View {
    var body: some View { WebView().ignoresSafeArea() }
}

struct WebView: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView {
        let web = WKWebView()
        web.navigationDelegate = context.coordinator
        if let url = Bundle.main.url(forResource: "index", withExtension: "html",
                                      subdirectory: "www") {
            web.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        }
        return web
    }
    func updateUIView(_ uiView: WKWebView, context: Context) {}
    func makeCoordinator() -> Coordinator { Coordinator() }

    class Coordinator: NSObject, WKNavigationDelegate {
        func webView(_ webView: WKWebView,
                     decidePolicyFor action: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            if let url = action.request.url, url.scheme == "https" || url.scheme == "http" {
                UIApplication.shared.open(url)
                decisionHandler(.cancel)
            } else {
                decisionHandler(.allow)
            }
        }
    }
}
