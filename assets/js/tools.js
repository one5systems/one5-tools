window.ONE5_TOOLS = [
{id:"invoice",name:"Invoice Generator",category:"documents",tag:"DOCUMENTS",icon:"▤",desc:"Create a clear, professional invoice you can print or save as a PDF.",kind:"document"},
{id:"quote",name:"Quotation Generator",category:"documents",tag:"DOCUMENTS",icon:"▧",desc:"Prepare a client-ready quotation with itemised costs and terms.",kind:"document"},
{id:"profit",name:"Profit Calculator",category:"finance",tag:"FINANCE",icon:"↗",desc:"Understand profit per sale, gross margin and your true costs.",kind:"calc"},
{id:"break-even",name:"Break-even Calculator",category:"finance",tag:"FINANCE",icon:"◎",desc:"Find the sales volume and revenue needed to cover your costs.",kind:"calc"},
{id:"cash-flow",name:"Cash Flow Calculator",category:"finance",tag:"FINANCE",icon:"⇄",desc:"Compare expected money in and money out to see your net cash flow.",kind:"calc"},
{id:"loan",name:"Loan Calculator",category:"finance",tag:"FINANCE",icon:"▣",desc:"Estimate monthly repayments and the total cost of a loan.",kind:"calc"},
{id:"markup",name:"Markup Calculator",category:"pricing",tag:"PRICING",icon:"％",desc:"Calculate a selling price from cost and your target markup.",kind:"calc"},
{id:"discount",name:"Discount Calculator",category:"pricing",tag:"PRICING",icon:"⌁",desc:"Work out a reduced price and the amount a customer saves.",kind:"calc"},
{id:"commission",name:"Commission Calculator",category:"pricing",tag:"PRICING",icon:"◈",desc:"Calculate commission earnings from a sale or revenue target.",kind:"calc"},
{id:"vat",name:"VAT Calculator",category:"tax",tag:"TAX",icon:"＋",desc:"Add VAT to a net price or extract VAT from a VAT-inclusive total.",kind:"calc"},
{id:"sales-tax",name:"Sales Tax Calculator",category:"tax",tag:"TAX",icon:"％",desc:"Calculate sales tax and the final amount payable.",kind:"calc"},
{id:"shipping",name:"Shipping Calculator",category:"tax",tag:"OPERATIONS",icon:"⇢",desc:"Build an estimated shipping cost from transport and handling charges.",kind:"calc"},
{id:"hourly-rate",name:"Hourly Rate Calculator",category:"freelance",tag:"FREELANCERS",icon:"◷",desc:"Estimate a sustainable hourly rate from income goals and working time.",kind:"calc"},
{id:"salary",name:"Salary Calculator",category:"freelance",tag:"FREELANCERS",icon:"▥",desc:"Convert between hourly, weekly, monthly and annual gross pay.",kind:"calc"},
{id:"percentage",name:"Percentage Calculator",category:"pricing",tag:"QUICK MATH",icon:"％",desc:"Calculate percentages, percentage changes and proportions.",kind:"calc"}
];
window.ONE5_FIELDS = {
profit:[["currency","Currency","currency","USD"],["price","Selling price","number",100],["cost","Product / service cost","number",40],["fees","Marketplace / payment fees","number",8],["shipping","Shipping and fulfilment","number",5],["packaging","Packaging and other costs","number",2],["ads","Advertising cost per sale","number",5],["returns","Returns allowance per sale","number",0]],
"break-even":[["currency","Currency","currency","USD"],["fixed","Total fixed costs","number",1000],["price","Selling price per unit","number",50],["variable","Variable cost per unit","number",20]],
"cash-flow":[["currency","Currency","currency","USD"],["opening","Opening cash balance","number",2500],["income","Expected cash received","number",6000],["outgoing","Expected cash paid","number",4200]],
loan:[["currency","Currency","currency","USD"],["principal","Loan amount","number",10000],["rate","Annual interest rate (%)","number",8],["months","Loan term (months)","number",36]],
markup:[["currency","Currency","currency","USD"],["cost","Unit cost","number",40],["markup","Markup (%)","number",50]],
discount:[["currency","Currency","currency","USD"],["price","Original price","number",120],["discount","Discount (%)","number",15]],
commission:[["currency","Currency","currency","USD"],["sale","Sale / revenue amount","number",2500],["rate","Commission rate (%)","number",10]],
vat:[["currency","Currency","currency","USD"],["amount","Amount","number",100],["rate","VAT rate (%)","number",20],["mode","Calculation","select","exclusive"]],
"sales-tax":[["currency","Currency","currency","USD"],["amount","Sale amount before tax","number",100],["rate","Sales tax rate (%)","number",8.25]],
shipping:[["currency","Currency","currency","USD"],["distance","Distance (km or miles)","number",100],["rate","Transport cost per unit","number",0.5],["handling","Handling / packaging","number",5],["surcharge","Additional surcharge","number",0]],
"hourly-rate":[["currency","Currency","currency","USD"],["income","Desired annual income","number",60000],["hours","Billable hours per week","number",25],["weeks","Working weeks per year","number",46],["overhead","Annual business overhead","number",8000]],
salary:[["currency","Currency","currency","USD"],["amount","Gross pay amount","number",25],["period","Pay period","select","hour"]],
percentage:[["base","Base number","number",250],["value","Percentage (%)","number",15],["mode","Calculation","select","of"]]
};
window.ONE5_CALCULATE = function(id,v){
const n=k=>Number(v[k]||0), c=v.currency||"USD", money=x=>new Intl.NumberFormat(undefined,{style:"currency",currency:c,maximumFractionDigits:2}).format(x), pct=x=>x.toFixed(2)+"%";
switch(id){
case"profit":{const total=n("cost")+n("fees")+n("shipping")+n("packaging")+n("ads")+n("returns"),profit=n("price")-total;return{label:"Profit per sale",value:money(profit),detail:"Revenue less all entered per-sale costs.",stats:[["Total cost",money(total)],["Profit margin",pct(n("price")?profit/n("price")*100:0)],["Break-even selling price",money(total)]]};}
case"break-even":{const contribution=n("price")-n("variable"),units=contribution>0?Math.ceil(n("fixed")/contribution):null;return{label:"Units to break even",value:units===null?"Not achievable":units.toLocaleString(),detail:contribution>0?"Estimated units required to cover fixed costs, assuming the entered unit economics remain constant.":"Selling price must exceed variable cost to contribute towards fixed costs.",stats:[["Contribution per unit",money(contribution)],["Break-even revenue",units===null?"—":money(units*n("price"))]]};}
case"cash-flow":{const net=n("income")-n("outgoing"),closing=n("opening")+net;return{label:"Closing cash balance",value:money(closing),detail:"Opening balance plus expected receipts less expected payments.",stats:[["Net cash flow",money(net)],["Cash received",money(n("income"))],["Cash paid",money(n("outgoing"))]]};}
case"loan":{const p=n("principal"),r=n("rate")/1200,m=n("months");if(m<=0)return{label:"Check loan term",value:"Enter a term above zero",detail:"The loan term must be at least one month."};const pay=r===0?p/m:p*r/(1-Math.pow(1+r,-m)),total=pay*m;return{label:"Estimated monthly repayment",value:money(pay),detail:"Estimate only. Actual lender fees, compounding rules and payment dates may change the result.",stats:[["Total repayments",money(total)],["Total interest",money(total-p)]]};}
case"markup":{const price=n("cost")*(1+n("markup")/100),margin=price?((price-n("cost"))/price)*100:0;return{label:"Suggested selling price",value:money(price),detail:"Cost multiplied by one plus your markup percentage.",stats:[["Gross profit per unit",money(price-n("cost"))],["Gross margin",pct(margin)]]};}
case"discount":{const saved=n("price")*n("discount")/100,final=n("price")-saved;return{label:"Discounted price",value:money(final),detail:"Original price less the discount amount.",stats:[["Customer saves",money(saved)],["Discount rate",pct(n("discount"))]]};}
case"commission":{const amount=n("sale")*n("rate")/100;return{label:"Commission earned",value:money(amount),detail:"Sale amount multiplied by the commission rate.",stats:[["Sale amount",money(n("sale"))],["Commission rate",pct(n("rate"))]]};}
case"vat":{const a=n("amount"),r=n("rate")/100,inc=v.mode==="inclusive",vat=inc?a-a/(1+r):a*r,net=inc?a-vat:a;return{label:inc?"VAT included":"Total including VAT",value:money(inc?a:a+vat),detail:inc?"VAT extracted from the VAT-inclusive amount.":"VAT added to the net amount.",stats:[["Net amount",money(net)],["VAT amount",money(vat)]]};}
case"sales-tax":{const tax=n("amount")*n("rate")/100;return{label:"Total including sales tax",value:money(n("amount")+tax),detail:"Sales tax is calculated on the entered pre-tax sale amount.",stats:[["Sales tax",money(tax)],["Pre-tax amount",money(n("amount"))]]};}
case"shipping":{const transport=n("distance")*n("rate"),total=transport+n("handling")+n("surcharge");return{label:"Estimated shipping cost",value:money(total),detail:"A simple estimate based on the distance rate and additional charges entered.",stats:[["Transport",money(transport)],["Handling and surcharge",money(n("handling")+n("surcharge"))]]};}
case"hourly-rate":{const hours=n("hours")*n("weeks"),rate=hours>0?(n("income")+n("overhead"))/hours:0;return{label:"Suggested hourly rate",value:money(rate),detail:"Annual income goal plus overhead, divided by annual billable hours. Excludes taxes and profit buffer.",stats:[["Annual billable hours",hours.toLocaleString()],["Income plus overhead",money(n("income")+n("overhead"))]]};}
case"salary":{const a=n("amount"),factor={hour:2080,week:52,month:12,year:1}[v.period]||1,annual=a*factor;return{label:"Annual gross equivalent",value:money(annual),detail:"Uses 52 weeks and 2,080 standard working hours per year. This is a gross-pay conversion, not a take-home pay estimate.",stats:[["Monthly equivalent",money(annual/12)],["Weekly equivalent",money(annual/52)],["Hourly equivalent",money(annual/2080)]]};}
case"percentage":{const a=n("base"),b=n("value");if(v.mode==="change"){const change=a?((b-a)/Math.abs(a))*100:0;return{label:"Percentage change",value:pct(change),detail:"Change from the base number to the second number.",stats:[["Difference",(b-a).toLocaleString(undefined,{maximumFractionDigits:2})],["New value",b.toLocaleString()]]};}if(v.mode==="what")return{label:"What percentage is this?",value:pct(a?b/a*100:0),detail:"Second number expressed as a percentage of the base number.",stats:[["Part",b.toLocaleString()],["Whole",a.toLocaleString()]]};return{label:"Percentage of base",value:(a*b/100).toLocaleString(undefined,{maximumFractionDigits:2}),detail:"The entered percentage applied to the base number.",stats:[["Base number",a.toLocaleString()],["Percentage",pct(b)]]};}
default:return{label:"Result",value:"—",detail:"Choose a tool to begin."};
}
};

// Optional advanced settings. These are progressively disclosed in the interface.
window.ONE5_ADVANCED_FIELDS = {
  profit:[["units","Units sold","number",10],["overhead","Total fixed overhead allocated to this calculation","number",0],["targetMargin","Target profit margin (%)","number",25]],
  "break-even":[["targetProfit","Target profit beyond break-even","number",0],["safetyMargin","Desired safety margin (%)","number",10]],
  "cash-flow":[["recurringIncome","Additional recurring receipts","number",0],["recurringCosts","Additional recurring payments","number",0],["reserve","Minimum cash reserve target","number",0]],
  loan:[["extraPayment","Extra monthly repayment","number",0],["upfrontFee","Upfront loan fees","number",0]],
  markup:[["overhead","Additional overhead per unit","number",0],["roundTo","Round selling price up to (e.g. 0.05 or 1)","number",0]],
  discount:[["extraDiscount","Additional fixed discount","number",0],["taxRate","Tax after discount (%)","number",0]],
  commission:[["threshold","Sales threshold for higher rate","number",5000],["higherRate","Commission rate above threshold (%)","number",12],["bonus","Additional performance bonus","number",0]],
  vat:[["rounding","Decimal places (0–4)","number",2],["secondRate","Additional VAT rate to compare (%)","number",0]],
  "sales-tax":[["localRate","Additional local tax rate (%)","number",0],["shipping","Shipping subject to tax","number",0]],
  shipping:[["weight","Shipment weight (kg)","number",0],["costPerKg","Cost per kg","number",0],["fuelPct","Fuel surcharge (%)","number",0],["insurancePct","Insurance (%)","number",0],["remoteFee","Remote-area fee","number",0]],
  "hourly-rate":[["buffer","Profit / contingency buffer (%)","number",10],["unpaidWeeks","Additional unpaid weeks per year","number",0]],
  salary:[["bonus","Annual bonus / additional pay","number",0],["deductions","Estimated deductions (%)","number",0],["hoursPerWeek","Working hours per week","number",40],["weeksPerYear","Working weeks per year","number",52]],
  percentage:[["precision","Decimal places (0–6)","number",2],["rounding","Rounding adjustment","select","normal"]]
};

window.ONE5_CALCULATE_ADVANCED = function(id,v){
  const base = window.ONE5_CALCULATE(id,v);
  const n = k => Number(v[k] || 0);
  const c = v.currency || "USD";
  const money = x => new Intl.NumberFormat(undefined,{style:"currency",currency:c,maximumFractionDigits:2}).format(x);
  const pct = x => x.toFixed(2)+"%";
  const stats = (items) => items;
  switch(id){
    case "profit": {
      const units=Math.max(0,n("units")), overhead=Math.max(0,n("overhead"));
      const directCost=Math.max(0,n("cost"))+Math.max(0,n("fees"))+Math.max(0,n("shipping"))+Math.max(0,n("packaging"))+Math.max(0,n("ads"))+Math.max(0,n("returns"));
      const perSale=n("price")-directCost;
      const total=perSale*units-overhead;
      const revenue=n("price")*units;
      const targetMargin=Math.max(0,Math.min(100,n("targetMargin")));
      const targetPrice=targetMargin<100?directCost/(1-targetMargin/100):null;
      return {...base,label:"Estimated profit after allocated overhead",value:money(total),detail:"Per-sale profit calculated from the entered numeric costs, multiplied by units sold, less allocated fixed overhead. Target margin is a planning reference, not a forecast.",stats:stats([["Profit per sale before overhead",money(perSale)],["Total revenue",money(revenue)],["Profit margin after overhead",pct(revenue?total/revenue*100:0)],["Selling price for target margin",targetPrice===null?"Not finite at 100%":money(targetPrice)],["Target margin",pct(targetMargin)]])};
    }
    case "break-even": {
      const contribution=n("price")-n("variable"), target=Math.max(0,n("fixed"))+Math.max(0,n("targetProfit"));
      const units=contribution>0?Math.ceil(target/contribution):null;
      const safe=units===null?null:Math.ceil(units*(1+Math.max(0,n("safetyMargin"))/100));
      return {...base,label:"Units for target profit",value:units===null?"Not achievable":units.toLocaleString(),detail:"Includes the requested target profit. Safety-margin units add a planning buffer.",stats:[["Break-even units",contribution>0?Math.ceil(n("fixed")/contribution).toLocaleString():"—"],["Units with safety margin",safe===null?"—":safe.toLocaleString()],["Target profit",money(n("targetProfit"))],["Revenue at target",units===null?"—":money(units*n("price"))]]};
    }
    case "cash-flow": {
      const opening=n("opening"), income=n("income")+n("recurringIncome"), out=n("outgoing")+n("recurringCosts"), closing=opening+income-out;
      return {...base,label:"Forecast closing cash balance",value:money(closing),detail:"Includes additional recurring receipts and payments entered in advanced options. This is a single-period estimate.",stats:[["Net cash flow",money(income-out)],["Cash reserve target",money(n("reserve"))],["Above / below reserve",money(closing-n("reserve"))],["Cash received",money(income)],["Cash paid",money(out)]]};
    }
    case "loan": {
      const p=Math.max(0,n("principal")), r=n("rate")/1200, m=Math.floor(n("months")), extra=Math.max(0,n("extraPayment")), fee=Math.max(0,n("upfrontFee"));
      if(m<1)return base;
      const scheduled=r===0?p/m:p*r/(1-Math.pow(1+r,-m));
      let balance=p, interest=0, paid=0, months=0;
      while(balance>0.005 && months<1200){const charge=balance*r;interest+=charge;const payment=Math.min(balance+charge,scheduled+extra);balance=Math.max(0,balance+charge-payment);paid+=payment;months++;if(payment<=charge)break;}
      return {...base,label:"Estimated monthly repayment",value:money(scheduled+extra),detail:"Amortisation estimate assumes a fixed monthly rate and applies extra payments each month. Actual lender terms may differ.",stats:[["Scheduled payment",money(scheduled)],["Extra monthly payment",money(extra)],["Estimated payoff time",months+" months"],["Estimated interest",money(interest)],["Upfront fees",money(fee)],["Estimated total cost",money(paid+fee)]]};
    }
    case "markup": {
      const cost=n("cost")+Math.max(0,n("overhead")), raw=cost*(1+n("markup")/100), step=n("roundTo"), price=step>0?Math.ceil((raw-1e-10)/step)*step:raw;
      return {...base,label:"Suggested selling price",value:money(price),detail:"Includes additional per-unit overhead and optionally rounds the price upward to your chosen increment.",stats:[["Adjusted unit cost",money(cost)],["Gross profit per unit",money(price-cost)],["Gross margin",pct(price?((price-cost)/price)*100:0)],["Markup",pct(n("markup"))]]};
    }
    case "discount": {
      const original=Math.max(0,n("price")), saved=original*Math.max(0,n("discount"))/100+Math.max(0,n("extraDiscount")), net=Math.max(0,original-saved), tax=net*Math.max(0,n("taxRate"))/100;
      return {...base,label:"Final customer total",value:money(net+tax),detail:"Applies the percentage and fixed discounts before calculating the optional tax.",stats:[["Original price",money(original)],["Total discount",money(Math.min(original,saved))],["Price after discount",money(net)],["Tax",money(tax)],["Customer saves",pct(original?Math.min(original,saved)/original*100:0)]]};
    }
    case "commission": {
      const sale=Math.max(0,n("sale")), threshold=Math.max(0,n("threshold")), low=Math.min(sale,threshold)*n("rate")/100, high=Math.max(0,sale-threshold)*n("higherRate")/100, bonus=n("bonus");
      return {...base,label:"Total commission and bonus",value:money(low+high+bonus),detail:"Uses the standard rate up to the threshold and the higher rate only on the portion above it.",stats:[["Commission below threshold",money(low)],["Commission above threshold",money(high)],["Performance bonus",money(bonus)],["Total sale amount",money(sale)]]};
    }
    case "vat": {
      const amount=n("amount"), rate=Math.max(0,n("rate"))/100, second=Math.max(0,n("secondRate"))/100, inclusive=v.mode==="inclusive", decimals=Math.max(0,Math.min(4,Math.floor(n("rounding"))));
      const vat=inclusive?amount-amount/(1+rate):amount*rate, total=inclusive?amount:amount+vat, comparisonVat=inclusive?amount-amount/(1+second):amount*second;
      return {...base,value:new Intl.NumberFormat(undefined,{style:"currency",currency:c,maximumFractionDigits:decimals}).format(total),stats:[...(base.stats||[]),["VAT at comparison rate",money(comparisonVat)],["Comparison VAT rate",pct(second*100)],["Rounding precision",decimals+" decimal places"]]};
    }
    case "sales-tax": {
      const amount=n("amount"), totalRate=Math.max(0,n("rate"))+Math.max(0,n("localRate")), taxable=amount+Math.max(0,n("shipping")), tax=taxable*totalRate/100;
      return {...base,label:"Total including combined sales tax",value:money(amount+Math.max(0,n("shipping"))+tax),detail:"Combines the entered sales-tax rate and additional local rate. Shipping entered here is treated as taxable.",stats:[["Combined tax rate",pct(totalRate)],["Taxable amount",money(taxable)],["Total tax",money(tax)],["Shipping",money(n("shipping"))]]};
    }
    case "shipping": {
      const transport=Math.max(0,n("distance"))*Math.max(0,n("rate"))+Math.max(0,n("weight"))*Math.max(0,n("costPerKg")), fuel=transport*Math.max(0,n("fuelPct"))/100, insurance=(transport+fuel)*Math.max(0,n("insurancePct"))/100, total=transport+fuel+insurance+Math.max(0,n("handling"))+Math.max(0,n("surcharge"))+Math.max(0,n("remoteFee"));
      return {...base,label:"Estimated shipping total",value:money(total),detail:"Adds distance and weight charges, fuel surcharge, insurance, handling, other surcharges and remote-area fee.",stats:[["Transport and weight",money(transport)],["Fuel surcharge",money(fuel)],["Insurance",money(insurance)],["Handling and other fees",money(n("handling")+n("surcharge")+n("remoteFee"))]]};
    }
    case "hourly-rate": {
      const weeks=Math.max(0,n("weeks")-Math.max(0,n("unpaidWeeks"))), hours=Math.max(0,n("hours"))*weeks, baseCost=n("income")+n("overhead"), buffered=baseCost*(1+Math.max(0,n("buffer"))/100), rate=hours>0?buffered/hours:0;
      return {...base,label:"Suggested hourly rate",value:money(rate),detail:"Accounts for additional unpaid weeks and a profit or contingency buffer, then divides by annual billable hours.",stats:[["Annual billable hours",hours.toLocaleString()],["Income plus overhead",money(baseCost)],["Buffer amount",money(buffered-baseCost)],["Unpaid weeks",String(n("unpaidWeeks"))]]};
    }
    case "salary": {
      const annual=n("amount")*({hour:Math.max(1,n("hoursPerWeek"))*Math.max(1,n("weeksPerYear")),week:Math.max(1,n("weeksPerYear")),month:12,year:1}[v.period]||1)+n("bonus"), net=annual*(1-Math.max(0,Math.min(100,n("deductions")))/100);
      return {...base,label:"Annual gross equivalent",value:money(annual),detail:"Adds annual bonus and estimates take-home pay using your entered deduction percentage. Actual payroll deductions vary by jurisdiction.",stats:[["Monthly gross",money(annual/12)],["Weekly gross",money(annual/Math.max(1,n("weeksPerYear")))],["Hourly gross",money(annual/(Math.max(1,n("hoursPerWeek"))*Math.max(1,n("weeksPerYear"))))],["Estimated annual net",money(net)],["Estimated deductions",money(annual-net)]]};
    }
    case "percentage": {
      const precision=Math.max(0,Math.min(6,Math.floor(n("precision")))), a=n("base"), b=n("value"), mode=v.mode||"of";
      const isPct=mode==="change"||mode==="what";
      const raw=mode==="change"?(a?((b-a)/Math.abs(a))*100:0):mode==="what"?(a?b/a*100:0):a*b/100;
      const result=window.ONE5_CALCULATE(id,v);
      return {...result,value:raw.toLocaleString(undefined,{maximumFractionDigits:precision})+(isPct?"%":""),detail:result.detail+" Display precision is configurable in advanced options."};
    }
    default:return base;
  }
};
