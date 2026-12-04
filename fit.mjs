// Both dimensions constrain the cells; large custom boards may use tiny cells.
export function fitBoard(width,height,rows,cols){
  width=Math.max(0,width);height=Math.max(0,height);
  const gap=Math.min(width/cols,height/rows)>=14?1:0;
  const cell=Math.max(0,Math.floor(Math.min(56,(width-gap*(cols-1))/cols,(height-gap*(rows-1))/rows)*100)/100);
  return {cell,gap};
}
