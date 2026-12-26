import type { ComponentType } from "react";
import { createRoot } from "react-dom/client";
import { Home } from "@/src/pages/Home";
import { Products } from "@/src/pages/Products";
import { Solutions } from "@/src/pages/Solutions";
import { About } from "@/src/pages/About";
import { Contact } from "@/src/pages/Contact";
import { Privacy } from "@/src/pages/Privacy";
import "./index.css";

/** Each HTML file names its page in data-page on the root element. */
const PAGES: Record<string, ComponentType> = {
  home: Home,
  products: Products,
  solutions: Solutions,
  about: About,
  contact: Contact,
  privacy: Privacy,
};

const root = document.getElementById("root")!;
const PageComponent = PAGES[root.dataset.page!];

createRoot(root).render(<PageComponent />);
