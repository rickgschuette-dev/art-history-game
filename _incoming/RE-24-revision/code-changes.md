# RE-24 revision — code changes used by the mock-up (NOT applied to the repo)

## app.js (two additions)

1. Caption for detail 3. In the line that builds `thirdFigure`, after `thirdFigure.appendChild(thirdImage);` add:

    if((c.backward||{}).detail3Caption){var thirdCaption=document.createElement('figcaption');thirdCaption.textContent=c.backward.detail3Caption;thirdFigure.appendChild(thirdCaption)}

2. Optional stacked layout (card field `detailStack:true`). Immediately before the line
   `if(sourceFooter&&(c.sourceNums||[]).length){` add:

    if(c.detailStack&&thirdFigure&&secondFigure&&secondFigure.parentElement){var stackRow=secondFigure.parentElement,thirdRow=thirdFigure.parentElement;stackRow.appendChild(thirdFigure);stackRow.classList.add('be-detail-stack');if(thirdRow&&thirdRow!==stackRow&&!thirdRow.children.length)thirdRow.remove()}

## styles.css (one line, after `.be-detail-pair .be-column-detail{...}`)

    .be-detail-stack>.be-column-detail:first-child{grid-row:span 2}

Effect: detail 1 fills the left column; details 2 and 3 stack in the right column. Only cards with detailStack:true change (RE-24); EM-11, the only other card with a detail 3, is untouched.
