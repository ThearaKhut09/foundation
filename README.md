# Foundation (HTML/CSS)

## ស្លាយ: CSS Grid Layout (ភាសាខ្មែរ)

- បើកស្លាយ៖ [slide/grid-layout-kh.html](slide/grid-layout-kh.html)
- មានការពន្យល់ជាខ្មែរ + កូដឧទាហរណ៍ + Demo អាចរត់បានក្នុងស្លាយ

### របៀបប្រើ (Presentation)

- ប្ដូរស្លាយ៖ `←` / `→`
- លោតទៅដើម/ចុង៖ `Home` / `End`
- Jump ទៅលេខស្លាយ៖ ចុច `G` ហើយបញ្ចូលលេខ

### បើកជាវិធីសាមញ្ញ

1. Double‑click [slide/grid-layout-kh.html](slide/grid-layout-kh.html) ដើម្បីបើកក្នុង browser

> ចំណាំ៖ Browser ខ្លះអាចមានកម្រិតចំពោះ JavaScript នៅពេលបើកជា file://។ ប្រសិនបើប៊ូតុង/keyboard navigation មិនដំណើរការ សូមប្រើ local server ខាងក្រោម។

### បើកជាមួយ Local Server (ណែនាំ)

**Option A: Python (មានស្រាប់នៅម៉ាស៊ីនជាច្រើន)**

```bash
python -m http.server 5173 --directory d:\foundation
```

បន្ទាប់មកបើក៖

- http://localhost:5173/slide/grid-layout-kh.html

**Option B: VS Code Live Server**

- Install extension “Live Server”
- Right click [slide/grid-layout-kh.html](slide/grid-layout-kh.html) → “Open with Live Server”

## ស្លាយ (នៅក្នុង README) — CSS Grid Layout (ភាសាខ្មែរ)

> ទម្រង់នេះសរសេរជា Markdown ដូចស្លាយ (ចែកដោយ `---`) ដើម្បីអាន/បង្រៀនបានក្នុង GitHub/VS Code ទាំងអស់។

### មាតិកា

- Slide 1 — គម្រប + គោលបំណង
- Slide 2 — Grid គឺអ្វី?
- Slide 3 — Grid container + columns/rows
- Slide 4 — `fr`, `repeat()`, `gap`
- Slide 5 — `minmax()` + `auto-fit/auto-fill` (responsive)
- Slide 6 — ដាក់ទីតាំង item: `grid-column` / `grid-row`
- Slide 7 — `grid-template-areas` (layout ងាយ)
- Slide 8 — Alignment: `justify/align/place-*`
- Slide 9 — Implicit grid + `grid-auto-*`
- Slide 10 — Mini project: page layout (responsive)
- Slide 11 — សង្ខេប + cheat sheet

---

## Slide 1 — CSS Grid Layout

**Grid** ជាវិធីរៀបចំប្លង់ 2D (columns + rows) សម្រាប់ layout ទំព័រ ឬ card grid។

គោលបំណង៖

- យល់អំពី Grid container / items / tracks
- អាចសរសេរ grid សម្រាប់ layout ប្រើជាក់ស្ដែង
- ធ្វើ responsive grid ដោយ `auto-fit + minmax`

---

## Slide 2 — Grid គឺអ្វី?

ពាក្យសំខាន់ៗ៖

- **Grid Container**: element ដែលដាក់ `display: grid;`
- **Grid Items**: children របស់ container
- **Tracks**: columns/rows
- **Lines**: បន្ទាត់ចែក track (line 1,2,3…)
- **Gap**: ចន្លោះរវាង track

កូដ minimal:

```css
.grid {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-rows: auto auto;
  gap: 12px;
}
```

---

## Slide 3 — បង្កើត Grid container + columns/rows

HTML:

```html
<div class="grid basic">
  <div class="box">1</div>
  <div class="box">2</div>
  <div class="box">3</div>
  <div class="box">4</div>
  <div class="box">5</div>
  <div class="box">6</div>
</div>
```

CSS:

```css
.basic {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: auto auto;
  gap: 10px;
}
```

ចំណាំ៖ `grid-template-columns` កំណត់ចំនួន columns និងទំហំ។ `grid-template-rows` កំណត់ rows។

---

## Slide 4 — `fr`, `repeat()`, `gap`

- `fr` = fraction នៃទំហំទំនេរ (flexible)
- `repeat()` ធ្វើឲ្យកូដខ្លី
- `gap` = ចន្លោះ row/column

```css
.gridA {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr; /* កណ្ដាលធំជាង */
  gap: 12px 16px; /* row-gap col-gap */
}

.gridB {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}
```

---

## Slide 5 — `minmax()` + `auto-fit/auto-fill` (Responsive)

Pattern ពេញនិយមសម្រាប់ card grid:

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
}
```

និយមន័យខ្លីៗ៖

- `minmax(180px, 1fr)` = column តូចបំផុត 180px ប៉ុន្តែអាចលូតដល់ 1fr
- `auto-fit` = បន្ថែម/កាត់ columns ដោយស្វ័យប្រវត្តិតាមទំហំ container
- `auto-fill` = ស្រដៀង auto-fit តែអាចទុក track ទទេ (មើលឃើញខុសនៅករណីខ្លះ)

---

## Slide 6 — ដាក់ទីតាំង item: `grid-column` / `grid-row`

អាចប្រើ line numbers ឬ `span`:

```css
.layout {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 70px;
  gap: 12px;
}

.item1 {
  grid-column: 1 / 3;
} /* from line 1 to 3 */
.item2 {
  grid-column: 3 / -1;
} /* to last line */
.item3 {
  grid-column: 2 / span 2;
} /* start 2, span 2 columns */
.item4 {
  grid-row: 2 / span 2;
} /* span 2 rows */
```

ចំណាំ៖ `-1` សំដៅ line ចុងក្រោយ។

---

## Slide 7 — `grid-template-areas` (layout ងាយ)

គូរ layout ដោយ string ដើម្បីអានងាយ/កែប្រែងាយ៖

```css
.page {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-rows: 70px 1fr 60px;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  gap: 12px;
}

.header {
  grid-area: header;
}
.sidebar {
  grid-area: sidebar;
}
.main {
  grid-area: main;
}
.footer {
  grid-area: footer;
}
```

HTML:

```html
<div class="page">
  <header class="header">Header</header>
  <aside class="sidebar">Sidebar</aside>
  <main class="main">Main</main>
  <footer class="footer">Footer</footer>
</div>
```

---

## Slide 8 — Alignment: `justify/align/place-*`

Alignment មាន 2 កម្រិត៖

- **tracks (content)**: `justify-content`, `align-content`, `place-content`
- **items (in cells)**: `justify-items`, `align-items`, `place-items`

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 120px);
  grid-auto-rows: 80px;
  gap: 12px;

  place-items: center; /* align-items + justify-items */
  place-content: center; /* align-content + justify-content */
}
```

---

## Slide 9 — Implicit grid + `grid-auto-*`

បើ items ច្រើនជាង explicit tracks → ប្រព័ន្ធបង្កើត implicit rows/columns។

```css
.implicit {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 60px;
  gap: 12px;

  /* optional: ព្យាយាមបំពេញ gaps */
  grid-auto-flow: dense;
}
```

---

## Slide 10 — Mini project: Page layout (responsive)

Desktop layout:

```css
.site {
  display: grid;
  grid-template-columns: 220px 1fr 260px;
  grid-template-rows: 72px 1fr 60px;
  grid-template-areas:
    "header header header"
    "nav content aside"
    "footer footer footer";
  gap: 12px;
}

.sHeader {
  grid-area: header;
}
.sNav {
  grid-area: nav;
}
.sContent {
  grid-area: content;
}
.sAside {
  grid-area: aside;
}
.sFooter {
  grid-area: footer;
}
```

Mobile/tablet (column 1):

```css
@media (max-width: 900px) {
  .site {
    grid-template-columns: 1fr;
    grid-template-rows: 72px auto 1fr auto 60px;
    grid-template-areas:
      "header"
      "nav"
      "content"
      "aside"
      "footer";
  }
}
```

---

## Slide 11 — សង្ខេប + Cheat sheet

```css
/* Start */
.container {
  display: grid;
}

/* Tracks */
.container {
  grid-template-columns: 200px 1fr 1fr;
  gap: 12px;
}

/* Responsive cards */
.cards {
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
}

/* Place item */
.item {
  grid-column: 1 / span 2;
}
```

ហាត់ប្រាណ (exercise):

- ធ្វើ card grid 12 cards ដែល responsive
- ធ្វើ dashboard layout (sidebar + content)
- ធ្វើ landing layout ប្រើ `grid-template-areas`

## Folder structure (សង្ខេប)

- css/ — ឧទាហរណ៍ HTML/CSS
- html/ — ឧទាហរណ៍ HTML
- slide/ — ស្លាយ (រួមមាន CSS Grid deck)
- test/ — សម្រាប់សាកល្បង
