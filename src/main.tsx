import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
// Old bookmarks converge on the same Pages entry.
const url = new URL(window.location.href);
const params = url.searchParams;
if (params.get('doc') === 'tpl-homepage' || params.get('preview') === 'v3') {
  params.delete('preview');
  params.set('doc', 'page-homepage');
  window.history.replaceState(null, '', url);
}
const preview = params.get('doc') === 'page-homepage' && params.get('view') === 'full';
const App = preview ? lazy(() => import('./components/v3/HomepageDemo')) : lazy(() => import('./App'));
if (preview) {
  document.title = 'Homepage V3 · Local demo | Merach Design System';
  document.documentElement.lang = 'en';
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={null}><App /></Suspense>
  </StrictMode>
);
