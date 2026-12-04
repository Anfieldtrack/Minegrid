// Rectangular cells fill both axes; font size follows the shorter side.
export function fitBoard(width,height,rows,cols){
 width=Math.max(0,width);height=Math.max(0,height);
 const gap=Math.min(width/cols,height/rows)>=14?1:0;
 const cellWidth=Math.max(0,(width-gap*(cols-1))/cols);
 const cellHeight=Math.max(0,(height-gap*(rows-1))/rows);
 return {cell:Math.min(cellWidth,cellHeight),gap,cellWidth,cellHeight};
}
