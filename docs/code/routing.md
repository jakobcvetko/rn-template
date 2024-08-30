# Routing

We are using Expo router (https://docs.expo.dev/router/advanced/stack/). It is the standard library for the new React Native expo applications. The routing is file based and is defined in the `app` folder.

## Demo explanation

Each folder represents a route and can have a custom layout defined in the `_layout.tsx`.
Quick overview of our demo route structure:

## STACK

Pages in our demo app:

- / (entry point of the app, index.tsx on top level in app folder)
- /home
- /flower-list
- /flower-list/create
- /flower-list/flowerName (dynamic route, in this example `flowerName` is passed as a param)

## TABS

Expo router handles `(tabs)` as a special naming which indicates the layout of this pages will be based on tabs. Styling of tabs is done in the \_layout.tsx

Pages in our demo app:

- index (account page)
- /settings
