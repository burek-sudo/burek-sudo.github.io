# Składa strony HTML do folderu aluart/. Uruchom: python _aluart-zrodla/buduj.py
import json,html,os
L=json.load(open('_aluart-zrodla/logo.json')); GAL=json.load(open('_aluart-zrodla/galeria.json'))
TEL='669 551 514'; TELH='+48669551514'; MAIL='aluvetra@interia.pl'; PODGLAD=True   # True: wersja robocza na GitHubie, ukryta przed Google; False: wersja na docelowy adres firmy
DOM='https://burek-sudo.github.io/aluart/' if PODGLAD else 'https://aluvetra.pl/'   # docelowy adres: zmień, gdy będzie nowa domena
IK={'up':'<path d="M6 18 18 6M8 6h10v10"/>','dol':'<path d="m6 9 6 6 6-6"/>','tel':'<path d="M6.5 3.5 9 4l1.2 4-2 1.6a13 13 0 0 0 6.200 6.200l1.600-2 4 1.200.5 2.500c0 1.600-1.200 3-2.800 3C10.500 20.500 3.500 13.500 3.500 6.300c0-1.600 1.400-2.800 3-2.800Z"/>',
'dach':'<path d="M3 9 21 5M4 9v11M20 5.500V20M3 9v2l18-4V5M9 7.700v2M15 6.300v2"/>','zab':'<path d="M3 8 12 4l9 4v12H3zM3 8h18M9 8v12M15 8v12"/>','prz':'<path d="M3 4h18v16H3zM9.500 4v16M15 4v16M11 12h2.500m-1-1 1 1-1 1"/>','rol':'<path d="M4 4h16v3H4zM5.500 7v13M18.500 7v13M5.500 14.500h13M8 10h8M8 12.200h8"/>'}
ik=lambda n:f'<svg class="st" viewBox="0 0 24 24" aria-hidden="true">{IK[n]}</svg>'
def dom(anim=False):
    k=''.join(f'<path class="k" d="{d}" stroke-width="{w}"'+(f' pathLength="1" style="--i:{i}"' if anim else '')+'/>' for i,(d,w) in enumerate(L['linie']))
    return f'<svg class="dom" viewBox="130 225 1690 600" aria-hidden="true"><path class="sl" d="{L["slonce"]}"/>{k}<path class="z" d="{L["ziemia"]}"/></svg>'
def nap(anim=False):
    return '<svg class="nap" viewBox="282 940 1406 390" aria-hidden="true">'+''.join(f'<path class="{"a" if i<3 else "b"}" d="{d}"'+(f' pathLength="1" style="--i:{i}"' if anim else '')+'/>' for i,d in enumerate(L['litery']))+'</svg>'
LOGO=dom()+nap()
OF=[('zadaszenia.html','Zadaszenia'),('zabudowy.html','Zabudowy tarasów'),('systemy-przesuwne.html','Systemy przesuwne'),('refleksole.html','Refleksole'),('system-veranda.html','System Veranda')]
def foto(k,n,alt,sizes='100vw',cls='',lazy=True,extra=''):
    w,h=GAL[k][n-1]; m=min(800,800*w//h)
    return f'<img src="img/r/{k}-{n:02d}.webp" srcset="img/r/{k}-{n:02d}-m.webp {m}w, img/r/{k}-{n:02d}.webp {w}w" sizes="{sizes}" width="{w}" height="{h}" alt="{alt}"'+(f' class="{cls}"' if cls else '')+(' loading="lazy" decoding="async"' if lazy else ' fetchpriority="high"')+extra+'>'
def kadr(k,n,alt,sizes='33vw'):
    return f'<img src="img/k/{k}-{n:02d}-m.webp" srcset="img/k/{k}-{n:02d}-m.webp 600w, img/k/{k}-{n:02d}.webp 1200w" sizes="{sizes}" width="1200" height="900" alt="{alt}" loading="lazy">'
def siatka(L_,podpis=True):
    return '<div class="siat">'+''.join(f'<button type="button" data-duze="img/{"k" if k=="veranda" else "r"}/{k}-{n:02d}.webp" aria-label="Powiększ zdjęcie: {a}">{kadr(k,n,a,"(max-width:700px) 50vw, 33vw")}{f"<span>{a}</span>" if podpis else ""}</button>' for k,n,a in L_)+'</div>'
btn=lambda h,t,c='':f'<a class="btn {c}" href="{h}">{t}{ik("up")}</a>'
def strona(plik,tytul,opis,tresc,js=(),akt=None,glowna=False):
    a=lambda h:' aria-current="page"' if h==plik else ''
    dd=''.join(f'<a href="{h}"{a(h)}>{t}{ik("up")}</a>' for h,t in OF)
    out=f'''<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{tytul}</title><meta name="description" content="{opis}">{'<meta name="robots" content="noindex, nofollow">' if PODGLAD else ""}<link rel="canonical" href="{DOM}{'' if glowna else plik}">
<meta property="og:title" content="{tytul}"><meta property="og:description" content="{opis}"><meta property="og:image" content="{DOM}img/r/zabudowy-02.webp"><meta property="og:type" content="website"><meta property="og:locale" content="pl_PL">
<link rel="icon" href="img/favicon.svg" type="image/svg+xml"><meta name="theme-color" content="#ffffff">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Encode+Sans:wdth,wght@75..125,100..900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/styl.css">
'''
    if glowna: out+='''<script>try{if((/[?&]wejscie/.test(location.search)||!sessionStorage.getItem("aaIntro")&&!location.hash)&&!matchMedia("(prefers-reduced-motion:reduce)").matches){document.documentElement.classList.add("intro");sessionStorage.setItem("aaIntro","1")}}catch(e){}</script>
<script type="application/ld+json">'''+json.dumps({"@context":"https://schema.org","@type":"HomeAndConstructionBusiness","name":"AluArt","url":DOM,"telephone":TELH,"email":MAIL,"image":DOM+"img/r/zabudowy-02.webp","address":{"@type":"PostalAddress","streetAddress":"ul. Młyńska 10/6","postalCode":"43-190","addressLocality":"Mikołów","addressCountry":"PL"},"areaServed":"PL"},ensure_ascii=False)+'</script>\n'
    out+=f'</head><body>\n<a class="skip" href="#tresc">Przejdź do treści</a>\n'
    if glowna: out+=f'<div id="intro" aria-hidden="true"><div class="bg"></div><div class="lg">{dom(True)}{nap(True)}</div></div>\n'
    out+=f'''<header class="hd"><div class="wrap"><a class="logo" href="index.html" aria-label="AluArt, strona główna">{LOGO}</a>
<nav class="nav" aria-label="Menu główne"><details><summary>Oferta{ik("dol")}</summary><div class="dd">{dd}</div></details><a href="index.html#zestaw">Zestaw do montażu</a><a href="realizacje.html"{a("realizacje.html")}>Realizacje</a><a href="index.html#o-nas">O nas</a><a href="kontakt.html"{a("kontakt.html")}>Kontakt</a></nav>
<a class="tel" href="tel:{TELH}" aria-label="Zadzwoń: {TEL}">{ik("tel")}<span>{TEL}</span></a><button class="mb" aria-expanded="false" aria-controls="mm">Menu<i></i></button></div></header>
<nav class="mm" id="mm" aria-label="Menu na telefon">{''.join(f'<a href="{h}">{t}</a>' for h,t in OF+[('index.html#zestaw','Zestaw do montażu'),('realizacje.html','Realizacje'),('index.html#o-nas','O nas'),('kontakt.html','Kontakt')])}<a class="btn" href="tel:{TELH}">Zadzwoń: {TEL}{ik("tel")}</a></nav>
<main id="tresc">{tresc}</main>
<footer class="stopka"><div class="wrap"><div class="kol"><div><a class="logo" href="index.html" aria-label="AluArt, strona główna">{LOGO}</a><p>Konstrukcje aluminiowo-szklane na wymiar. Projekt, produkcja, montaż i serwis w całej Polsce.</p></div>
<div><h3>Oferta</h3><ul>{''.join(f'<li><a href="{h}">{t}</a></li>' for h,t in OF)}</ul></div>
<div><h3>Na skróty</h3><ul><li><a href="index.html#zestaw">Zestaw do montażu</a></li><li><a href="realizacje.html">Realizacje</a></li><li><a href="index.html#etapy">Jak pracujemy</a></li><li><a href="kontakt.html">Kontakt</a></li><li><a href="https://www.facebook.com/profile.php?id=61587901352826" rel="noopener">Facebook</a></li></ul></div>
<div><h3>Kontakt</h3><ul><li><a class="duzy" href="tel:{TELH}">{TEL}</a></li><li><a href="mailto:{MAIL}">{MAIL}</a></li><li style="padding-top:6px">ul. Młyńska 10/6<br>43-190 Mikołów<br>NIP 6351864806</li></ul></div></div>
<div class="kon"><span>© 2026 AluArt</span><span>Design: <a class="autor" href="https://burekpromo.pages.dev/" target="_blank" rel="noopener">Marcin Burek</a></span><a href="polityka-prywatnosci.html">Polityka prywatności</a><a href="#top" onclick="scrollTo({{top:0}});return false">Do góry</a></div></div></footer>
<script src="js/ustawienia.js"></script>{''.join(f'<script src="js/{j}.js"></script>' for j in js)}<script src="js/app.js"></script>{'<script src="js/intro.js"></script><script src="js/konfigurator.js"></script>' if glowna else ''}
</body></html>'''
    open('aluart/'+plik,'w',encoding='utf-8',newline='\n').write(out)
def cta(h2,p,t='Zapytaj o wycenę',href='kontakt.html'):
    return f'<section class="cta"><div class="wrap"><h2 class="wj0">{h2}</h2><div><p>{p}</p>{btn(href,t)}</div></div></section>'
def faq(L_,t='Częste <em>pytania</em>'):
    return f'<section class="sekcja"><div class="wrap faqs"><h2>{t}</h2><div class="faq">'+''.join(f'<details><summary>{a}</summary><p>{b}</p></details>' for a,b in L_)+'</div></div></section>'
def zal(h2,L_,kl='soft',lead=''):
    return f'<section class="sekcja {kl}"><div class="wrap"><h2>{h2}</h2>{lead}<ul class="zal">'+''.join(f'<li><h3>{a}</h3><p>{b}</p></li>' for a,b in L_)+'</ul></div></section>'
def tab(L_): return '<table class="tab"><tbody>'+''.join(f'<tr><th scope="row">{a}</th><td>{b}</td></tr>' for a,b in L_)+'</tbody></table>'
def pg(h1,lead,k,n,alt,b=''):
    return f'<section class="pg"><div class="foto">{foto(k,n,alt,"(max-width:860px) 100vw, 68vw",lazy=False)}</div><div class="wrap"><h1>{h1}</h1><p class="lead">{lead}</p>{b}</div></section>'
def pasek(k,ns,alt,kat):
    return f'<section class="sekcja"><div class="wrap"><div class="gora2"><h2>Nasze <em>realizacje</em></h2><a class="lk" href="realizacje.html#{kat}">Wszystkie zdjęcia{ik("up")}</a></div><div class="moz">'+''.join(f'<button data-duze="img/r/{kk}-{n:02d}.webp" aria-label="Powiększ zdjęcie">{foto(kk,n,alt,"(max-width:700px) 50vw, 45vw")}</button>' for kk,n in ns)+'</div></div></section>'
def dwie(h2,tr,im,odwr=False,kl=''):
    a=f'<div><h2>{h2}</h2>{tr}</div>';b=f'<div>{im}</div>'
    return f'<section class="sekcja {kl}"><div class="wrap dwie">{b+a if odwr else a+b}</div></section>'
exec(open('_aluart-zrodla/tresci.py',encoding='utf-8').read())
