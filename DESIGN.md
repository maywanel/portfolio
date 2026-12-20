# Portfolio design

An editorial, portrait-led portfolio for Mohamed El Messaadi, Backend & Systems Software Engineer. The visitor should understand the specialty and find contact details immediately, then explore the architecture and implementation of the work.

## Visual system

- Fixed dark theme, including under light system preferences: canvas `#111110`, surface `#1a1a18`, foreground `#f2f0eb`, secondary `#b9b7b0`, dividers `#353532`.
- System sans for body, UI, and headings: `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Arial, sans-serif`. Technical content uses `"SF Mono", ui-monospace, Menlo, Monaco, Consolas, monospace`. Both are Tailwind/global tokens; no font files are loaded. Large headings use -0.025em tracking; both font-smoothing properties are enabled.
- Oversized decorative systems lettering sits behind the supplied monochrome portrait. The semantic heading remains the person's name. Decorative lettering and diagrams are excluded from assistive technology.
- Pill CTAs, 14–16px card radii, subtle metallic gradients. The existing five-card project stack pairs implementation notes with project-specific evidence. TaskFlow and PageTurner use manually navigated screenshots; Webserv shows its request lifecycle, cube3d a captured frame, and minishell a command pipeline. Skills use compact category rows with separators.
- 1320px maximum content width, 56px desktop gutters, 20px mobile gutters. Section spacing scales from 80px to 140px. Layout changes at 1100px, 800px, 700px, and 380px.
- The journey page expands at 1600px to 88vw with a 1920px cap. Its hero copy centers vertically and display type scales up to 192px. Horizontal chapters expand to 640px; viewports at least 900px tall also receive larger reading text and chapter spacing. Smaller screens retain the baseline layout.
- The hero uses `public/me.png` directly, preserving transparency and aspect ratio. No separate portrait derivatives are required. Grayscale and edge fades are presentation CSS, not modifications of the original portrait.

## Motion

Implemented in `components/motion.tsx` using Framer Motion. Hero lettering has an entrance animation only; it does not move in response to scrolling. Ordinary scrolling is never intercepted. Pointer springs use duration 0.5s and bounce 0.2. Magnetic links move at most 7px horizontally and 5px vertically. Cards tilt at most 1.5 degrees per axis. Pointer leave/cancel and keyboard focus reset them.

Reveals use a 650ms ease-out `[0.23, 1, 0.32, 1]`, once per section, with visible server-rendered defaults. Reduced motion removes transforms. Magnetic and tilt interactions require a fine mouse pointer. Hover gradients fade over 250ms.

References: [Motion scroll](https://motion.dev/docs/react-use-scroll), [Motion springs](https://motion.dev/docs/react-use-spring), [accessible motion](https://motion.dev/docs/react-accessibility).

The hero quote replaces the stats row with a full-width, plus-separated moving ribbon inspired by jithinrp.com. Large system-monospace lettering uses a CSS dot pattern, keeping the charcoal palette and requiring no font download. It uses the shared viewport observer to pause offscreen and in hidden tabs; a pause/play button gives direct control. Reduced motion and no JavaScript show the full static quote.

## Preserved behavior

Navigation anchors, keyboard skip link, mobile navigation with Escape support, email copy feedback, printable resume, static export and GitHub Pages workflow. TaskFlow retains its honest private/in-development status until a verified repository URL is supplied. PageTurner links to its public repository. The downloadable résumé PDF is maintained independently and is not changed by typography updates.

## Homepage intro

On the first visit, a charcoal overlay shows Mohamed El Messaadi’s name. The M and E grow into the monogram as the other letters fade. The finished logo holds briefly before the overlay fades and the portfolio opens automatically.

Click, tap, Enter, Space, or Escape skips the intro. Dismissal restores scrolling and moves focus to the main content. Reduced motion uses a shorter fade. Returning visitors and visitors using the page without JavaScript go straight to the portfolio.

The completed wave starts a one-time hero sequence: BACKEND and the centered portrait rise together (800/1000ms), DEVELOPER rises in front of the lower torso after 850ms, and supporting copy/navigation fades in after 1650ms. The desktop copy sits below the portrait scene in two columns, stacking on mobile. Reduced motion uses a brief fade; no-JavaScript content stays visible.

The minishell project panel is an interactive browser simulation with a small virtual workspace, quoted arguments, and simple pipes. It supports help, echo, pwd, ls, whoami, cat, wc, and clear. It does not execute native code, access real files, or emulate every POSIX-shell feature.

## Hero particle lettering

BACKEND and DEVELOPER use dotted lettering inspired by the cursor interaction on johnyvino.com. The existing portrait layers, entrance sequence, and scroll position remain intact. A deferred canvas module samples the system-font letters and repels nearby dots from the mouse; the dots ease back to their original positions. Rendering stops after settling, and the shared viewport observer releases the enhancement offscreen or in hidden tabs. Touch and reduced-motion visitors receive static CSS dotted text. No font downloads or animation dependency were added.
