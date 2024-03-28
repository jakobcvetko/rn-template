# Folder structure

This project follows the folder structure in which most of the code that is related is grouped together (colocation).

## The structure

The structure below is shortened for brevity and shows the most important folders.

```
├── components/
├── constants/
├── hooks/
├── modules/
│   ├── [moduleName]/
│   │   ├── components/
│   │   ├── api/
│   │   ├── hooks/
│   │   ├── screens/
│   │   ├── slices/
│   │   ├── types/
│   │   └── utils/
├── navigation/
│   ├── stacks/
│   ├── types/
├── types/
├── utils/
```

- `components` - re-usable common components
- `constants` - global constants (url links, etc)
- `hooks` - general helper hooks
- `modules` - specific functionalities grouped in one place
- `navigation` - navigation setup
- `types` - custom Typescript types
- `utils` - general helper functions, theme, api, Redux

Refer to documentation for each folder / module for more information.

## Template instructions

Remove this section after reading through the file. Make sure to document any changes in the folder structure.
