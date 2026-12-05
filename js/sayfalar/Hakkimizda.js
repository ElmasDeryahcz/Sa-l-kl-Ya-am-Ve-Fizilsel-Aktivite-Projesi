Filiz.define('Hakkimizda', `
<div style="background:#FFF9F7;color:#1F2430;font-family:Inter,sans-serif;line-height:1.6">
<dc-import name="Navbar" hint-size="100%,90px"></dc-import>
<header style="padding:72px 5%;background:#C8102E;color:#FFFFFF"><h1 style="font-size:46px">Hakkımızda</h1><p style="font-size:18px">Sağlıklı alışkanlıkları ve gönüllülüğü yaygınlaştırmak için bir aradayız.</p></header>
<section style="padding:72px 5%;display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:32px">
<div><h2>Amacımız</h2><p>Dengeli beslenme ve düzenli hareket konusunda farkındalık oluşturmak.</p></div>
<div><h2>Neler yapıyoruz?</h2><p>Yürüyüşler, atölyeler ve söyleşiler planlıyoruz.</p></div>
</section>
<section style="padding:0 5% 72px;display:flex;flex-direction:column;gap:24px"><h2>Ekibimiz</h2>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px">
<div style="padding:32px;border-radius:16px;background:#FBE9EB;text-align:center"><h3>[AD SOYAD]</h3><p>Kulüp Başkanı</p></div>
<div style="padding:32px;border-radius:16px;background:#E7F2EB;text-align:center"><h3>[AD SOYAD]</h3><p>Beslenme Sorumlusu</p></div>
<div style="padding:32px;border-radius:16px;background:#FDEEE2;text-align:center"><h3>[AD SOYAD]</h3><p>Aktivite Sorumlusu</p></div>
</div></section>
<section style="margin:0 5% 72px;padding:40px;border-radius:28px;background:#FFFFFF;border:1px solid #EADFDD;display:flex;flex-direction:column;gap:14px">
<h2>Bize mesaj gönder</h2>
<label for="ad">Ad Soyad</label><input id="ad" type="text" style="padding:14px;border:1px solid #8A8F9C;border-radius:10px;font:inherit">
<label for="eposta">E-posta</label><input id="eposta" type="email" style="padding:14px;border:1px solid #8A8F9C;border-radius:10px;font:inherit">
<label for="mesaj">Mesajın</label><textarea id="mesaj" rows="5" style="padding:14px;border:1px solid #8A8F9C;border-radius:10px;font:inherit"></textarea>
<button class="send" type="button" onClick="{{send}}" style="padding:14px;border-radius:999px;font:600 16px Inter,sans-serif;cursor:pointer">Gönder</button>
<p aria-live="polite"><strong>{{note}}</strong></p>
</section>
<dc-import name="Footer" hint-size="100%,520px"></dc-import>
</div>
`, (DCLogic) => {
class Component extends DCLogic {
state = { note: '' };
renderVals() { return { note: this.state.note, send: () => this.setState({ note: 'Mesaj gönderimi henüz bağlı değil. Şimdilik bize e-posta ile ulaş.' }) }; }
}
return Component;
});
