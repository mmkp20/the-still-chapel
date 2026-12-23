# The Still Chapel

**A quiet, browser-based chapel for prayer, reflection, and spiritual rest.**

[Visit the live chapel](https://the-still-chapel.pages.dev/)

![The warm interior of The Still Chapel](assets/chapel.jpg)

## Motivation

I wanted to create an online church where people could find a moment of peace in the middle of everyday life. Whether someone is feeling overwhelmed, seeking comfort, or simply looking for a quiet place to pray, the chapel is designed to offer a welcoming space they can visit at any time.

The project intentionally avoids chat, social feeds, and other distractions. Instead, it combines a calming visual environment, instrumental hymns, and personal reflection to encourage stillness and spiritual well-being. My goal is not to replace an in-person church, but to make a small, peaceful moment of connection with faith more accessible.

## Features

- **Always-open virtual chapel:** a quiet sanctuary with warm lighting and woodland views.
- **Instrumental hymns:** listen to *Amazing Grace* and *Jesus Loves Me*, with playback, track selection, seeking, and mute controls.
- **Personal prayer:** write, clear, or quietly reflect on a private prayer without submitting it to a server.
- **Reflection timer:** choose a five-, ten-, or twenty-minute reflection, or stay for an untimed session.
- **Quiet View:** hide the interface to enjoy the chapel without distractions.
- **Responsive design:** layouts adapt to desktop, portrait, and landscape screens.
- **No accounts or chat:** visitors can enter without signing up or interacting with other users.

## Technology

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic page structure, dialogs, and native audio playback |
| CSS3 | Responsive layout, atmospheric styling, and transitions |
| Vanilla JavaScript | Audio controls, prayer and reflection interactions, timer, and quiet mode |
| Cloudflare Pages | Public static-site hosting and HTTPS delivery |

The application is a static, client-side website. It does not require a backend, database, external JavaScript framework, or build step.

## Project Structure

```text
.
├── index.html
├── style.css
├── app.js
├── assets/
│   ├── chapel.jpg
│   ├── chapel-mobile.jpg
│   ├── amazing-grace.wav
│   └── jesus-loves-me.wav
└── README.md
```

## Getting Started

1. Download or clone the repository.
2. Open a terminal in the directory containing `index.html`.
3. Start a local development server using Python 3:

   ```bash
   python3 -m http.server 8000
   ```

4. Open [http://localhost:8000](http://localhost:8000) in a web browser.

No dependency installation is required. For mobile testing, use the deployed HTTPS website instead of opening a downloaded HTML file in a phone's file-preview app.

## Deployment

The project is deployed on Cloudflare Pages:

**https://the-still-chapel.pages.dev/**

To deploy another copy, upload the static site directory (or a ZIP containing its contents) to a static hosting service. Keep `index.html` at the root of the deployment and preserve the `assets/` directory.

## Design Decisions

- **Privacy by design:** the prayer text is handled locally in the page. The application does not submit prayer text or intentionally persist it. The hosting provider may process ordinary website access information.
- **Mobile-friendly audio:** playback starts in response to user interaction rather than relying on autoplay, which helps accommodate mobile browser media policies.
- **Minimal dependencies:** a static architecture reduces operational complexity and removes the need for a dedicated application server.
- **Distraction-free experience:** the interface prioritizes calm, a small number of meaningful actions, and an optional quiet mode.

## Testing and Current Limitations

The deployed site was opened in a desktop browser, and the prayer dialog and playback of both hymns were checked. The responsive layout and interaction logic have been designed with mobile browsers in mind, but testing on a physical iPhone and validating continuous playback across devices are still in progress.

The current version is a 2D immersive web experience, not a fully navigable 3D or multiplayer metaverse.

## Roadmap

Possible future improvements include:

- More instrumental hymns and refined audio delivery.
- Expanded accessibility and cross-browser testing.
- Progressive Web App (PWA) support for easier access from a phone's home screen.
- A more immersive, explorable chapel environment.
- Automated tests and a continuous integration workflow.

## Development and Credits

### Development
The project originated from my idea of creating an accessible virtual chapel for prayer and reflection. AI-assisted development was used to support the initial implementation, which was refined through iterative feedback, mobile compatibility improvements, and deployment testing.

### Music Credits
The original melodies and lyrics of [*Amazing Grace*](https://hymnary.org/hymn/OAR2020/279) and [*Jesus Loves Me*](https://hymnary.org/hymn/HH1909/133) are in the public domain in the United States. The instrumental tracks were independently synthesized for this project using Python, without third-party sound recordings or audio samples.

### Image Credits
The chapel background images were generated using OpenAI's image generation tools specifically for The Still Chapel project.

---

May this small space offer a moment of stillness and peace to anyone who visits.
