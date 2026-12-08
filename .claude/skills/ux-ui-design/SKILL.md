---
name: ux-ui-design
description: Design mobile and web flows, wireframes and component specs, especially fast set logging, photo/voice meal logging and the connected timeline. Use for screen design, flows or UI decisions.
---

# UX/UI design

## Product principles
- **Logging speed:** match or beat Hevy/Strong on taps per set. Previous weights pre-filled; one-tap "same as last".
- **One timeline:** lift → food → sauna → sleep/HRV → protocol log, filterable by domain.
- **Explain why:** every recommendation shows the data it used and an evidence link.
- **Progressive disclosure:** beginners see simple screens; advanced users unlock detail.
- **Platform conventions:** Apple HIG and Material 3; support dark mode and dynamic type.

## Deliverables
1. User flow (steps and decision points)
2. Screen list with states: empty, loading, error, success, offline
3. Wireframe descriptions (layout, hierarchy, primary action)
4. Component specs (props, states, accessibility labels)

## Health-specific rules
- Disclaimers and consent at the moment they matter, not buried.
- Red-flag and safety messages visually distinct and never dismissible by accident.
- No ads or third-party trackers on health screens.
- Recovery colors always paired with text or icons (accessibility).
