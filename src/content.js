// Shared sample article used by every example page.
export const articleHtml = `
<p>This is a sample article used to show how react-toc-builder builds a Table of Contents. It has several sections, subsections, and deep headings.</p>
<h2>Getting Started</h2>
<p>React-toc-builder reads the headings in your HTML. It then builds a nested table of contents and injects heading IDs.</p>
<p>You can use it on the server, on the client, or both.</p>
<h3>Installation</h3>
<p>Install the package from npm with your package manager of choice.</p>
<h4>Requirements</h4>
<p>The package needs React 17 or newer. It also needs a DOM to sanitize HTML, or a safe server fallback.</p>
<h5>Node Version</h5>
<p>Use a Node version that your framework supports. React-toc-builder itself has no special Node requirement.</p>
<h6>Notes</h6>
<p>Deep headings like this one show how the TOC keeps the heading order from your document.</p>
<h3>Quick Setup</h3>
<p>Call generateToc with your HTML, then pass the result to TocWrapper.</p>
<p>The default call inserts the TOC after the first paragraph.</p>
<h2>Core Concepts</h2>
<p>Each TOC type changes how the list looks and behaves. The markup stays the same, so you can switch types at any time.</p>
<h3>Headings</h3>
<p>The builder reads h2 to h6 headings. It ignores h1, so your page title stays outside the list.</p>
<h4>Heading IDs</h4>
<p>If a heading already has an id, the builder keeps it. If not, it creates a stable id from the heading text.</p>
<h4>Nesting</h4>
<p>The list nests by heading level. An h3 goes under the h2 above it, and so on.</p>
<h3>Sanitizing</h3>
<p>Input HTML is cleaned with DOMPurify before the builder reads it.</p>
<p>This helps when your content comes from a CMS or from users.</p>
<h2>Layout Options</h2>
<p>You can pick a TOC type, or you can change the layout on TocWrapper.</p>
<h3>Types</h3>
<p>Types include default, scrollspy, collapsible, inline, floating, and minimal.</p>
<h3>Sidebar Layout</h3>
<p>The sidebar layout puts the TOC beside the content.</p>
<p>The TOC takes one third of the width. The content takes the rest.</p>
<h4>Side</h4>
<p>Use tocPosition to place the TOC on the left or on the right.</p>
<h4>Sticky</h4>
<p>Set sticky to true to keep the TOC on screen while the reader scrolls.</p>
<h2>Styling</h2>
<p>The bundled styles ship inside the generated HTML. You can also import styles.css in your app.</p>
<h3>Themes</h3>
<p>Override the CSS custom rules in your own stylesheet to match your brand.</p>
<h4>Colors</h4>
<p>Each type uses a small set of neutral colors that are easy to replace.</p>
<h2>Accessibility</h2>
<p>The toggle button uses aria-expanded. Links get aria-current when the reading position matches.</p>
<h3>Keyboard</h3>
<p>All controls are buttons or links, so they work with the keyboard.</p>
<h3>Motion</h3>
<p>Smooth scrolling turns off when the user prefers reduced motion.</p>
<h2>FAQ</h2>
<h3>Does it work with Next.js?</h3>
<p>Yes. TocWrapper is a client component, so it works in the App Router.</p>
<h3>Can I change the TOC after render?</h3>
<p>Yes. Pass new props to TocWrapper and it updates the TOC in place.</p>
<p>This is the last paragraph of the sample article. Scroll back to the TOC to jump to any section.</p>
`;
