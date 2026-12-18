// n8n Code node: dedupe + filter RSS items before sending to Telegram.
const data = $getWorkflowStaticData('global');
data.seen = data.seen || [];
data.hosts = data.hosts || [];
const names = {'deepmind.google':'DeepMind','openai.com':'OpenAI','www.anthropic.com':'Anthropic','cointelegraph.com':'Cointelegraph','www.theblock.co':'The Block'};
const cryptoHosts = ['cointelegraph.com','www.theblock.co'];
const hot = /\b(hack|hacked|exploit|drain|stolen|breach|rug ?pull|quantum|bankrupt|insolven|delist|lawsuit|ETF|SEC |liquidat)/i;
const bigUsd = /\$\s?(\d{3,}(\.\d+)?\s?(million|m)\b|\d+(\.\d+)?\s?(billion|b)\b)/i;
const hostOf = (l) => { const m = String(l || '').match(/^https?:\/\/([^\/?#]+)/i); return m ? m[1].toLowerCase() : ''; };
const items = $input.all();
// First run: remember everything silently, so you don't get flooded with old posts.
const newHosts = new Set(items.map(i => hostOf(i.json.link)).filter(h => h && !data.hosts.includes(h)));
const out = [];
for (const item of items) {
  const link = item.json.link, host = hostOf(link);
  if (!host) continue;
  if (cryptoHosts.includes(host)) {
    const t = String(item.json.title || '') + ' ' + String(item.json.contentSnippet || '');
    if (!hot.test(t) && !bigUsd.test(t)) continue;
  }
  if (data.seen.includes(link)) continue;
  data.seen.push(link);
  if (!newHosts.has(host)) out.push({ json: { ...item.json, source: names[host] || host } });
}
newHosts.forEach(h => data.hosts.push(h));
data.seen = data.seen.slice(-8000);
return out.slice(0, 5);
