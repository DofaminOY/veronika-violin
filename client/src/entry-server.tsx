import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server.js";
import { Provider } from "react-redux";
import { makeStore, type InitialState } from "./store/store";
import { App } from "./App";
export function render(path: string, initial: InitialState) {
  const store = makeStore(initial);
  return renderToString(
    <Provider store={store}>
      <StaticRouter
        basename={initial.preview ? "/preview" : undefined}
        location={initial.preview ? "/preview" + path : path}
      >
        <App />
      </StaticRouter>
    </Provider>,
  );
}
