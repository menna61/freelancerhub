# ClientHub

Vue 3 and Vite implementation of the ten app screens in the ClientHub Figma section. The project includes the dashboard, client directory, calendar, project cards and table, project details, files and project files, messages, and invoices.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Run `npm run build` for the production bundle and `npm run preview` to serve it locally.

## Demo behavior

Use the sidebar to move between screens. The Projects toolbar switches between cards and a table. The Medilink project connects the project detail, files, and message views.

Search and filters work against the sample records. The calendar supports month, week, and day navigation. Projects, clients, events, and invoice and message drafts created in the dialogs are stored in this browser. New events appear in the selected day's agenda. Files added from your device and conversation replies remain available for the current session. Message delivery, invoice delivery, and shared file storage require backend integration.

The layout adapts to desktop, tablet, and mobile. On narrower screens, table rows become labeled cards and the sidebar opens from the navigation button. Light and dark modes share the same theme tokens, and your preference is saved locally.

Create, profile, notifications, and contextual action menus open beside their controls. Use the arrow keys to navigate and Escape to close a menu. A confirmation appears after each save, and the notification bell shows recent activity from the current session. Dark mode uses the supplied Flowly logo.
