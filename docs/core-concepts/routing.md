# Routing

Routing in Avenx-JS is designed to be seamless and standards-compliant.

## Navigation with data-ax-link

You can trigger router navigation by adding the `data-ax-link` attribute to any HTML element.

```html
<a href="#/login" data-ax-link="/login">Login</a>
<button data-ax-link="/dashboard">Go to Dashboard</button>
```

### Browser Behavior and Accessibility

When `data-ax-link` is used on an `<a>` (anchor) tag, the router automatically respects native browser behaviors to ensure a consistent user experience:

- **Modifier Keys:** Clicks combined with `Ctrl`, `Cmd` (Meta), `Shift`, or `Alt` will bypass the router, allowing the browser to perform its default action (like opening the link in a new tab or window).
- **Non-Primary Buttons:** Right-clicks or middle-clicks are ignored by the router.
- **Link Attributes:** If the anchor tag has a `target` attribute other than `_self` (e.g., `target="_blank"`) or a `download` attribute, the router will let the browser handle the navigation.
- **Event Propagation:** If a child element calls `event.preventDefault()`, the router will not trigger navigation.

For non-anchor elements like `<button>`, the router will intercept the click regardless of modifier keys, as these elements do not have standard browser-level "new tab" navigation behaviors.
