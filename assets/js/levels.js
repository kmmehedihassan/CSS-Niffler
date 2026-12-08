/* CSS Niffler — level data.
 * target: "container" (player styles #pond) or an item index (player styles that niffler).
 * container: CSS always applied to #pond.  solution: one accepted answer (used to place the coins).
 */
window.CN_LEVELS = {
  flex: {
    name: "Flexbox",
    levels: [
      {
        title: "To the far end",
        items: 1, target: "container", container: "display: flex;", solution: "justify-content: flex-end;",
        text: "<p>The niffler smells gold on the other side of the pond! Use <code>justify-content</code> to move items along the main axis (left to right by default).</p>",
        ref: ["<code>flex-start</code> — items sit at the start", "<code>flex-end</code> — items sit at the end", "<code>center</code> — items sit in the middle"]
      },
      {
        title: "Right in the middle",
        items: 1, target: "container", container: "display: flex;", solution: "justify-content: center;",
        text: "<p>This coin landed in the middle of the row. Centre the niffler horizontally.</p>"
      },
      {
        title: "Spread out",
        items: 3, target: "container", container: "display: flex;", solution: "justify-content: space-between;",
        text: "<p>Three nifflers, three coins. Put the first niffler at the start, the last at the end and share the space between them.</p>",
        ref: ["<code>space-between</code> — equal space between items", "<code>space-around</code> — equal space around each item", "<code>space-evenly</code> — equal space everywhere"]
      },
      {
        title: "Room to breathe",
        items: 3, target: "container", container: "display: flex;", solution: "justify-content: space-around;",
        text: "<p>Now every niffler wants the same amount of space on <em>both</em> of its sides.</p>"
      },
      {
        title: "Down to the floor",
        items: 3, target: "container", container: "display: flex;", solution: "align-items: flex-end;",
        text: "<p>The coins rolled to the bottom. <code>align-items</code> moves items along the cross axis (top to bottom by default).</p>",
        ref: ["<code>flex-start</code> — top", "<code>center</code> — middle", "<code>flex-end</code> — bottom", "<code>stretch</code> — fill the height"]
      },
      {
        title: "Dead centre",
        items: 1, target: "container", container: "display: flex;", solution: "justify-content: center;\nalign-items: center;",
        text: "<p>Use <strong>two</strong> properties together to put the niffler exactly in the centre of the pond.</p>"
      },
      {
        title: "Backwards",
        items: 3, target: "container", container: "display: flex;", solution: "flex-direction: row-reverse;",
        text: "<p>Look at the numbers: the coins are in reverse order and start from the right. <code>flex-direction</code> sets the direction of the main axis.</p>",
        ref: ["<code>row</code> — left to right", "<code>row-reverse</code> — right to left", "<code>column</code> — top to bottom", "<code>column-reverse</code> — bottom to top"]
      },
      {
        title: "Stack them up",
        items: 3, target: "container", container: "display: flex;", solution: "flex-direction: column;",
        text: "<p>The coins are stacked in a column. Change the direction of the main axis.</p>"
      },
      {
        title: "Column on the right",
        items: 3, target: "container", container: "display: flex;", solution: "flex-direction: column;\njustify-content: center;\nalign-items: flex-end;",
        text: "<p>When the direction is <code>column</code>, the axes swap: <code>justify-content</code> works vertically and <code>align-items</code> works horizontally. You'll need three properties here.</p>"
      },
      {
        title: "Jump the queue",
        items: 3, target: 0, container: "display: flex;\njustify-content: center;", solution: "order: 1;",
        text: "<p>This time you are styling <strong>niffler #1</strong>, not the pond. Use <code>order</code> to move it to the end of the line. Items have <code>order: 0</code> by default — bigger numbers go later.</p>"
      },
      {
        title: "Odd one out",
        items: 3, target: 1, container: "display: flex;\njustify-content: space-evenly;\nalign-items: flex-start;", solution: "align-self: flex-end;",
        text: "<p>Niffler #2 wants the coin at the bottom while the others stay on top. <code>align-self</code> overrides <code>align-items</code> for a single item.</p>"
      },
      {
        title: "Wrap it",
        items: 12, target: "container", container: "display: flex;", solution: "flex-wrap: wrap;",
        text: "<p>Too many nifflers for one row! Let them flow onto new lines with <code>flex-wrap</code>.</p>",
        ref: ["<code>nowrap</code> — squeeze into one line", "<code>wrap</code> — continue on new lines", "<code>wrap-reverse</code> — wrap upwards"]
      },
      {
        title: "Rows apart",
        items: 12, target: "container", container: "display: flex;\nflex-wrap: wrap;", solution: "align-content: space-between;",
        text: "<p>With several lines, <code>align-content</code> decides how the <em>lines</em> share the extra space. Push the rows to the top and bottom edges.</p>"
      },
      {
        title: "Grand finale",
        items: 12, target: "container", container: "display: flex;", solution: "flex-direction: column-reverse;\nflex-wrap: wrap;\nalign-content: center;",
        text: "<p>Combine everything you've learned: the nifflers fill columns from the <strong>bottom up</strong>, wrap into new columns, and the columns sit in the middle.</p>"
      }
    ]
  },
  grid: {
    name: "Grid",
    levels: [
      {
        title: "Pick a column",
        items: 1, target: 0, gridlines: true,
        container: "display: grid;\ngrid-template-columns: repeat(5, 1fr);\ngrid-template-rows: repeat(5, 1fr);",
        solution: "grid-column-start: 3;",
        text: "<p>The pond is a 5 × 5 grid. Lines are numbered from <code>1</code> on the left. Place the niffler in the third column with <code>grid-column-start</code>.</p>"
      },
      {
        title: "Pick a row",
        items: 1, target: 0, gridlines: true,
        container: "display: grid;\ngrid-template-columns: repeat(5, 1fr);\ngrid-template-rows: repeat(5, 1fr);",
        solution: "grid-row-start: 4;",
        text: "<p>Rows work the same way, counted from the top. Use <code>grid-row-start</code>.</p>"
      },
      {
        title: "Coordinates",
        items: 1, target: 0, gridlines: true,
        container: "display: grid;\ngrid-template-columns: repeat(5, 1fr);\ngrid-template-rows: repeat(5, 1fr);",
        solution: "grid-column-start: 5;\ngrid-row-start: 2;",
        text: "<p>Combine a column and a row to reach this coin.</p>"
      },
      {
        title: "Stretch across",
        items: 1, target: 0, gridlines: true,
        container: "display: grid;\ngrid-template-columns: repeat(5, 1fr);\ngrid-template-rows: repeat(5, 1fr);",
        solution: "grid-column: 2 / 5;",
        text: "<p>The treasure covers several cells. <code>grid-column: start / end</code> spans from one line to another. The end line is <em>not</em> included.</p>"
      },
      {
        title: "Use a span",
        items: 1, target: 0, gridlines: true,
        container: "display: grid;\ngrid-template-columns: repeat(5, 1fr);\ngrid-template-rows: repeat(5, 1fr);",
        solution: "grid-column: 1 / span 3;\ngrid-row: 3 / span 2;",
        text: "<p>Instead of an end line you can say how many tracks to cover: <code>grid-row: 2 / span 3</code>. Cover this area with <code>span</code>.</p>"
      },
      {
        title: "Count from the end",
        items: 1, target: 0, gridlines: true,
        container: "display: grid;\ngrid-template-columns: repeat(5, 1fr);\ngrid-template-rows: repeat(5, 1fr);",
        solution: "grid-column: 4;\ngrid-row: 1 / -1;",
        text: "<p>Negative numbers count lines from the end: <code>-1</code> is the very last line. Make the niffler fill the whole height of column 4.</p>"
      },
      {
        title: "All in one",
        items: 1, target: 0, gridlines: true,
        container: "display: grid;\ngrid-template-columns: repeat(5, 1fr);\ngrid-template-rows: repeat(5, 1fr);",
        solution: "grid-area: 2 / 2 / 5 / 6;",
        text: "<p><code>grid-area</code> is a shortcut: <code>row-start / column-start / row-end / column-end</code>. Grab this big pile of gold in one line.</p>"
      },
      {
        title: "Make columns",
        items: 4, target: "container",
        container: "display: grid;",
        solution: "grid-template-columns: 1fr 1fr;",
        text: "<p>Now you design the grid itself! <code>grid-template-columns</code> lists the size of each column. <code>1fr</code> is one share of the free space.</p>"
      },
      {
        title: "Unequal shares",
        items: 2, target: "container",
        container: "display: grid;",
        solution: "grid-template-columns: 1fr 3fr;",
        text: "<p>The first coin area takes one quarter of the width and the second takes three quarters.</p>"
      },
      {
        title: "Mind the gap",
        items: 6, target: "container",
        container: "display: grid;",
        solution: "grid-template-columns: repeat(3, 1fr);\ngap: 24px;",
        text: "<p>Three equal columns with <code>repeat()</code>, and <code>24px</code> of space between every cell using <code>gap</code>.</p>"
      }
    ]
  },
  position: {
    name: "Positioning",
    allow: "position|top|right|bottom|left|inset|inset-[a-z-]+|z-index",
    allowHint: "only position, top, right, bottom, left and inset work here",
    levels: [
      {
        title: "A little nudge",
        items: 1, target: 0, container: "display: block;", solution: "position: relative;\ntop: 100px;",
        text: "<p><code>position: relative</code> lets you nudge an element away from where it would normally sit, using <code>top</code>, <code>right</code>, <code>bottom</code> and <code>left</code>. Move the niffler <code>100px</code> down.</p>",
        ref: ["<code>top: 20px</code> — push down from the top", "<code>left: 20px</code> — push right from the left", "Negative values move the other way"]
      },
      {
        title: "Halfway across",
        items: 1, target: 0, container: "display: block;", solution: "position: relative;\nleft: 50%;",
        text: "<p>Offsets can be percentages of the container. Slide the niffler halfway across the pond.</p>"
      },
      {
        title: "Corner pocket",
        items: 1, target: 0, container: "display: block;", solution: "position: absolute;\nright: 0;\nbottom: 0;",
        text: "<p><code>position: absolute</code> takes the element out of the normal flow and places it relative to the pond. Send the niffler to the bottom-right corner.</p>"
      },
      {
        title: "Leave the line",
        items: 3, target: 1, container: "display: flex;\ngap: 12px;", solution: "position: absolute;\ntop: 0;\nright: 0;",
        text: "<p>When niffler #2 becomes <code>absolute</code> it leaves the row, and the others close the gap. Put it in the top-right corner.</p>"
      },
      {
        title: "Bottom centre",
        items: 1, target: 0, container: "display: block;", solution: "position: absolute;\nbottom: 0;\nleft: 50%;",
        text: "<p>Mix edges and percentages: stick the niffler to the bottom with its left edge at the middle of the pond.</p>"
      },
      {
        title: "A quarter in",
        items: 1, target: 0, container: "display: block;", solution: "position: absolute;\ninset: 25% auto auto 25%;",
        text: "<p><code>inset</code> is a shorthand for <code>top right bottom left</code>, the same order as margins. Place the niffler a quarter of the way down and a quarter of the way across. Use <code>auto</code> for the sides you don't need.</p>"
      },
      {
        title: "Pop out of the row",
        items: 3, target: 2, container: "display: flex;\njustify-content: center;\nalign-items: center;\ngap: 12px;", solution: "position: relative;\ntop: 30%;",
        text: "<p>Relative positioning keeps the element's space in the row and only moves how it is drawn. Drop niffler #3 down by <code>30%</code> of the pond's height.</p>"
      }
    ]
  },
  transform: {
    name: "Transforms",
    areaCoins: true,
    allow: "transform|transform-origin|translate|rotate|scale",
    allowHint: "only transform, transform-origin, translate, rotate and scale work here",
    levels: [
      {
        title: "Slide right",
        items: 1, target: 0, container: "display: flex;\njustify-content: center;\nalign-items: center;", solution: "transform: translateX(100px);",
        text: "<p><code>transform</code> moves an element visually without changing the layout. <code>translateX()</code> slides it sideways. Move the niffler <code>100px</code> to the right.</p>",
        ref: ["<code>translateX(40px)</code> — horizontal", "<code>translateY(40px)</code> — vertical", "<code>translate(x, y)</code> — both at once"]
      },
      {
        title: "Jump up",
        items: 1, target: 0, container: "display: flex;\njustify-content: center;\nalign-items: center;", solution: "transform: translateY(-80px);",
        text: "<p>Negative values go up (or left). Lift the niffler <code>80px</code>.</p>"
      },
      {
        title: "Diagonal dash",
        items: 1, target: 0, container: "display: flex;\njustify-content: center;\nalign-items: center;", solution: "transform: translate(-120px, 60px);",
        text: "<p>Use <code>translate(x, y)</code> to move in both directions with one function: <code>120px</code> left and <code>60px</code> down.</p>"
      },
      {
        title: "Grow bigger",
        items: 1, target: 0, container: "display: flex;\njustify-content: center;\nalign-items: center;", solution: "transform: scale(1.5);",
        text: "<p><code>scale()</code> resizes an element. <code>1</code> is normal size and <code>2</code> is double. Make the niffler fill the bigger pile of gold.</p>"
      },
      {
        title: "Tilt",
        items: 1, target: 0, container: "display: flex;\njustify-content: center;\nalign-items: center;", solution: "transform: rotate(45deg);",
        text: "<p><code>rotate()</code> turns an element. Angles are written in <code>deg</code> (or <code>turn</code>). Line the niffler up with the tilted coin area.</p>"
      },
      {
        title: "Combo move",
        items: 1, target: 0, container: "display: flex;\njustify-content: center;\nalign-items: center;", solution: "transform: rotate(-30deg) scale(1.3);",
        text: "<p>You can chain functions, separated by spaces: rotate <code>-30deg</code> and scale to <code>1.3</code>.</p>"
      },
      {
        title: "Pivot point",
        items: 1, target: 0, container: "display: flex;\njustify-content: center;\nalign-items: center;", solution: "transform: rotate(45deg);\ntransform-origin: top left;",
        text: "<p>Transforms happen around the element's centre by default. <code>transform-origin</code> moves that pivot. Rotate <code>45deg</code> around the <em>top-left</em> corner.</p>"
      },
      {
        title: "Lean on it",
        items: 1, target: 0, container: "display: flex;\njustify-content: center;\nalign-items: center;", solution: "transform: skewX(-20deg) translateX(80px);",
        text: "<p><code>skewX()</code> slants an element sideways. Skew the niffler by <code>-20deg</code> and slide it <code>80px</code> right, in that order.</p>"
      }
    ]
  }
};
