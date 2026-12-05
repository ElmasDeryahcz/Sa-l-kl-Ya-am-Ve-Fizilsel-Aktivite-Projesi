Filiz.define('Magaza', `
<section id="magaza" class="mg" style="margin:0 5% 80px;border-radius:36px;overflow:hidden;background:#FFFFFF;border:2px solid #CDEBD6;color:#1F2430;font-family:Inter,sans-serif;line-height:1.5">
<div style="padding:32px 24px 20px;text-align:center"><h2 style="font-size:34px">Filiz Bahçesi</h2><p>Puan kazan, bitki dik, bahçeni büyüt.</p>
<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:14px;font-weight:600"><span style="padding:8px 18px;border-radius:999px;background:#FFF1CC">★ {{points}} puan</span><span style="padding:8px 18px;border-radius:999px;background:#E7F2EB">{{count}} bitki</span><span style="padding:8px 18px;border-radius:999px;background:#FBE9EB">Rozet: {{badge}}</span></div></div>
<div role="img" aria-label="Güneşli bahçen, {{count}} bitki" style="position:relative;height:320px;overflow:hidden;background:#BFE4F5">
<svg width="100" height="100" viewBox="0 0 100 100" aria-hidden="true" style="position:absolute;right:6%;top:14px"><circle cx="50" cy="50" r="26" fill="#FFCB47"/><path d="M50 4v14M50 82v14M4 50h14M82 50h14M17 17l10 10M73 73l10 10M17 83l10-10M73 27l10-10" stroke="#FFCB47" stroke-width="6" stroke-linecap="round"/></svg>
<svg class="cloud" width="130" height="60" viewBox="0 0 130 60" aria-hidden="true" style="position:absolute;left:8%;top:24px"><path d="M20 52a18 18 0 0 1 4-36 26 26 0 0 1 48-4 22 22 0 0 1 34 14 14 14 0 0 1 2 26z" fill="#FFFFFF"/></svg>
<svg class="cloud" width="90" height="44" viewBox="0 0 130 60" aria-hidden="true" style="position:absolute;left:48%;top:60px;animation-delay:-4s"><path d="M20 52a18 18 0 0 1 4-36 26 26 0 0 1 48-4 22 22 0 0 1 34 14 14 14 0 0 1 2 26z" fill="#FFFFFF"/></svg>
<svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true" style="position:absolute;left:0;bottom:70px;width:100%;height:120px"><path d="M0 120V70Q170 0 360 60T700 50T1000 40V120z" fill="#9BD08A"/><path d="M0 120V100Q250 50 520 95T1000 80V120z" fill="#6BB36A"/></svg>
<div aria-hidden="true" style="position:absolute;left:0;right:0;bottom:70px;height:46px;background:repeating-linear-gradient(90deg,#F4E3C1 0 12px,transparent 12px 34px)"></div>
<div aria-hidden="true" style="position:absolute;left:0;right:0;bottom:92px;height:7px;background:#E2C998"></div>
<svg viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true" style="position:absolute;left:0;bottom:0;width:100%;height:80px"><rect y="8" width="1000" height="72" fill="#7A4B2A"/><path d="M0 14q12-14 25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0V4H0z" fill="#4C9A4A"/><g fill="#5C3518"><circle cx="80" cy="48" r="6"/><circle cx="230" cy="62" r="4"/><circle cx="390" cy="42" r="5"/><circle cx="560" cy="58" r="7"/><circle cx="720" cy="40" r="4"/><circle cx="900" cy="60" r="6"/></g><g fill="#A9764F"><circle cx="160" cy="34" r="4"/><circle cx="480" cy="68" r="4"/><circle cx="820" cy="46" r="5"/></g></svg>
<sc-if value="{{empty}}"><p style="position:absolute;left:0;right:0;bottom:24px;text-align:center;color:#FFFFFF;font-weight:600">Toprak hazır. İlk filizini dik!</p></sc-if>
<div style="position:absolute;left:3%;right:3%;bottom:66px;display:flex;align-items:flex-end;justify-content:center;gap:2px">
<sc-for list="{{garden}}" as="g"><div class="plant">
<sc-if value="{{g.sprout}}"><svg viewBox="0 0 100 80" aria-hidden="true"><path d="M50 80V38" stroke="#2E7D32" stroke-width="6"/><path d="M50 46C22 50 10 34 12 18c24-2 40 8 38 28z" fill="#5CBF4F"/><path d="M50 40C52 16 68 6 90 8c0 22-16 36-40 32z" fill="#86D46B"/><path d="M50 46L24 28M50 40l26-22" stroke="#2E7D32" stroke-width="2"/></svg></sc-if>
<sc-if value="{{g.daisy}}"><svg viewBox="0 0 100 150" aria-hidden="true"><path d="M50 150V55" stroke="#2E7D32" stroke-width="5"/><path d="M50 120C28 122 18 108 18 98c18-2 32 6 32 22zM50 105c20 2 32-10 32-22-18-2-32 8-32 22z" fill="#5CBF4F"/><g fill="#FFFFFF" stroke="#D9D4C7"><ellipse cx="50" cy="20" rx="8" ry="19"/><ellipse cx="50" cy="70" rx="8" ry="19"/><ellipse cx="25" cy="45" rx="19" ry="8"/><ellipse cx="75" cy="45" rx="19" ry="8"/><ellipse cx="32" cy="27" rx="8" ry="19" transform="rotate(-45 32 27)"/><ellipse cx="68" cy="63" rx="8" ry="19" transform="rotate(-45 68 63)"/><ellipse cx="68" cy="27" rx="8" ry="19" transform="rotate(45 68 27)"/><ellipse cx="32" cy="63" rx="8" ry="19" transform="rotate(45 32 63)"/></g><circle cx="50" cy="45" r="14" fill="#FFC21A"/></svg></sc-if>
<sc-if value="{{g.tulip}}"><svg viewBox="0 0 100 160" aria-hidden="true"><path d="M50 160V70" stroke="#2E7D32" stroke-width="6"/><path d="M50 160C20 140 14 105 22 80c18 18 28 45 28 80zM50 160c28-16 38-46 32-70-18 14-30 40-32 70z" fill="#4CAF50"/><path d="M22 22l16 18 12-30 12 30 16-18c8 34-4 56-28 56S14 56 22 22z" fill="#E53950"/><path d="M38 40c-4 16 2 30 12 36 10-6 16-20 12-36L50 12z" fill="#F4687A"/></svg></sc-if>
<sc-if value="{{g.tree}}"><svg viewBox="0 0 130 200" aria-hidden="true"><path d="M55 200q8-45 2-90h16q-6 45 2 90z" fill="#6D4121"/><path d="M62 140l-22-25M68 128l24-24" stroke="#6D4121" stroke-width="7" stroke-linecap="round"/><g fill="#2F8F46"><circle cx="65" cy="52" r="42"/><circle cx="34" cy="85" r="32"/><circle cx="96" cy="85" r="32"/><circle cx="65" cy="100" r="30"/></g><g fill="#E5352B"><circle cx="48" cy="46" r="9"/><circle cx="87" cy="64" r="9"/><circle cx="30" cy="87" r="9"/><circle cx="68" cy="90" r="9"/><circle cx="102" cy="98" r="9"/></g></svg></sc-if>
</div></sc-for>
</div>
</div>
<div style="display:flex;flex-direction:column;gap:12px;align-items:center;padding:24px 28px 0">
<button type="button" onClick="{{share}}" style="max-width:320px">Bahçemi paylaş</button>
<sc-if value="{{hasShare}}"><label style="width:100%;max-width:520px;font-weight:600">Paylaşım metnin<textarea readonly="{{true}}" rows="4" value="{{shareText}}" style="display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:12px;border:1px solid #8A8F9C;border-radius:12px;font:400 15px Inter,sans-serif"></textarea></label></sc-if>
</div>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:16px;padding:28px">
<sc-for list="{{goods}}" as="i"><div style="padding:18px;border-radius:24px;background:#F6FAF4;text-align:center;display:flex;flex-direction:column;gap:8px;align-items:center">
<div style="height:90px;display:flex;align-items:flex-end;justify-content:center">
<sc-if value="{{i.sprout}}"><svg width="80" height="64" viewBox="0 0 100 80" aria-hidden="true"><path d="M50 80V38" stroke="#2E7D32" stroke-width="6"/><path d="M50 46C22 50 10 34 12 18c24-2 40 8 38 28z" fill="#5CBF4F"/><path d="M50 40C52 16 68 6 90 8c0 22-16 36-40 32z" fill="#86D46B"/></svg></sc-if>
<sc-if value="{{i.daisy}}"><svg width="80" height="80" viewBox="0 0 100 90" aria-hidden="true"><g fill="#FFFFFF" stroke="#B9B29F" stroke-width="2"><ellipse cx="50" cy="20" rx="8" ry="19"/><ellipse cx="50" cy="70" rx="8" ry="19"/><ellipse cx="25" cy="45" rx="19" ry="8"/><ellipse cx="75" cy="45" rx="19" ry="8"/><ellipse cx="32" cy="27" rx="8" ry="19" transform="rotate(-45 32 27)"/><ellipse cx="68" cy="63" rx="8" ry="19" transform="rotate(-45 68 63)"/><ellipse cx="68" cy="27" rx="8" ry="19" transform="rotate(45 68 27)"/><ellipse cx="32" cy="63" rx="8" ry="19" transform="rotate(45 32 63)"/></g><circle cx="50" cy="45" r="14" fill="#FFC21A"/></svg></sc-if>
<sc-if value="{{i.tulip}}"><svg width="70" height="80" viewBox="0 0 100 90" aria-hidden="true"><path d="M22 22l16 18 12-30 12 30 16-18c8 34-4 56-28 56S14 56 22 22z" fill="#E53950"/><path d="M38 40c-4 16 2 30 12 36 10-6 16-20 12-36L50 12z" fill="#F4687A"/></svg></sc-if>
<sc-if value="{{i.tree}}"><svg width="70" height="90" viewBox="0 0 130 170" aria-hidden="true"><path d="M55 170q6-30 2-60h16q-4 30 2 60z" fill="#6D4121"/><g fill="#2F8F46"><circle cx="65" cy="52" r="42"/><circle cx="34" cy="85" r="32"/><circle cx="96" cy="85" r="32"/><circle cx="65" cy="100" r="30"/></g><g fill="#E5352B"><circle cx="48" cy="46" r="9"/><circle cx="87" cy="64" r="9"/><circle cx="30" cy="87" r="9"/><circle cx="68" cy="90" r="9"/></g></svg></sc-if>
<sc-if value="{{i.debt}}"><svg width="70" height="70" viewBox="0 0 70 70" aria-hidden="true"><circle cx="35" cy="35" r="32" fill="#8F0B21"/><path d="M20 36l11 11 20-23" stroke="#FFFFFF" stroke-width="7" fill="none" stroke-linecap="round"/></svg></sc-if>
</div>
<h3 style="font-size:18px">{{i.name}}</h3><p>★ {{i.price}}</p><button type="button" onClick="{{i.buy}}">{{i.label}}</button></div></sc-for>
</div>
<p aria-live="polite" style="padding:0 24px 12px;text-align:center;font-weight:600">{{message}}</p>
<p style="padding:0 24px 24px;text-align:center;font-size:14px">Puan kazan: aktivite (dakikada 2) · günlük görev (+20) · Filiz Yakala. Bahçede son 12 bitki görünür.</p>
</section>
`, (DCLogic) => {
class Component extends DCLogic {
state = { p: 0, d: 0, g: [], message: '', shareText: '' };
share() {
const g = this.state.g;
if (!g.length) { this.setState({ message: 'Paylaşmadan önce ilk bitkini dik.' }); return; }
const names = ['filiz', 'papatya', 'lale', 'elma ağacı'], icons = ['🌱', '🌼', '🌷', '🌳'];
const list = names.map((n, i) => { const c = g.filter((x) => x === i).length; return c ? c + ' ' + n : ''; }).filter(Boolean).join(', ');
const text = 'Filizadım bahçem: ' + g.slice(-12).map((i) => icons[i]).join('') + '\n' + list + '.\nSen de hareket et, puan kazan, kendi bahçeni büyüt!\n' + (window.SITE_ADRESI || (location.protocol.startsWith('http') ? location.origin + location.pathname : '[SİTE ADRESİ]'));
this.setState({ shareText: text, message: '' });
const copy = () => {
const no = () => this.setState({ message: 'Aşağıdaki metni seçip kopyalayabilirsin.' });
if (!navigator.clipboard) { no(); return; }
navigator.clipboard.writeText(text).then(() => this.setState({ message: 'Metin kopyalandı. Arkadaşlarına yapıştır!' }), no);
};
if (navigator.share) navigator.share({ title: 'Filizadım bahçem', text }).catch((e) => { if (!e || e.name !== 'AbortError') copy(); });
else copy();
}
componentDidMount() {
this.sync(); this.t = setInterval(() => this.sync(), 700);
let go = window.__filizGo;
try { go = go || localStorage.getItem('filiz-go'); localStorage.removeItem('filiz-go'); } catch (e) {}
window.__filizGo = '';
if (go) this.s = setTimeout(() => { const el = document.getElementById('magaza'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 500);
}
componentWillUnmount() { clearInterval(this.t); clearTimeout(this.s); }
read() { try { const v = localStorage.getItem('filiz'); if (v) return JSON.parse(v); } catch (e) {} return window.__filiz || { p: 0, d: 0 }; }
write(v) { window.__filiz = v; try { localStorage.setItem('filiz', JSON.stringify(v)); } catch (e) {} }
sync() { const v = this.read(), g = v.g || []; if (v.p !== this.state.p || v.d !== this.state.d || g.length !== this.state.g.length) this.setState({ p: v.p, d: v.d, g }); }
buy(n, price, name) {
const v = { ...this.read() };
if (n === 'debt' && !(v.d > 0)) { this.setState({ message: 'Silinecek borcun yok.' }); return; }
if (v.p < price) { this.setState({ message: (price - v.p) + ' puan daha kazanman gerekiyor.' }); return; }
v.p -= price;
if (n === 'debt') v.d -= 1; else v.g = [...(v.g || []), n];
this.write(v); this.setState({ message: name + ' alındı!' }); this.sync();
}
renderVals() {
const s = this.state;
const kinds = ['sprout', 'daisy', 'tulip', 'tree'];
const flags = (k) => ({ sprout: k === 'sprout', daisy: k === 'daisy', tulip: k === 'tulip', tree: k === 'tree', debt: k === 'debt' });
const plants = [['Filiz', 20], ['Papatya', 40], ['Lale', 60], ['Elma ağacı', 120]];
const goods = plants.map((x, n) => ({ name: x[0], price: x[1], label: 'Dik', ...flags(kinds[n]), buy: () => this.buy(n, x[1], x[0]) }));
goods.push({ name: '1 borç sildir', price: 50, label: 'Sildir', ...flags('debt'), buy: () => this.buy('debt', 50, 'Borç silme') });
const c = s.g.length;
return { points: s.p, count: c, empty: c === 0, badge: c >= 10 ? 'Orman Dostu' : c >= 5 ? 'Bahçıvan' : c >= 1 ? 'İlk Filiz' : 'Henüz yok', garden: s.g.slice(-12).map((n) => flags(kinds[n])), goods, message: s.message, share: () => this.share(), shareText: s.shareText, hasShare: !!s.shareText };
}
}
return Component;
});
