import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
export { SEO_PAGES } from './data/seoPages';

export function render(url: string): string {
  return renderToString(
    <React.StrictMode>
      <App initialPath={url} initialHash="" />
    </React.StrictMode>
  );
}
