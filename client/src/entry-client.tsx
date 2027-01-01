import "./styles/index.css";
import { hydrateRoot, createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { makeStore, type InitialState } from "./store/store";
import { initialDocument } from "../../shared/contentModel";

async function start() {
  const raw = document.getElementById("initial-state")?.textContent;
  const root = document.getElementById("root")!;
  let initial: InitialState;
  if (raw) {
    initial = JSON.parse(raw);
  } else {
    // Separate Vite development server: fetch current content through its API proxy.
    const preview = window.location.pathname.startsWith("/preview/");
    try {
      const response = await fetch(
        preview ? "/api/admin/draft" : "/api/public",
        { credentials: "same-origin" },
      );
      if (preview && response.status === 401) {
        window.location.replace("/admin");
        return;
      }
      if (!response.ok) throw new Error("Backend HTTP " + response.status);
      initial = {
        document: (
          await import("../../shared/contentSchema")
        ).documentSchema.parse(await response.json()),
        preview,
      };
    } catch (error) {
      console.error("Could not load website content", error);
      if (preview) {
        root.textContent = "Vorschau konnte nicht geladen werden.";
        return;
      }
      initial = { document: initialDocument(), preview: false };
    }
  }
  const store = makeStore(initial);
  const tree = (
    <Provider store={store}>
      <BrowserRouter basename={initial.preview ? "/preview" : undefined}>
        <App />
      </BrowserRouter>
    </Provider>
  );
  if (root.children.length) hydrateRoot(root, tree);
  else createRoot(root).render(tree);
}
void start();
