# Fake Pre-loader Website — Runnable Reconstruction

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/fake-preloader-reconstruction/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Reconstruction of the uploaded 9.6-second tutorial **“Adding Fake Pre-loader to Website”**.

## Source fragments readable in the video

### HTML
```html
<div class="loader_bg">
  <div class="loader"></div>
</div>
```

### CSS
```css
.loader_bg {
  position: fixed;
  z-index: 999999;
  background: #fff;
  width: 100%;
  height: 100%;
}

.loader {
  border: 0 solid transparent;
  border-radius: 50%;
  width: 250px;
  height: 250px;
  margin: 50px;
  position: absolute;
  top: calc(50vh - 75px);
  left: calc(50vw - 75px);
}
```

### JavaScript
```js
setTimeout(function () {
  $(".loader_bg").fadeToggle();
}, 2500);
```

## How the reconstruction works

- `.loader_bg` is a fixed, white, full-viewport overlay with `z-index: 999999`.
- `.loader` keeps the dimensions shown in the video.
- Two small animated rings are drawn with pseudo-elements to reproduce the pink circular spinner visible in the preview.
- The overlay fades away after 2500 milliseconds.
- The original jQuery `fadeToggle()` behavior is implemented using CSS transitions and vanilla JavaScript, so no external dependency is needed.
- The underlying sample page includes a button to replay the loader.

## Run

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Files

```text
fake-preloader-reconstruction/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Accuracy note

The readable snippets above are transcribed from the video. The original loader's pseudo-element animation rules and the full website markup are not visible in the short recording, so those portions are reconstructed. This is a front-end demo; it does not measure or wait for actual network/resource loading.
