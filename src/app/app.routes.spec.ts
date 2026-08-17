import { routes, mainNavItems } from './app.routes';

describe('app routes', () => {
  it('redirects the empty path to /products', () => {
    const root = routes.find(r => r.path === '');
    expect(root?.redirectTo).toBe('/products');
    expect(root?.pathMatch).toBe('full');
  });

  it('declares a component for every navigable route', () => {
    const navigable = routes.filter(r => r.path !== '');
    expect(navigable.length).toBeGreaterThan(0);
    navigable.forEach(r => expect(r.component).toBeDefined());
  });

  it('points every main nav item at a declared route', () => {
    const paths = routes.map(r => `/${r.path}`);
    mainNavItems.forEach(item => expect(paths).toContain(item.path));
  });
});
