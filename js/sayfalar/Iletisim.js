Filiz.define('Iletisim', `
<div style="background:#FFF9F7;color:#1F2430;font-family:Inter,sans-serif;line-height:1.6">
<dc-import name="Navbar" hint-size="100%,90px"></dc-import>
<section style="display:flex;flex-wrap:wrap;gap:56px;padding:72px 5%">
<div style="flex:1 1 320px;display:flex;flex-direction:column;gap:16px"><h1 style="font-size:46px;color:#C8102E">İletişim</h1><p>Soruların ve gönüllülük başvurun için bize yaz.</p><p>E-posta: [E-POSTA ADRESİ]</p><p>Adres: [KULÜP ODASI / KAMPÜS]</p><p>Toplantı: [GÜN VE SAAT]</p></div>
<div style="flex:1 1 420px;padding:40px;border-radius:24px;background:#FFFFFF;border:1px solid #EADFDD;display:flex;flex-direction:column;gap:16px">
<h2>Mesaj gönder</h2>
<label for="ad">Ad Soyad</label><input id="ad" type="text" style="padding:14px;border:1px solid #8A8F9C;border-radius:10px;font:inherit">
<label for="eposta">E-posta</label><input id="eposta" type="email" style="padding:14px;border:1px solid #8A8F9C;border-radius:10px;font:inherit">
<label for="mesaj">Mesajın</label><textarea id="mesaj" rows="5" style="padding:14px;border:1px solid #8A8F9C;border-radius:10px;font:inherit"></textarea>
<button type="button" onClick="{{send}}" style="padding:14px;border:0;border-radius:999px;background:#C8102E;color:#FFFFFF;font:600 16px Inter,sans-serif">Gönder</button>
<p aria-live="polite"><strong>{{note}}</strong></p>
</div>
</section>
<dc-import name="Footer" hint-size="100%,240px"></dc-import>
</div>
`, (DCLogic) => {
class Component extends DCLogic {
state = { note: '' };
renderVals() { return { note: this.state.note, send: () => this.setState({ note: 'Mesaj gönderimi henüz bağlı değil. Şimdilik bize e-posta ile ulaş.' }) }; }
}
return Component;
});
