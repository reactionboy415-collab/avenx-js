export class BrowserNavigationDelegate {
  /**
   * @param {import('../AvenxRouter').AvenxRouter} router
   */
  constructor(router) {
    this.router = router;
    this.handleClick = this.handleClick.bind(this);
    window.addEventListener('click', this.handleClick);
  }

  /**
   * Handles global click events to intercept data-ax-link navigations.
   * @param {MouseEvent} e
   */
  handleClick(e) {
    const target = e.target.closest('[data-ax-link]');
    
    // 1. If no target or event already handled, ignore
    if (!target || e.defaultPrevented) return;

    const isLink = target.tagName && target.tagName.toUpperCase() === 'A';
    const hasModifier = e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;

    // 2. For <a> tags, respect browser defaults for specialized clicks
    if (isLink) {
      // Only intercept primary button clicks without modifiers
      if (e.button !== 0 || hasModifier) return;

      // Ignore if target is not self (e.g., _blank)
      const targetAttr = target.getAttribute('target');
      if (targetAttr && targetAttr !== '_self') return;

      // Ignore if it is a download link
      if (target.hasAttribute('download')) return;
    }

    // 3. Perform router navigation
    const route = target.getAttribute('data-ax-link');
    if (route) {
      e.preventDefault();
      this.router.navigate(route);
    }
  }

  /**
   * Cleanup event listeners.
   */
  destroy() {
    window.removeEventListener('click', this.handleClick);
  }
}
