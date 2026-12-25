(() => {
  'use strict';
  const repeat = (n, make) => Array.from({length:n}, (_,i) => make(i)).join('');
  const repo = name => 'https://github.com/ahmedelazizy/' + name;
  const svg = (id, color, title, art) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360" style="display:block;width:100%;height:auto;color:${color}" role="img" aria-label="${title}">
    <defs>
      <radialGradient id="${id}light"><stop stop-color="${color}" stop-opacity=".3"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>
      <linearGradient id="${id}silk" x2="1" y2=".8"><stop stop-color="#fff"/><stop offset=".36" stop-color="${color}"/><stop offset=".83" stop-color="${color}" stop-opacity=".3"/><stop offset="1" stop-color="${color}"/></linearGradient>
      <pattern id="${id}grid" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r=".85" fill="currentColor" opacity=".21"/></pattern>
    </defs>
    <path fill="#090d19" d="M0 0H640V360H0Z"/><ellipse cx="320" cy="180" rx="365" ry="275" fill="url(#${id}light)"/>
    <path fill="url(#${id}grid)" d="M0 0H640V360H0Z"/>
    <g fill="none" stroke="currentColor">${art}</g>
  </svg>`;

  const retention = svg('oi', '#528fff', 'Olist repeat purchase rate, 3.1 percent', `
    <g transform="translate(320 180)">
      ${repeat(42, i=>`<ellipse rx="249" ry="${91+i*.6}" transform="rotate(${-35+i*.65})" stroke="url(#oisilk)" stroke-width=".8" opacity="${.18+i*.014}"/>`)}
      <circle r="109" fill="#0b1630" stroke="#81acff" stroke-width="1.5"/>
      <circle r="102" stroke-width="6" opacity=".45" stroke-dasharray="1 4"/>
      <circle r="95" fill="url(#oilight)" stroke="#618eff" stroke-opacity=".4"/>
      <circle r="109" stroke="#fff" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="3.1 96.9" transform="rotate(-90)"/>
      <g text-anchor="middle" stroke="none" fill="#fafcff">
        <text y="13" font-family="Arial,sans-serif" font-size="62" letter-spacing="-3">3.1%</text>
        <text y="41" font-family="monospace" font-size="11" letter-spacing="1.8">REPEAT PURCHASE</text>
      </g>
      <g fill="#fff" stroke-width="3"><circle cx="-202" cy="98" r="5"/><circle cx="190" cy="-126" r="4"/><circle cx="243" cy="4" r="3"/></g>
    </g>`);

  const layers = svg('sc', '#b78aff', 'Exploded view of the three warehouse layers', `
    <path d="M-30 320L320 145L670 320M-30 260L320 85L670 260M-30 200L320 25L670 200" opacity=".24" stroke-dasharray="4 6"/>
    ${repeat(3,i=>`<g transform="translate(320 ${248-68*i})">
      <path d="M-181 0V10L0 96L181 10V0" fill="#4f308d" stroke-width="1.5"/>
      <path d="M-181 0L0 -86L181 0L0 86Z" fill="#1c1638" stroke="url(#scsilk)" stroke-width="2"/>
      <path d="M-181 0L0 -86L181 0L0 86Z" fill="url(#scsilk)" opacity="${.13+i*.12}"/>
      <g transform="matrix(1 .475 -1 .475 0 -76)">
        ${repeat(10,j=>`<path d="M${j*18} 0V162M0 ${j*18}H162" opacity=".6" stroke="#dcc9ff"/>`)}
        ${[12,23,37,39,48,52,66,69].map(j=>`<rect x="${j%9*18+2}" y="${Math.floor(j/9)*18+2}" width="14" height="14" fill="#f6ecff" opacity=".87"/>`).join('')}
      </g>
      <path d="M-180 0L0 86L180 0" stroke="#eaddff" stroke-width="1.6"/>
      <circle r="4" cy="86" fill="#fff"/>
    </g>`)}
    <path d="M139 112V248M501 112V248" stroke-dasharray="3 6" stroke="#f6edff"/>`);

  const funnel = svg('tl', '#53e8c2', 'Wireframe illustration of the shopping funnel', `
    <g transform="translate(320 180) rotate(13)">
      ${repeat(50,i=>{
        const r=48+133*Math.pow(1-i/49,2.4);
        return `<ellipse cy="${-100+i*4.7}" rx="${r}" ry="${r*.29}" stroke="url(#tlsilk)" stroke-width="${i%10===0 ? 2 : 1}" opacity="${.95-i*.009}"/>`;
      })}
      ${repeat(32,i=>{
        const a=2*Math.PI*i/32, x=Math.cos(a), y=.29*Math.sin(a);
        return `<path d="M${181*x} ${-100+181*y} Q${48*x} ${-25+48*y} ${48*x} ${130+48*y}" opacity=".33"/>`;
      })}
      <ellipse cy="-100" rx="181" ry="52.5" stroke="#d0fff8" stroke-width="2"/>
      <ellipse cy="-100" rx="203" ry="59" stroke-dasharray="1 6" stroke-width="2.5"/>
      <ellipse cy="147" rx="69" ry="20" stroke-dasharray="2 5"/>
    </g>`);

  const banking = svg('ba', '#ff8c74', 'Illustrated banking card and transaction paths', `
    ${repeat(20,i=>`<path d="M-20 ${130+i*6} C165 ${-145+i*11} 450 ${550-i*11} 660 ${125+i*6}" opacity=".35"/>`)}
    <g transform="translate(320 180) rotate(-13)">
      <rect x="-158" y="-84" width="336" height="202" rx="20" fill="#170f1a" opacity=".8"/>
      <rect x="-168" y="-101" width="336" height="202" rx="20" fill="#2d1821" stroke="url(#basilk)" stroke-width="2"/>
      <rect x="-168" y="-101" width="336" height="202" rx="20" fill="url(#basilk)" stroke="none" opacity=".18"/>
      ${repeat(29,i=>`<path d="M${-135+i*7} 100 Q${65+i*2} ${-70+i*6} 167 ${-74+i*5}" opacity=".7" stroke="url(#basilk)"/>`)}
      <rect x="-137" y="-56" width="48" height="36" rx="7" fill="url(#basilk)"/>
      <path d="M-122 -56V-20M-105 -56V-20M-137 -38H-122M-105 -38H-89" stroke="#5b2d30"/>
      <circle cx="102" cy="-55" r="17" fill="#ff9978"/><circle cx="122" cy="-55" r="17" fill="#ffe6ce" opacity=".72"/>
      ${repeat(16,i=>`<circle cx="${-135+11*i+15*Math.floor(i/4)}" cy="45" r="3" fill="#fff2dc" stroke="none"/>`)}
    </g>`);

  window.cases = [
    {
      title: 'Olist Customer Retention',
      repo: repo('Customer-Churn-Analytics'),
      tools: ['Python', 'pandas', 'NumPy', 'Power BI'],
      summary: 'A team analysis of repeat purchases across 99,441 Brazilian e-commerce orders.',
      question: 'How often did Olist customers come back for a second purchase?',
      method: [
        'I collected, cleaned and explored nine Olist tables in Python, including 112,650 order items and 99,224 reviews.',
        'My teammates modeled the cleaned tables and built the Power BI dashboard. We defined a repeat customer as someone who placed at least two orders during the observation period.'
      ],
      finding: 'Only 3.1% of customers placed a second order in the period studied. A useful next step is to compare buyers with similar amounts of time to return.',
      graphic: retention
    },
    {
      title: 'Retail Supply Chain',
      repo: repo('Retail-Supply-Chain-Data-Warehouse-BI-Reporting'),
      tools: ['SQL Server', 'T-SQL', 'Power BI', 'DAX'],
      summary: 'A reporting pipeline for roughly 180,500 order lines, from raw files to delivery and margin metrics.',
      question: 'How can a retail team compare delivery delays with profitability across products?',
      method: [
        'I loaded order, product and customer files into SQL Server, then checked data types, duplicates and unmatched records.',
        'I organized the cleaned records into a star schema and connected Power BI to the reporting layer.'
      ],
      finding: 'The dashboard puts profit margin and late delivery rates side by side. The team can drill into a product category to investigate where delays coincide with lower margins.',
      graphic: layers
    },
    {
      title: 'TheLook E-commerce',
      repo: repo('TheLook_Ecommerce_Dashboard'),
      tools: ['Excel', 'Power Query', 'Power Pivot', 'DAX'],
      summary: 'An Excel dashboard tracing the path from the first site visit to purchase and cancellation.',
      question: 'Where do shoppers leave the buying journey, and what happens after checkout?',
      method: [
        'I prepared seven tables in Power Query and modeled their relationships in Power Pivot.',
        'I used DAX and PivotCharts to connect the shopping funnel with sales, returns, inventory and historical sales forecasts.'
      ],
      finding: 'The workbook separates shoppers who leave before purchase from orders that are cancelled or returned later. Each group points to a different part of the customer experience to investigate.',
      graphic: funnel
    },
    {
      title: 'Banking Operations',
      repo: repo('Banking-Analytics'),
      tools: ['SQL', 'Power BI', 'DAX'],
      summary: 'A single reporting model for balances, transactions, loans and customer activity.',
      question: 'Which loans are approaching maturity, and how are balances distributed across account types?',
      method: [
        'I brought customer, account, transaction, loan, card and support data into a SQL warehouse.',
        'I built a Power BI dashboard to compare balances, examine transaction patterns and review upcoming loan maturities.'
      ],
      finding: 'The report brings six banking domains together so analysts can move from a portfolio overview to individual risk indicators and transactions that warrant review.',
      graphic: banking
    }
  ];
})();
