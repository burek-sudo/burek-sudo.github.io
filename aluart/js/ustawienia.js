/* ===== USTAWIENIA STRONY – tu zmienia się ceny i dane kontaktowe konfiguratora ===== */
window.USTAWIENIA={
  cenaM2: 490,              // zł netto za 1 m² gotowego zestawu
  zaokraglenie: 50,         // cena netto zestawu zaokrąglana do najbliższych 50 zł
  vat: 23,                  // % VAT na zestaw bez montażu
  transport: null,          // zł netto: wpisz kwotę (np. 350), a doliczy się do sumy; null = "transport ustalamy indywidualnie"
  doplataSzklo: {bezbarwne:0, grafitowe:80, mleczne:80, brązowe:80},   // dopłata zł netto za m²
  doplataInnyRal: 0,        // jednorazowa dopłata zł netto za kolor spoza palety standardowej
  telefon: '669 551 514',
  email: 'aluvetra@interia.pl',
  formularz: 'wyslij.php'   // skrypt wysyłający wiadomości (działa po wgraniu na serwer z PHP)
};
