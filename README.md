# Namaste React

A small page that loads React 18 from a CDN and renders nested elements with `React.createElement`. There is no build step and no npm install.

## Run

Serve the folder over HTTP so the browser can load the scripts. Opening `index.html` as a file can block the CDN scripts.

```bash
cd React
python3 -m http.server 5500
```

Then open [http://127.0.0.1:5500](http://127.0.0.1:5500).

## What you should see

Two blocks on the page:

- `#root` renders one heading: "I am h1 tag in child".
- `#root2` renders two headings: an `h1` and an `h2`, both inside a child `div`.

Each block has its own DOM node and its own React root. `render` replaces the contents of that one node only.

## Files

| File | Role |
|---|---|
| `index.html` | Loads React and ReactDOM from unpkg, and has the two root `div`s. |
| `App.js` | Builds the element trees and renders them. |
| `index.css` | Colors for `#parent`, `#parent2`, and the headings. |

React and ReactDOM come from `https://unpkg.com`. The `crossorigin` attribute lets the browser show the real error message if one of those scripts fails.

## How rendering works

`React.createElement` returns a plain object. `ReactDOM.createRoot` attaches a root to a DOM node, and `root.render` turns that object into DOM.

Children after the props argument are nested elements. An array is optional. This is enough for two siblings:

```javascript
React.createElement(
  "div",
  { id: "child" },
  React.createElement("h1", {}, "I am h1 tag in child"),
  React.createElement("h2", {}, "I am h2 tag in child")
);
```

`createRoot` is called once per DOM node. Calling `render` again on the same root replaces what that root was showing.
