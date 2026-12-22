// Monte la page React. Fichier à part : la CSP interdit les scripts écrits dans le HTML.
ReactDOM.createRoot(document.getElementById('root'))
  .render(React.createElement(DirectionEditorial));
