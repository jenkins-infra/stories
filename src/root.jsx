import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router';
import { getPageMeta } from './utils/meta.js';
import './theme/color-scheme.css';

export function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" type="image/svg+xml" href="/jenkins.svg" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <script src="https://unpkg.com/@webcomponents/webcomponentsjs@2.6.0/webcomponents-loader.js" />
        <script src="https://unpkg.com/lit@2.4.0/polyfill-support.js" />
        <script
          type="module"
          src="https://cdn.jsdelivr.net/npm/ionicons/dist/ionicons/ionicons.esm.js"
        />
        <script
          noModule
          src="https://cdn.jsdelivr.net/npm/ionicons/dist/ionicons/ionicons.js"
        />
        <script
          type="module"
          src="https://unpkg.com/@jenkinsci/jenkins-io-components?module"
        />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export function meta() {
  return getPageMeta();
}

export default function App() {
  return <Outlet />;
}
