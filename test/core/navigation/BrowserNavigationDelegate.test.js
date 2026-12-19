import '../../helpers/register-happy-dom.js';
import { assert } from 'chai';
import { BrowserNavigationDelegate } from '../../../lib/core/runtime/navigation/BrowserNavigationDelegate.js';

describe('BrowserNavigationDelegate', () => {
  let routerMock;
  let delegate;

  beforeEach(() => {
    routerMock = {
      navigate: (path) => { routerMock.lastPath = path; },
      lastPath: null
    };
    delegate = new BrowserNavigationDelegate(routerMock);
  });

  afterEach(() => {
    delegate.destroy();
    document.body.innerHTML = '';
  });

  it('navigates on plain click', () => {
    const link = document.createElement('a');
    link.setAttribute('data-ax-link', '/test');
    document.body.appendChild(link);

    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    link.dispatchEvent(event);

    assert.strictEqual(routerMock.lastPath, '/test');
    assert.isTrue(event.defaultPrevented);
  });

  it('ignores click with Ctrl modifier on <a>', () => {
    const link = document.createElement('a');
    link.setAttribute('data-ax-link', '/test');
    document.body.appendChild(link);

    const event = new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true });
    link.dispatchEvent(event);

    assert.isNull(routerMock.lastPath);
    assert.isFalse(event.defaultPrevented);
  });

  it('ignores click with target="_blank" on <a>', () => {
    const link = document.createElement('a');
    link.setAttribute('data-ax-link', '/test');
    link.setAttribute('target', '_blank');
    document.body.appendChild(link);

    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    link.dispatchEvent(event);

    assert.isNull(routerMock.lastPath);
    assert.isFalse(event.defaultPrevented);
  });

  it('navigates on modified click for non-link elements (buttons)', () => {
    const btn = document.createElement('button');
    btn.setAttribute('data-ax-link', '/test-btn');
    document.body.appendChild(btn);

    const event = new MouseEvent('click', { bubbles: true, cancelable: true, shiftKey: true });
    btn.dispatchEvent(event);

    assert.strictEqual(routerMock.lastPath, '/test-btn');
    assert.isTrue(event.defaultPrevented);
  });

  it('respects defaultPrevented from child handlers', () => {
    const outer = document.createElement('div');
    outer.setAttribute('data-ax-link', '/outer');
    const inner = document.createElement('button');
    outer.appendChild(inner);
    document.body.appendChild(outer);

    inner.addEventListener('click', (e) => e.preventDefault());

    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    inner.dispatchEvent(event);

    assert.isNull(routerMock.lastPath);
  });
});
