# Accessibility notes

- Trade choices and actions use native HTML controls rather than canvas-only text.
- The activity log uses an `aria-live` region to announce negotiation outcomes.
- The arena canvas has an accessible label.
- Controls have visible text labels and can be operated with a keyboard.
- Gameplay shortcuts are limited to documented movement keys, faction keys 1–3, and Escape; form controls are excluded from the global shortcut handler.

## Further improvement opportunities
- Add a text alternative for the current arena state.
- Review contrast and focus visibility in high-contrast browser settings.
- Test with screen readers and switch-access tools before making conformance claims.