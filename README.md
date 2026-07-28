# oli-portfolio

Personal portfolio site for Oliver Hennessey. Static HTML, CSS and vanilla JavaScript,
no framework and no build step, hosted on GitHub Pages.

## Structure

```
index.html         Landing page
cyber.html         My Cyber Journey
cadets.html        My Cadet Journey
education.html     Education
assets/css/style.css   All shared styles
assets/js/main.js      Footer year, header state, scroll reveal
assets/img/            Images (empty for now)
.nojekyll              Tells GitHub Pages to serve the files as-is
```

## Run it locally

```
py -m http.server 8000
```

Then open http://localhost:8000

## Filling in the content

Every gap is marked with a `class="placeholder"` block. They render as dashed amber
boxes so they are impossible to miss. Replace the whole element with normal markup,
for example:

```html
<p class="placeholder">[LIST WHAT'S RELEVANT]</p>
```

becomes

```html
<p>Networking, cyber security principles, digital environments.</p>
```

For bulleted content there is a `.list` class, and for short tags there is `.chips`.

To search for what is left:

```
git grep -n "placeholder"
```

## Design notes

Dark ink base (`#0b0d12`) with a single warm amber accent (`#ffb03b`). Headings are
Fraunces, body text is Inter, small labels use the system monospace stack. All colour
and spacing values are CSS custom properties at the top of `style.css`, so changing the
accent is a one-line edit.
