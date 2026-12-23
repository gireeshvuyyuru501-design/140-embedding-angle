// Embedding Angle — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==2 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  let m=Math.hypot(a,b);
  if(!m)throw Error('Zero vector');
  let k=(a+b)/(Math.SQRT2*m);
  return [m,k,100*(1-k)]
}
if(typeof module!=='undefined')module.exports=score
