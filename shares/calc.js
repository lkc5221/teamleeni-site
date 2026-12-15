'use strict';
// Price and FX have four decimal places each. Round only at the order level.
const ShareMath=(()=>{
 const scale=10000n,den=scale*scale;
 function read(raw,digits=0,max=999999999999n){
   const str=String(raw).normalize('NFKC').trim();
   if(!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?$/.test(str))return null;
   const [whole,part='']=str.replaceAll(',','').split('.');
   if(part.length>digits||(!digits&&str.includes('.')))return null;
   const value=BigInt(whole+part.padEnd(digits,'0'));
   return value<=max*10n**BigInt(digits)?value:null;
 }
 const parse=(key,s)=>key==='rate'?read(s,4,9999n):key==='price'?read(s,4,9999999n):key==='qty'?read(s,0,999999999n):read(s);
 function compute({cash,qty,price,rate,reserve,fee,reverse}){
   const unit=price*rate;
   const total=n=>n===0n?0n:(unit*n+den-1n)/den+fee;
   const n=reverse?qty:cash>fee+reserve?(cash-fee-reserve)*den/unit:0n;
   const cost=total(n),budget=reverse?cost+reserve:cash;
   return {n,cost,budget,left:budget-cost,next:total(n+1n)+reserve-budget,
    dollarCents:(budget>fee+reserve?budget-fee-reserve:0n)*scale*100n/rate,
    limit:n?(budget-fee-reserve)*den/(price*n):0n,
    first:budget>fee+reserve?(budget-fee-reserve)*den/price:0n};
 }
 return {parse,compute};
})();
if(typeof module!=='undefined')module.exports=ShareMath;
