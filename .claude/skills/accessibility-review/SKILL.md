---
name: accessibility-review
description: Audit app screens and web pages against WCAG 2.2 AA and platform accessibility guidelines, then list fixes. Use when designing or reviewing UI, content or the website.
---

# Accessibility review (WCAG 2.2 AA)

## Checklist
- [ ] Text contrast ≥ 4.5:1 (3:1 for large text and UI components)
- [ ] Touch targets ≥ 44×44 pt (iOS) / 48×48 dp (Android)
- [ ] Dynamic type / text scaling to 200% without loss
- [ ] Screen reader labels on every control (VoiceOver, TalkBack); logical focus order
- [ ] Color is never the only signal (green/yellow/red recovery has text or icons)
- [ ] Respects reduce-motion; no flashing content
- [ ] Videos have captions; exercise demos have text cues
- [ ] Forms: visible labels, clear errors, no time limits on logging
- [ ] Timers (sauna) announce state changes accessibly
- [ ] Web: semantic HTML, keyboard navigable, skip links, alt text

## Output
| Issue | Where | WCAG criterion | Severity | Fix |
