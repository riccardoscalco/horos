## Why the name horos?

*Horos* (ὅρος) is one of the ancient Greek words for "boundary". It meant the border between two lands, and also the stone set in the ground to mark that border. By extension, it came to mean whatever defines something: the criterion or rule that separates one thing from another and gives it a shape. In Greek and Latin thought, setting a limit is what brings order out of chaos. A boundary marks a difference, but it is also a threshold that can be crossed.

A frame does the same for an image: it draws the line between the picture and the world around it.

For a fuller discussion (in Italian), see Roberta Ioli, [*Confine, limite, soglia*](https://aulalettere.scuola.zanichelli.it/sezioni-lettere/il-passato-ci-parla/confine-limite-soglia/), Aula di lettere, Zanichelli, 2016.

![Screenshot of the horos app: a black-and-white photo inside a black frame, with frame, color and background controls on the left](public/assets/app.jpg)

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ["./tsconfig.node.json", "./tsconfig.app.json"],
      tsconfigRootDir: import.meta.dirname,
    },
  },
});
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from "eslint-plugin-react";

export default tseslint.config({
  // Set the react version
  settings: { react: { version: "18.3" } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs["jsx-runtime"].rules,
  },
});
```

## License

The source code is released under the [MIT License](LICENSE).

The wood textures in `public/assets/textures/` are **not** covered by the MIT License. They are third-party images used in this project with the permission of their owner. You may not reuse or redistribute them without obtaining permission from the owner yourself.
