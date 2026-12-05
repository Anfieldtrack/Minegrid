// Standard boards use the largest square cells that fit the viewport.
export function fitBoard(width,height,rows,cols){
 width=Math.max(0,width);height=Math.max(0,height);
 const gap=Math.min(width/cols,height/rows)>=14?1:0;
 let cellWidth=Math.max(0,(width-gap*(cols-1))/cols);
 let cellHeight=Math.max(0,(height-gap*(rows-1))/rows);
 if((rows===9&&cols===9)||(rows===16&&(cols===16||cols===30))){
  cellWidth=cellHeight=Math.min(cellWidth,cellHeight);
  width=cellWidth*cols+gap*(cols-1);
  height=cellHeight*rows+gap*(rows-1);
 }
 return {cell:Math.min(cellWidth,cellHeight),gap,cellWidth,cellHeight,width,height};
}
