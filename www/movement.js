export const obstacles = [{left:6,right:31,top:3,bottom:24},{left:67,right:92,top:3,bottom:24}];
export function movePosition(position, dx, dy) {
  const blocked = (x,y) => obstacles.some(o => x > o.left-2 && x < o.right+2 && y > o.top && y < o.bottom+4);
  let x=Math.max(5,Math.min(95,position.x+dx));
  if (blocked(x,position.y)) x=position.x;
  let y=Math.max(12,Math.min(90,position.y+dy));
  if (blocked(x,y)) y=position.y;
  return {x,y};
}
