# State management

This project uses Redux for state management. As we store the bulk of the state in TanStack Query, we use Redux just for some simple global state management. We are looking into introducing Zustand instead of Redux to simplify this even further.

## Creating a new store

A store slice should be created under the domain folder inside the `src/modules/[domain]/slices`. For each domain, you are encouraged to create as many small slices as you need. Make sure to properly type them and only export the hooks from the namespace.

### When not to create a store

Don't create a store for storing server data. For this, TanStack Query should be used.
