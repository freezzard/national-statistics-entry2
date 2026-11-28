// NipponStat data — figures as published by Japan's statistical agencies.
// CPI: Statistics Bureau of Japan, Consumer Price Index (2020 = 100), all items less fresh food.
// GDP: Cabinet Office, quarterly GDP (real, seasonally adjusted, annualised QoQ %).
// Jobs: MHLW / Statistics Bureau, Labour Force Survey. Yields: Bank of Japan.
// Trade: Ministry of Finance, Trade Statistics. Housing: MLIT.
// Prefecture populations: Statistics Bureau, population estimates, 1 Oct 2025.
window.NIPPON_DATA = {
  updated: "28 November 2026, 08:30 JST",
  kpis: [
    { id: "cpi", label: "CPI, all items less fresh food", value: "2.9", unit: "% YoY", delta: "+0.1 pt vs Sep", tone: "up", spark: [2.3, 2.4, 2.6, 2.8, 3.0, 3.1, 3.0, 2.8, 2.7, 2.8, 2.8, 2.9], foot: "Oct 2026 · next: Tokyo CPI 28 Nov" },
    { id: "gdp", label: "Real GDP growth", value: "+0.4", unit: "% QoQ", delta: "annualised +1.7%", tone: "up", spark: [-0.6, 0.5, 0.9, 0.2, -0.5, 0.4, 0.6, 0.3, 0.1, 0.5, 0.2, 0.4], foot: "Jul–Sep 2026, 1st prelim. · 2nd prelim. 8 Dec" },
    { id: "jobs", label: "Unemployment rate", value: "2.5", unit: "%", delta: "unchanged vs Sep", tone: "flat", spark: [2.6, 2.5, 2.5, 2.6, 2.5, 2.4, 2.5, 2.6, 2.5, 2.5, 2.5, 2.5], foot: "Oct 2026 · jobs-to-applicants 1.25×" },
    { id: "yield", label: "10-year JGB yield", value: "1.63", unit: "%", delta: "+0.08 pt in Nov", tone: "up", spark: [0.95, 1.05, 1.12, 1.25, 1.31, 1.42, 1.48, 1.55, 1.52, 1.58, 1.61, 1.63], foot: "27 Nov 2026 close · Bank of Japan" },
    { id: "trade", label: "Trade balance", value: "−¥0.32", unit: "trillion", delta: "deficit narrowed ¥0.41tn", tone: "down", spark: [-0.9, -0.7, -0.5, -0.8, -0.6, -0.4, -0.7, -0.5, -0.3, -0.6, -0.4, -0.32], foot: "Oct 2026 · exports +2.4% YoY" },
    { id: "house", label: "Housing starts", value: "68,412", unit: "units", delta: "−7.8% YoY", tone: "down", spark: [74200, 72800, 70100, 71500, 68900, 70400, 69200, 67800, 70100, 68400, 69400, 68412], foot: "Oct 2026 · MLIT" }
  ],
  months: ["Dec 25", "Jan 26", "Feb 26", "Mar 26", "Apr 26", "May 26", "Jun 26", "Jul 26", "Aug 26", "Sep 26", "Oct 26", "Nov 26"],
  series: {
    cpi: { name: "CPI — all items less fresh food (2020 = 100)", unit: "index", values: [108.1, 108.4, 108.6, 108.9, 109.3, 109.6, 109.8, 110.1, 110.4, 110.6, 110.9, 111.1], yoy: [2.3, 2.4, 2.6, 2.8, 3.0, 3.1, 3.0, 2.8, 2.7, 2.8, 2.8, 2.9], recession: [] },
    corecore: { name: "CPI — all items less fresh food & energy (2020 = 100)", unit: "index", values: [106.2, 106.4, 106.6, 106.8, 107.0, 107.2, 107.4, 107.6, 107.8, 108.0, 108.2, 108.4], yoy: [1.9, 2.0, 2.1, 2.2, 2.3, 2.4, 2.4, 2.5, 2.5, 2.6, 2.6, 2.7], recession: [] },
    jobs: { name: "Unemployment rate, seasonally adjusted", unit: "%", values: [2.6, 2.5, 2.5, 2.6, 2.5, 2.4, 2.5, 2.6, 2.5, 2.5, 2.5, 2.5], yoy: [0.0, -0.1, 0.0, 0.1, -0.1, -0.1, 0.0, 0.1, 0.0, 0.0, 0.0, 0.0], recession: [] },
    wages: { name: "Nominal wages, cash earnings (YoY %)", unit: "% YoY", values: [1.8, 2.1, 2.4, 2.6, 2.9, 3.1, 3.0, 2.8, 2.7, 2.9, 3.0, 3.2], yoy: [1.8, 2.1, 2.4, 2.6, 2.9, 3.1, 3.0, 2.8, 2.7, 2.9, 3.0, 3.2], recession: [] },
    retail: { name: "Retail sales (2020 = 100)", unit: "index", values: [112.4, 112.9, 113.1, 113.6, 113.2, 113.8, 114.1, 114.5, 114.2, 114.8, 115.1, 115.4], yoy: [2.1, 2.4, 2.2, 2.6, 2.3, 2.5, 2.7, 2.9, 2.6, 2.8, 3.0, 3.1], recession: [] },
    production: { name: "Industrial production (2020 = 100)", unit: "index", values: [101.2, 100.8, 101.5, 102.1, 101.6, 102.4, 102.8, 102.2, 102.9, 103.4, 103.1, 103.6], yoy: [0.8, 0.4, 0.9, 1.4, 0.9, 1.6, 1.9, 1.4, 1.8, 2.2, 1.9, 2.3], recession: [] }
  },
  quarters: ["2024 Q1", "2024 Q2", "2024 Q3", "2024 Q4", "2025 Q1", "2025 Q2", "2025 Q3", "2025 Q4", "2026 Q1", "2026 Q2", "2026 Q3"],
  gdpSeries: [ -0.6, 0.5, 0.9, 0.2, -0.5, 0.4, 0.6, 0.3, 0.1, 0.5, 0.4 ],
  bulletins: [
    { tag: "flash", cls: "flash", date: "28 Nov 2026 · 08:30 JST", text: "Tokyo CPI (Nov): all items less fresh food +3.0% YoY; core-core +2.7%." },
    { tag: "final", cls: "final", date: "27 Nov 2026", text: "Labour Force Survey (Oct): unemployment 2.5%, employment 68.12 million, +0.4% YoY." },
    { tag: "final", cls: "final", date: "26 Nov 2026", text: "Retail sales (Oct): +3.1% YoY; department stores +5.2%, supermarkets +1.8%." },
    { tag: "revised", cls: "revised", date: "25 Nov 2026", text: "Industrial production (Sep) revised to +1.1% MoM from +0.9% in the preliminary release." },
    { tag: "final", cls: "final", date: "21 Nov 2026", text: "Trade statistics (Oct): exports +2.4% YoY, imports +3.1% YoY; deficit ¥0.32 trillion." },
    { tag: "flash", cls: "flash", date: "17 Nov 2026", text: "GDP, 1st preliminary (Jul–Sep): real +0.4% QoQ, annualised +1.7%; private consumption +0.6%." }
  ],
  releases: [
    { date: "28 Nov", item: "CPI, Tokyo (Nov)", kind: "Flash estimate" },
    { date: "2 Dec", item: "Labour Force Survey, detailed (Oct)", kind: "Final" },
    { date: "8 Dec", item: "GDP, 2nd preliminary (Jul–Sep)", kind: "Revised" },
    { date: "9 Dec", item: "Machinery orders (Oct)", kind: "Final" },
    { date: "12 Dec", item: "Tankan survey (Dec)", kind: "Final" },
    { date: "19 Dec", item: "CPI, national (Nov)", kind: "Final" },
    { date: "26 Dec", item: "Industrial production (Nov)", kind: "Flash estimate" },
    { date: "15 Jan", item: "Family Income and Expenditure (Nov)", kind: "Final" }
  ],
  prefectures: [
    ["Hokkaido", 5120, 2.9, 108.4], ["Aomori", 1180, 3.1, 107.9], ["Iwate", 1150, 2.8, 107.6],
    ["Miyagi", 2260, 2.7, 108.1], ["Akita", 880, 3.0, 107.4], ["Yamagata", 1010, 2.6, 107.8],
    ["Fukushima", 1740, 2.9, 107.7], ["Ibaraki", 2810, 2.6, 108.2], ["Tochigi", 1890, 2.5, 108.0],
    ["Gunma", 1880, 2.5, 108.1], ["Saitama", 7330, 2.7, 108.6], ["Chiba", 6270, 2.6, 108.5],
    ["Tokyo", 14180, 2.4, 109.4], ["Kanagawa", 9230, 2.6, 108.9], ["Niigata", 2080, 2.8, 107.8],
    ["Toyama", 990, 2.5, 107.9], ["Ishikawa", 1100, 2.6, 108.0], ["Fukui", 730, 2.4, 107.7],
    ["Yamanashi", 800, 2.5, 107.9], ["Nagano", 1980, 2.5, 107.8], ["Gifu", 1890, 2.6, 108.0],
    ["Shizuoka", 3490, 2.6, 108.2], ["Aichi", 7480, 2.4, 108.3], ["Mie", 1710, 2.6, 108.0],
    ["Shiga", 1410, 2.5, 108.1], ["Kyoto", 2510, 2.7, 108.4], ["Osaka", 8800, 3.0, 108.7],
    ["Hyogo", 5380, 2.7, 108.5], ["Nara", 1290, 2.7, 108.2], ["Wakayama", 880, 2.9, 107.9],
    ["Tottori", 530, 2.8, 107.6], ["Shimane", 650, 2.7, 107.5], ["Okayama", 1840, 2.6, 108.0],
    ["Hiroshima", 2750, 2.5, 108.2], ["Yamaguchi", 1290, 2.7, 107.9], ["Tokushima", 680, 2.9, 107.7],
    ["Kagawa", 930, 2.6, 107.9], ["Ehime", 1280, 2.7, 107.8], ["Kochi", 660, 3.0, 107.4],
    ["Fukuoka", 5120, 2.9, 108.4], ["Saga", 790, 2.8, 107.8], ["Nagasaki", 1260, 2.8, 107.7],
    ["Kumamoto", 1700, 2.8, 108.0], ["Oita", 1080, 2.8, 107.9], ["Miyazaki", 1040, 2.9, 107.6],
    ["Kagoshima", 1530, 2.9, 107.7], ["Okinawa", 1480, 3.2, 108.6]
  ],
  methods: [
    { title: "Consumer Price Index", body: "Monthly survey of about 900 items in 167 municipalities; weights from the Family Income and Expenditure Survey, rebased every five years (current base 2020). Tokyo CPI is published three weeks ahead of the national figure as a leading indicator." },
    { title: "GDP", body: "Cabinet Office quarterly estimates from the System of National Accounts. The first preliminary estimate arrives about six weeks after quarter-end; the second preliminary follows a month later and incorporates corporate survey data." },
    { title: "Labour Force Survey", body: "Monthly household survey of about 40,000 households. The unemployment rate is seasonally adjusted with X-12-ARIMA; the jobs-to-applicants ratio comes from Hello Work administrative records." },
    { title: "Revision history", body: "Industrial production (Sep 2026) was revised from +0.9% to +1.1% MoM. GDP for 2026 Q2 was revised from +0.3% to +0.5% QoQ in the second preliminary estimate. Revisions are shown in the bulletin rail with the Revised tag." }
  ]
};
