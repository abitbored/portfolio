import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { App, metadata } from "./App";
import { projects } from "./projects";
import { profile } from "./profile";
import { shippingNote } from "./ShippingNote";
export const paths = [
  "/",
  shippingNote.path,
  ...projects.map((p) => "/projects/" + p.slug),
];
export function render(path: string) {
  return {
    body: renderToString(
      <StaticRouter location={path}>
        <App />
      </StaticRouter>,
    ),
    ...metadata(path),
  };
}
export { profile };
