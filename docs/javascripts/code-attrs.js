/* Mark attribute names in highlighted code (the "fit" in search.fit) so
   stylesheets/code-colors.css can color them. The highlighter labels them
   the same as any other name, so CSS alone can't tell them apart. */
(function () {
  const markAttrs = () => {
    document.querySelectorAll('.md-typeset .highlight .o').forEach((op) => {
      const name = op.nextSibling; // must directly follow the dot
      if (op.textContent !== '.' || !name || !name.classList?.contains('n')) return;
      op.classList.replace('o', 'p'); // color the dot as punctuation
      name.classList.add('sam-attr');
    });
  };

  if (window.document$) {
    window.document$.subscribe(markAttrs);
  } else {
    document.addEventListener('DOMContentLoaded', markAttrs);
  }
})();
