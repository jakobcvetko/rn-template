# Data flow

This doc describes how the data flows from the backend to the frontend and into UI components, and how errors are handled on the way.

## High-level overview

Inside the `src/modules` folder there are folders grouped by domains (for example `auth`, `user`, ...). Each of these domains has the following folders:

- Hooks: Here is where the BE call is made, the files in this folder include a Tanstack Query queries and mutations as well as the BE calls with axiosInstance.
- Types: These are the BE related types we use in the Axios and Tanstack Query calls.

## Caching

Tanstack Query uses a concept of Query Caching with Keys. We define keys in the `src/utils/queryKeys.ts`

## Template instructions

Delete this section after you've read through the doc.
