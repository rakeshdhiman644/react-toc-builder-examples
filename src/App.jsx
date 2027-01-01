import React, { useEffect, useState } from "react";
import { generateToc, TocWrapper } from "./vendor/react-toc-builder.js";
import { articleHtml } from "./content.js";

const CUSTOM_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h10M4 18h13"></path></svg>`;

// Generated HTML for the read-only examples.
const HTML = {
  default: generateToc(articleHtml, 0),
  scrollspy: generateToc(articleHtml, 0, null, "scrollspy"),
  collapsible: generateToc(articleHtml, 0, null, "collapsible"),
  inline: generateToc(articleHtml, 0, null, "inline"),
  floating: generateToc(articleHtml, 0, null, "floating"),
  minimal: generateToc(articleHtml, 0, null, "minimal"),
  sidebarLeft: generateToc(articleHtml, 0, null, "sidebar", {
    tocPosition: "left",
  }),
  sidebarRightSticky: generateToc(articleHtml, 0, null, "sidebar", {
    tocPosition: "right",
    sticky: true,
  }),
  sidebarScrollspy: generateToc(articleHtml, 0, null, "scrollspy", {
    layout: "sidebar",
    sticky: true,
  }),
  sidebarCollapsible: generateToc(articleHtml, 0, null, "collapsible", {
    layout: "sidebar",
  }),
  sidebarInline: generateToc(articleHtml, 0, null, "inline", {
    layout: "sidebar",
  }),
  customIcon: generateToc(articleHtml, 0, CUSTOM_ICON, "default"),
  wrapperBase: generateToc(articleHtml, 0, null, "scrollspy", {
    layout: "sidebar",
    tocPosition: "left",
    sticky: false,
  }),
};

const NAV = [
  { path: "/", label: "Home" },
  { path: "/default", label: "Default" },
  { path: "/scrollspy", label: "Scrollspy" },
  { path: "/collapsible", label: "Collapsible" },
  { path: "/inline", label: "Inline" },
  { path: "/floating", label: "Floating" },
  { path: "/minimal", label: "Minimal" },
  { path: "/sidebar-left", label: "Sidebar left" },
  { path: "/sidebar-right-sticky", label: "Sidebar right + sticky" },
  { path: "/sidebar-scrollspy", label: "Sidebar + scrollspy" },
  { path: "/sidebar-collapsible", label: "Sidebar + collapsible" },
  { path: "/sidebar-inline", label: "Sidebar + inline" },
  { path: "/wrapper-override", label: "TocWrapper props" },
  { path: "/custom-icon", label: "Custom icon" },
];

function ExamplePage({ title, description, code, children }) {
  return (
    <main className="page">
      <h1>{title}</h1>
      <p className="lead">{description}</p>
      <pre className="code">
        <code>{code}</code>
      </pre>
      <div className="demo-box">{children}</div>
    </main>
  );
}

function HomePage({ navigate }) {
  const items = NAV.filter((item) => item.path !== "/");
  return (
    <main className="page">
      <h1>react-toc-builder examples</h1>
      <p className="lead">
        Click an example to see a TOC type or a layout option on a sample
        article.
      </p>
      <div className="grid">
        {items.map((item) => (
          <a
            key={item.path}
            className="card"
            href={item.path}
            onClick={(event) => {
              event.preventDefault();
              navigate(item.path);
            }}
          >
            <strong>{item.label}</strong>
            <span>{item.path}</span>
          </a>
        ))}
      </div>
    </main>
  );
}

function WrapperOverridePage() {
  const [type, setType] = useState("default");
  const [layout, setLayout] = useState("sidebar");
  const [tocPosition, setTocPosition] = useState("left");
  const [sticky, setSticky] = useState(false);

  return (
    <ExamplePage
      title="TocWrapper props"
      description="The generated HTML uses the sidebar layout and scrollspy. These props override it on the client: type, layout, tocPosition, and sticky."
      code={`generateToc(html, 0, null, "scrollspy", { layout: "sidebar" })

<TocWrapper
  html={html}
  type="${type}"
  layout="${layout}"
  tocPosition="${tocPosition}"
  sticky={${sticky}}
/>`}
    >
      <div className="controls">
        <label>
          type
          <select value={type} onChange={(e) => setType(e.target.value)}>
            {["default", "scrollspy", "collapsible", "inline"].map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        <label>
          layout
          <select value={layout} onChange={(e) => setLayout(e.target.value)}>
            <option value="sidebar">sidebar</option>
            <option value="default">default</option>
          </select>
        </label>
        <label>
          tocPosition
          <select
            value={tocPosition}
            onChange={(e) => setTocPosition(e.target.value)}
          >
            <option value="left">left</option>
            <option value="right">right</option>
          </select>
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={sticky}
            onChange={(e) => setSticky(e.target.checked)}
          />
          sticky
        </label>
      </div>
      <TocWrapper
        html={HTML.wrapperBase}
        type={type}
        layout={layout}
        tocPosition={tocPosition}
        sticky={sticky}
      />
    </ExamplePage>
  );
}

function getRoute() {
  return window.location.pathname.replace(/\/+$/, "") || "/";
}

export default function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const onPop = () => setRoute(getRoute());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = (path) => {
    if (getRoute() !== path) {
      window.history.pushState({}, "", path);
    }
    setRoute(path);
    window.scrollTo(0, 0);
  };

  const pages = {
    "/": () => <HomePage navigate={navigate} />,
    "/default": () => (
      <ExamplePage
        title="Default TOC"
        description="The default type inserts a card style TOC after the first paragraph. Click the toggle to open and close the list."
        code={`const html = generateToc(articleHtml, 0);\n\n<TocWrapper html={html} />`}
      >
        <TocWrapper html={HTML.default} />
      </ExamplePage>
    ),
    "/scrollspy": () => (
      <ExamplePage
        title="Scrollspy TOC"
        description="The scrollspy type highlights the section that is in view while you scroll."
        code={`const html = generateToc(articleHtml, 0, null, "scrollspy");\n\n<TocWrapper html={html} />`}
      >
        <TocWrapper html={HTML.scrollspy} />
      </ExamplePage>
    ),
    "/collapsible": () => (
      <ExamplePage
        title="Collapsible TOC"
        description="The collapsible type shows disclosure buttons next to headings that have children. Click a button to hide or show that branch."
        code={`const html = generateToc(articleHtml, 0, null, "collapsible");\n\n<TocWrapper html={html} />`}
      >
        <TocWrapper html={HTML.collapsible} />
      </ExamplePage>
    ),
    "/inline": () => (
      <ExamplePage
        title="Inline TOC"
        description="The inline type shows the top level headings as small chips in a row."
        code={`const html = generateToc(articleHtml, 0, null, "inline");\n\n<TocWrapper html={html} />`}
      >
        <TocWrapper html={HTML.inline} />
      </ExamplePage>
    ),
    "/floating": () => (
      <ExamplePage
        title="Floating TOC"
        description="The floating type stays in the bottom right corner. Click the button to open the list, then click a section to jump to it."
        code={`const html = generateToc(articleHtml, 0, null, "floating");\n\n<TocWrapper html={html} />`}
      >
        <TocWrapper html={HTML.floating} />
      </ExamplePage>
    ),
    "/minimal": () => (
      <ExamplePage
        title="Minimal TOC"
        description="The minimal type shows a thin progress rail on the right. Click a tick or use the arrow keys to move between sections."
        code={`const html = generateToc(articleHtml, 0, null, "minimal");\n\n<TocWrapper html={html} />`}
      >
        <TocWrapper html={HTML.minimal} />
      </ExamplePage>
    ),
    "/sidebar-left": () => (
      <ExamplePage
        title="Sidebar layout, left"
        description="The sidebar layout puts the TOC beside the content. The TOC takes 33% of the row and the content takes 67%."
        code={`const html = generateToc(articleHtml, 0, null, "sidebar", {\n  tocPosition: "left",\n});\n\n<TocWrapper html={html} />`}
      >
        <TocWrapper html={HTML.sidebarLeft} />
      </ExamplePage>
    ),
    "/sidebar-right-sticky": () => (
      <ExamplePage
        title="Sidebar layout, right and sticky"
        description="Set tocPosition to right to put the TOC on the right. Set sticky to true to keep the TOC on screen while you scroll."
        code={`const html = generateToc(articleHtml, 0, null, "sidebar", {\n  tocPosition: "right",\n  sticky: true,\n});\n\n<TocWrapper html={html} />`}
      >
        <TocWrapper html={HTML.sidebarRightSticky} />
      </ExamplePage>
    ),
    "/sidebar-scrollspy": () => (
      <ExamplePage
        title="Sidebar layout with scrollspy"
        description="Use the layout option to get the sidebar beside the content, and use the scrollspy type for the TOC behaviour."
        code={`const html = generateToc(articleHtml, 0, null, "scrollspy", {\n  layout: "sidebar",\n  sticky: true,\n});\n\n<TocWrapper html={html} />`}
      >
        <TocWrapper html={HTML.sidebarScrollspy} />
      </ExamplePage>
    ),
    "/sidebar-collapsible": () => (
      <ExamplePage
        title="Sidebar layout with collapsible"
        description="The sidebar layout also works with the collapsible type."
        code={`const html = generateToc(articleHtml, 0, null, "collapsible", {\n  layout: "sidebar",\n});\n\n<TocWrapper html={html} />`}
      >
        <TocWrapper html={HTML.sidebarCollapsible} />
      </ExamplePage>
    ),
    "/sidebar-inline": () => (
      <ExamplePage
        title="Sidebar layout with inline"
        description="The sidebar layout also works with the inline type. The chips wrap inside the narrow TOC column."
        code={`const html = generateToc(articleHtml, 0, null, "inline", {\n  layout: "sidebar",\n});\n\n<TocWrapper html={html} />`}
      >
        <TocWrapper html={HTML.sidebarInline} />
      </ExamplePage>
    ),
    "/wrapper-override": () => <WrapperOverridePage />,
    "/custom-icon": () => (
      <ExamplePage
        title="Custom icon"
        description="Pass an SVG string or an image path as the icon argument to change the toggle icon."
        code={`const icon = \`<svg viewBox="0 0 24 24">...</svg>\`;\nconst html = generateToc(articleHtml, 0, icon, "default");\n\n<TocWrapper html={html} />`}
      >
        <TocWrapper html={HTML.customIcon} />
      </ExamplePage>
    ),
  };

  const render = pages[route] || pages["/"];

  return (
    <div>
      <header className="topbar">
        <a
          className="brand"
          href="/"
          onClick={(event) => {
            event.preventDefault();
            navigate("/");
          }}
        >
          react-toc-builder
        </a>
        <nav className="nav">
          {NAV.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className={route === item.path ? "active" : ""}
              onClick={(event) => {
                event.preventDefault();
                navigate(item.path);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>
      {render()}
    </div>
  );
}
