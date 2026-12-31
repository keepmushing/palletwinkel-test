// Plaats na de sitescripts. Alleen de URL onthoudt de taal.
(() => {
'use strict';
const codes = 'nl fr en de es zh ar nb fi'.split(' ');
const names = 'Nederlands|Français|English|Deutsch|Español|中文|العربية|Norsk bokmål|Suomi'.split('|');
const headline = 'Pallets en kisten op maat, vanaf 1 stuk.';
const dictionary = new Map();
const rows = `
Past uw vraag niet in de configurator?|Votre demande ne correspond pas au configurateur ?|Does your request not fit the configurator?|Passt Ihre Anfrage nicht in den Konfigurator?|¿Su solicitud no encaja en el configurador?|您的需求不适合使用配置器？|هل طلبك غير متوافق مع أداة التهيئة؟|Passer ikke forespørselen din i konfiguratoren?|Eikö pyyntösi sovi konfiguraattoriin?
Stuur uw project door|Envoyez-nous votre projet|Send us your project|Senden Sie uns Ihr Projekt|Envíenos su proyecto|将您的项目发送给我们|أرسل لنا مشروعك|Send oss prosjektet ditt|Lähetä meille projektisi
Offerte niet opgeslagen. Controleer uw browseropslag of verwijder een regel (maximaal 40 regels).|Devis non enregistré. Vérifiez le stockage de votre navigateur ou supprimez une ligne (40 lignes maximum).|Quote not saved. Check your browser storage or remove a line (maximum 40 lines).|Angebot nicht gespeichert. Prüfen Sie Ihren Browserspeicher oder entfernen Sie eine Position (maximal 40 Positionen).|Presupuesto no guardado. Compruebe el almacenamiento de su navegador o elimine una línea (máximo 40 líneas).|报价未保存。请检查浏览器存储空间或删除一行（最多40行）。|لم يتم حفظ عرض السعر. تحقق من مساحة تخزين المتصفح أو احذف بندًا (40 بندًا كحد أقصى).|Tilbudet ble ikke lagret. Sjekk nettleserlagringen eller fjern en linje (maks. 40 linjer).|Tarjousta ei tallennettu. Tarkista selaimen tallennustila tai poista rivi (enintään 40 riviä).
Bestand voor CNC en zagerij|Fichier pour la CNC et la scierie|CNC and sawmill file|Datei für CNC und Sägewerk|Archivo para CNC y aserradero|数控设备和锯木厂文件|ملف لآلة CNC والمنشرة|Fil for CNC og sagbruk|Tiedosto CNC-koneelle ja sahalle
Eén CSV: eerst de nagelpunten (oorsprong linksonder, X langs de lengte, Y langs de breedte, mm; kolommen X;Y;Nagels;Lagen voor boven, dan dezelfde vier voor onder), daarna een blanco regel en de zaaglijst met alle onderdelen.|Un seul CSV. D’abord les points de clouage en mm, origine en bas à gauche, X en longueur et Y en largeur. Colonnes X;Y;Nagels;Lagen pour le dessus, puis les mêmes pour le dessous. Après une ligne vide, la liste de débit de toutes les pièces.|One CSV file. Nail points in mm come first, with the origin at bottom left, X along the length and Y across the width. Columns X;Y;Nagels;Lagen for the top, then the same four for the bottom. A blank line separates them from the cut list for all parts.|Eine CSV-Datei. Zuerst Nagelpunkte in mm ab unten links, X in Längsrichtung und Y in Querrichtung. Spalten X;Y;Nagels;Lagen für oben, danach dieselben vier für unten. Nach einer Leerzeile folgt die Zuschnittliste aller Teile.|Un archivo CSV. Primero los puntos de clavado en mm desde la esquina inferior izquierda, X a lo largo e Y a lo ancho. Columnas X;Y;Nagels;Lagen para la cara superior y las mismas cuatro para la inferior. Tras una línea en blanco aparece la lista de corte de todas las piezas.|一个 CSV 文件。首先列出钉位（毫米），原点在左下角，X 为长度方向，Y 为宽度方向。上表面使用 X;Y;Nagels;Lagen 四列，下表面也使用这四列。空一行后列出全部零件的下料清单。|ملف CSV واحد. أولاً مواضع المسامير بالملليمتر من أسفل اليسار، X للطول وY للعرض. الأعمدة X;Y;Nagels;Lagen للوجه العلوي ثم الأعمدة الأربعة نفسها للسفلي. يلي ذلك سطر فارغ ثم قائمة قص جميع الأجزاء.|Én CSV-fil. Først spikerpunkter i mm fra nedre venstre hjørne, X langs lengden og Y på tvers. Kolonnene X;Y;Nagels;Lagen for oversiden, deretter de samme fire for undersiden. Etter en tom linje følger kapplisten for alle deler.|Yksi CSV-tiedosto. Ensin naulauskohdat millimetreinä vasemmasta alakulmasta, X pituus- ja Y leveyssuunnassa. Sarakkeet X;Y;Nagels;Lagen yläpuolelle ja samat neljä alapuolelle. Tyhjän rivin jälkeen tulee kaikkien osien sahauslista.
Live weergave van het CSV-bestand|Aperçu en direct du CSV|Live CSV preview|CSV-Liveansicht|Vista previa del CSV en tiempo real|CSV 实时预览|معاينة مباشرة لملف CSV|Direktevisning av CSV-filen|CSV-tiedoston reaaliaikainen esikatselu
Download CSV|Télécharger le CSV|Download CSV|CSV herunterladen|Descargar CSV|下载 CSV|تنزيل CSV|Last ned CSV|Lataa CSV
Download configuratie (JSON)|Télécharger la configuration (JSON)|Download configuration (JSON)|Konfiguration herunterladen (JSON)|Descargar configuración (JSON)|下载配置（JSON）|تنزيل الإعدادات (JSON)|Last ned konfigurasjon (JSON)|Lataa kokoonpano (JSON)
Ruwe tekst|Texte brut|Plain text|Rohtext|Texto sin formato|纯文本|نص عادي|Ren tekst|Raakateksti
Voor zagerijen|Pour les scieries|For sawmills|Für Sägewerke|Para aserraderos|致锯木厂|لمناشر الخشب|For sagbruk|Sahoille
’t Palletje · Startpagina|’t Palletje · Accueil|’t Palletje · Home|’t Palletje · Startseite|’t Palletje · Inicio|’t Palletje · 首页|’t Palletje · الرئيسية|’t Palletje · Til forsiden|’t Palletje · Etusivulle
Wij maken houten pallets, kisten en transportverpakkingen op maat in Wingene, België. Laat ons weten welk gezaagd hout u kunt leveren.|À Wingene, en Belgique, nous fabriquons des palettes, caisses et emballages de transport en bois sur mesure. Dites-nous quels sciages vous pouvez fournir.|We make custom wooden pallets, cases and transport packaging in Wingene, Belgium. Tell us which sawn timber you can supply.|Wir fertigen Holzpaletten, Kisten und Transportverpackungen nach Maß in Wingene, Belgien. Welches Schnittholz können Sie liefern?|Fabricamos palés, cajas y embalajes de madera a medida en Wingene, Bélgica. Indíquenos qué madera aserrada puede suministrar.|我们在比利时温赫讷定制木托盘、木箱和运输包装。请告知您能供应哪些锯材。|نصنع منصات وصناديق وعبوات نقل خشبية حسب الطلب في وينغنه ببلجيكا. أخبرنا بما يمكنكم توريده من الأخشاب المنشورة.|Vi lager paller, kasser og transportemballasje i tre på mål i Wingene i Belgia. Vi tar gjerne imot informasjon om trelast dere kan levere.|Valmistamme mittatilaustyönä kuormalavoja, puulaatikoita ja kuljetuspakkauksia Wingenessä Belgiassa. Kuulemme mielellämme, millaista sahatavaraa voitte toimittaa.
Wat moet er in uw voorstel staan?|Que doit contenir votre offre ?|What should your quote include?|Was sollte Ihr Angebot enthalten?|¿Qué debe incluir su oferta?|报价应包含哪些内容？|ماذا يجب أن يتضمن عرضكم؟|Hva bør tilbudet inneholde?|Mitä tietoja tarjoukseen tarvitaan?
Houtsoort, kwaliteit en eventuele behandeling|Essence, qualité et traitement éventuel|Timber species, grade and any treatment|Holzart, Güteklasse und ggf. Behandlung|Especie de madera, calidad y tratamiento si procede|树种、等级和处理方式|نوع الخشب ودرجته وأي معالجة|Treslag, kvalitet og eventuell behandling|Puulaji, laatuluokka ja mahdollinen käsittely
Dikte, breedte en lengte in millimeter|Épaisseur, largeur et longueur en millimètres|Thickness, width and length in millimetres|Dicke, Breite und Länge in Millimetern|Grosor, anchura y longitud en milímetros|厚度、宽度和长度（毫米）|السماكة والعرض والطول بالملليمتر|Tykkelse, bredde og lengde i millimeter|Paksuus, leveys ja pituus millimetreinä
Beschikbaar volume in m³ en minimale bestelhoeveelheid|Volume disponible en m³ et commande minimale|Available volume in m³ and minimum order|Verfügbare Menge in m³ und Mindestbestellmenge|Volumen disponible en m³ y pedido mínimo|可供数量（立方米）及最小订购量|الحجم المتاح بالمتر المكعب والحد الأدنى للطلب|Tilgjengelig volum i m³ og minste bestillingsmengde|Saatavilla oleva määrä kuutiometreinä ja vähimmäistilaus
Prijs, munt, levertermijn en vracht naar Wingene, België|Prix, devise, délai et transport vers Wingene en Belgique|Price, currency, lead time and freight to Wingene, Belgium|Preis, Währung, Lieferzeit und Fracht nach Wingene, Belgien|Precio, moneda, plazo y transporte a Wingene, Bélgica|价格、货币、交期及至比利时温赫讷的运费|السعر والعملة ومدة التسليم والشحن إلى وينغنه ببلجيكا|Pris med valuta, leveringstid og frakt til Wingene i Belgia|Hinta, valuutta, toimitusaika ja rahtikulut Belgian Wingeneen
Mail uw aanbod|Envoyez votre offre par e-mail|Email your quote|Angebot per E-Mail senden|Enviar oferta por correo|发送报价邮件|إرسال العرض بالبريد الإلكتروني|Send tilbud på e-post|Lähetä tarjous sähköpostitse
Uw aantal|Votre quantité|Your quantity|Ihre Menge|Su cantidad|您的数量|الكمية المطلوبة|Ditt antall|Määräsi
Volle wagen|Camion complet|Full truck|Voller Lkw|Camión completo|整车|شاحنة كاملة|Full bil|Täysi kuorma
Laatste rit vol|Dernier camion complet|Last truck full|Letzte Fahrt voll|Último viaje completo|末车满载|الرحلة الأخيرة مكتملة|Siste tur full|Viimeinen kuorma täynnä
per stuk|par pièce|per unit|pro Stück|por unidad|每件|للقطعة|per stykk|kpl
ritten|trajets|trips|Fahrten|viajes|趟|رحلات|turer|kuljetusta
rit|trajet|trip|Fahrt|viaje|趟|رحلة|tur|kuljetus
plaatsen per laag|places par couche|positions per layer|Plätze je Lage|plazas por capa|每层位置|أماكن في الطبقة|plasser per lag|paikkaa kerroksessa
fictieve lagen|couches simulées|simulated layers|angenommene Lagen|capas simuladas|模拟层数|طبقات افتراضية|simulerte lag|oletettua kerrosta
Aanvulling|Complément|Space left|Restkapazität|Capacidad restante|剩余容量|المتبقي|Ledig kapasitet|Vapaa kapasiteetti
Voorbeeld incl. 21% btw|Exemple TTC (21 %)|Example incl. 21% VAT|Beispiel inkl. 21 % MwSt.|Ejemplo con IVA del 21 %|含21%增值税示例|مثال شامل ضريبة 21٪|Eksempel inkl. 21 % mva.|Esimerkki sis. alv 21 %
Controleer aantal en maten.|Vérifiez la quantité et les dimensions.|Check quantity and dimensions.|Menge und Maße prüfen.|Compruebe cantidad y medidas.|请检查数量和尺寸。|تحقق من الكمية والأبعاد.|Kontroller antall og mål.|Tarkista määrä ja mitat.
Deze maat vraagt een apart laadplan. Vraag een offerte.|Un plan de chargement spécifique est nécessaire. Demandez un devis.|A special loading plan is needed. Request a quote.|Eigener Ladeplan nötig. Bitte Angebot anfordern.|Se necesita un plan de carga específico. Solicite presupuesto.|需单独制定装载方案，请询价。|يلزم تخطيط خاص للتحميل. اطلب عرض سعر.|Krever egen lasteplan. Be om tilbud.|Tarvitaan erillinen lastaussuunnitelma. Pyydä tarjous.
Zoekresultaten|Résultats de recherche|Search results|Suchergebnisse|Resultados de búsqueda|搜索结果|نتائج البحث|Søkeresultater|Hakutulokset
antwoorden gevonden|réponses trouvées|answers found|Antworten gefunden|respuestas encontradas|条结果|إجابات|svar funnet|vastausta löytyi
vragen over dit thema.|questions sur ce thème.|questions on this topic.|Fragen zu diesem Thema.|preguntas sobre este tema.|个相关问题|أسئلة حول هذا الموضوع|spørsmål om dette emnet.|kysymystä aiheesta.
Niets gevonden. Probeer bijvoorbeeld kist, ISPM, glas of levertermijn.|Aucun résultat. Essayez caisse, ISPM ou verre.|No results. Try case, ISPM or glass.|Keine Treffer. Versuchen Sie Kiste, ISPM oder Glas.|Sin resultados. Pruebe caja, ISPM o vidrio.|未找到结果，请尝试木箱、ISPM 或玻璃。|لا نتائج. جرّب صندوق أو زجاج أو ISPM.|Ingen treff. Prøv kasse, ISPM eller glass.|Ei tuloksia. Kokeile laatikko, ISPM tai lasi.
Demo · geen betaling|Démo · aucun paiement|Demo · no payment|Demo · keine Zahlung|Demo · sin pago|演示 · 不会付款|عرض تجريبي · بدون دفع|Demo · ingen betaling|Demo · ei maksua
Voeg uw bestanden toe en verstuur de e-mail zelf.|Ajoutez vos fichiers et envoyez vous-même le courriel.|Attach your files and send the email yourself.|Dateien anhängen und E-Mail selbst senden.|Adjunte los archivos y envíe el correo.|请附上文件并自行发送邮件。|أرفق ملفاتك وأرسل البريد بنفسك.|Legg ved filene og send e-posten selv.|Liitä tiedostot ja lähetä sähköposti itse.
Gaat er niets open?|Rien ne s’ouvre ?|Nothing opens?|Nichts öffnet sich?|¿No se abre nada?|没有打开？|لم تفتح نافذة؟|Åpnes ingenting?|Eikö mitään avaudu?
Afhalen · geen vervoer inbegrepen|Enlèvement · hors transport|Pickup · transport excluded|Abholung · ohne Transport|Recogida · sin transporte|自提 · 不含运费|استلام ذاتي دون نقل|Henting uten frakt|Nouto ilman kuljetusta
U kunt sitegegevens verwijderen via de privacyinstellingen van uw browser. Uw keuzes kunnen dan verloren gaan. Vragen? Mail naar info@palletje.be.|Vous pouvez supprimer les données du site dans les paramètres de confidentialité du navigateur. Vos préférences peuvent alors disparaître. Questions ? info@palletje.be.|You can delete site data in your browser’s privacy settings. This may erase your preferences. Questions? info@palletje.be.|Sie können Websitedaten im Datenschutzmenü Ihres Browsers löschen. Dabei können Ihre Einstellungen verloren gehen. Fragen? info@palletje.be.|Puede borrar los datos del sitio en la configuración de privacidad del navegador. Podría perder sus preferencias. ¿Dudas? info@palletje.be.|可在浏览器隐私设置中删除网站数据。您的偏好设置可能会丢失。如有疑问，请联系 info@palletje.be。|يمكن حذف بيانات الموقع من إعدادات خصوصية المتصفح. قد تفقد تفضيلاتك. للاستفسار info@palletje.be.|Du kan slette nettstedsdata i nettleserens personverninnstillinger. Valgene dine kan gå tapt. Spørsmål? info@palletje.be.|Voit poistaa sivustotiedot selaimen tietosuoja-asetuksista. Valintasi voivat kadota. Kysyttävää? info@palletje.be.
Mail de orderreferentie en, indien beschikbaar, het factuurnummer naar info@palletje.be. Vermeld welke regel u wilt laten nakijken. Deel geen betaalkaartgegevens.|Envoyez la référence de commande et, si possible, le numéro de facture à info@palletje.be. Précisez la ligne à vérifier. Ne communiquez aucune donnée de carte.|Email the order reference and invoice number if available to info@palletje.be. Specify which line to check. Never share card details.|Senden Sie die Bestellreferenz und ggf. die Rechnungsnummer an info@palletje.be. Geben Sie die zu prüfende Position an. Keine Kartendaten senden.|Envíe la referencia del pedido y, si lo tiene, el número de factura a info@palletje.be. Indique la línea que debemos revisar. No comparta datos de su tarjeta.|请将订单编号和发票号（如有）发送至 info@palletje.be。请注明需核对的项目。请勿提供银行卡信息。|أرسل مرجع الطلب ورقم الفاتورة إن توفر إلى info@palletje.be. حدد البند المراد مراجعته ولا ترسل بيانات البطاقة.|Send ordrereferanse og eventuelt fakturanummer til info@palletje.be. Oppgi linjen som skal sjekkes. Ikke del kortopplysninger.|Lähetä tilausviite ja mahdollinen laskunumero osoitteeseen info@palletje.be. Ilmoita tarkistettava rivi. Älä lähetä korttitietoja.
Vermeld uw ordernummer en leverplaats in uw bericht aan info@palletje.be. Vraag bevestiging van het geplande levermoment.|Indiquez le numéro de commande et le lieu de livraison à info@palletje.be. Demandez confirmation de l’heure de livraison prévue.|Email your order number and delivery location to info@palletje.be. Ask us to confirm the planned delivery time.|Mailen Sie Bestellnummer und Lieferort an info@palletje.be. Bitten Sie um Bestätigung des Liefertermins.|Escriba a info@palletje.be con su número de pedido y lugar de entrega. Solicite confirmación de la fecha y hora de entrega.|请将订单号和交货地点发送至 info@palletje.be，并要求确认预计交货时间。|أرسل رقم الطلب ومكان التسليم إلى info@palletje.be واطلب تأكيد موعد التسليم.|Send ordrenummer og leveringssted til info@palletje.be. Be om bekreftelse på leveringstidspunkt.|Lähetä tilausnumero ja toimituspaikka osoitteeseen info@palletje.be. Pyydä vahvistus toimitusajasta.
Pallets en kisten op maat, vanaf 1 stuk.|Palettes et caisses sur mesure, dès 1 pièce.|Custom pallets and cases, from just one unit.|Paletten und Kisten nach Maß, ab 1 Stück.|Palés y cajas a medida, desde 1 unidad.|定制托盘和木箱，1 件起订。|منصات وصناديق خشبية حسب الطلب، بدءًا من قطعة واحدة.|Paller og kasser på mål, fra ett stykk.|Mittatilauslavat ja -laatikot yhdestä kappaleesta alkaen.
Configureer uw pallet of kist, wij rekenen het voor u uit.|Configurez votre palette ou caisse, nous calculons le prix.|Design your pallet or case and we’ll calculate the price.|Konfigurieren Sie Ihre Palette oder Kiste. Wir berechnen den Preis.|Configure su palé o caja y calcularemos el precio.|配置托盘或木箱，我们为您报价。|حدّد مواصفات المنصة أو الصندوق وسنحسب السعر.|Tilpass pallen eller kassen, så beregner vi prisen.|Määritä lava tai laatikko, niin laskemme hinnan.
Voor zagerijen|Pour les scieries|For sawmills|Für Sägewerke|Para aserraderos|致锯木厂|لمناشر الخشب|For sagbruk|Sahoille
’t Palletje maakt houten pallets en kisten op maat in Wingene.|À Wingene, ’t Palletje fabrique des palettes et des caisses en bois sur mesure.|’t Palletje makes custom wooden pallets and cases in Wingene.|’t Palletje fertigt in Wingene Holzpaletten und Holzkisten nach Maß.|En Wingene, ’t Palletje fabrica palés y cajas de madera a medida.|’t Palletje 在温赫讷（Wingene）定制生产木托盘和木箱。|تصنع شركة ’t Palletje في وينغنه منصات وصناديق خشبية حسب الطلب.|’t Palletje lager trepaller og trekasser på mål i Wingene.|’t Palletje valmistaa puisia kuormalavoja ja laatikoita mittatilauksena Wingenessä.
Wilt u hout aanbieden? Mail ons de afmetingen, houtsoort, het beschikbare volume en de levermogelijkheden.|Vous proposez du bois ? Envoyez-nous par e-mail les dimensions, l’essence, le volume disponible et les modalités de livraison.|Have timber to offer? Email us the dimensions, wood species, available volume and delivery options.|Sie bieten Holz an? Mailen Sie uns Maße, Holzart, verfügbare Menge und Liefermöglichkeiten.|¿Ofrece madera? Envíenos por correo las dimensiones, la especie, el volumen disponible y las opciones de entrega.|如有木材供应，请通过电子邮件告知尺寸、树种、可供材积及交货方式。|هل لديكم أخشاب للبيع؟ أرسلوا لنا بالبريد الإلكتروني الأبعاد ونوع الخشب والحجم المتاح وخيارات التسليم.|Vil dere tilby trelast? Send oss mål, treslag, tilgjengelig volum og leveringsmuligheter på e-post.|Tarjoatteko sahatavaraa? Lähettäkää mitat, puulaji, saatavilla oleva määrä ja toimitusvaihtoehdot sähköpostitse.
Taal|Langue|Language|Sprache|Idioma|语言|اللغة|Språk|Kieli
Producten|Produits|Products|Produkte|Productos|产品|المنتجات|Produkter|Tuotteet
Diensten|Services|Services|Leistungen|Servicios|服务|الخدمات|Tjenester|Palvelut
Realisaties|Réalisations|Projects|Projekte|Proyectos|案例|المشاريع|Prosjekter|Projektit
Werkwijze|Méthode|Process|Ablauf|Proceso|流程|آلية العمل|Arbeidsmetode|Työtapa
Over ons|À propos|About us|Über uns|Quiénes somos|关于我们|من نحن|Om oss|Meistä
Regelgeving|Règles|Regulations|Vorschriften|Normativa|法规|اللوائح|Regler|Säännöt
Contact|Contact|Contact|Kontakt|Contacto|联系|التواصل|Kontakt|Yhteystiedot
Start configurator|Configurer|Start configuring|Konfigurator starten|Configurar|开始配置|ابدأ التخصيص|Start konfigurator|Aloita suunnittelu
Configurator|Configurateur|Configurator|Konfigurator|Configurador|配置器|أداة التخصيص|Konfigurator|Suunnittelutyökalu
Stap|Étape|Step|Schritt|Paso|步骤|الخطوة|Trinn|Vaihe
Wat wilt u laten maken?|Que souhaitez-vous faire fabriquer ?|What would you like us to build?|Was möchten Sie anfertigen lassen?|¿Qué desea que fabriquemos?|您想定制什么？|ماذا تريد أن نصنع لك؟|Hva skal vi lage?|Mitä haluat teettää?
Product|Produit|Product|Produkt|Producto|产品|المنتج|Produkt|Tuote
Ander product kiezen|Changer de produit|Choose another product|Anderes Produkt wählen|Elegir otro producto|选择其他产品|اختر منتجًا آخر|Velg et annet produkt|Valitse toinen tuote
Pallet|Palette|Pallet|Palette|Palé|托盘|منصة|Pall|Kuormalava
Palletten|Palettes|Pallets|Paletten|Palés|托盘|منصات|Paller|Kuormalavat
Kist|Caisse|Case|Kiste|Caja|木箱|صندوق مغلق|Kasse|Laatikko
Kisten|Caisses|Cases|Kisten|Cajas|木箱|صناديق مغلقة|Kasser|Laatikot
Krat|Caisse ajourée|Crate|Verschlag|Jaula|木条箱|صندوق مفتوح|Sprinkelkasse|Sälelaatikko
Kratten|Caisses ajourées|Crates|Verschläge|Jaulas|木条箱|صناديق مفتوحة|Sprinkelkasser|Sälelaatikot
Houten vloer of deksel|Plancher ou couvercle en bois|Wooden floor or lid|Holzboden oder Deckel|Suelo o tapa de madera|木底板或箱盖|أرضية أو غطاء خشبي|Tregulv eller lokk|Puupohja tai kansi
Op tekening|Sur plan|From a drawing|Nach Zeichnung|Según plano|按图定制|حسب الرسم|Etter tegning|Piirustuksen mukaan
Glasbok|Chevalet à verre|Glass rack|Glasgestell|Caballete para vidrio|玻璃架|حامل زجاج|Glasstativ|Lasiteline
Opzetrand|Rehausse de palette|Pallet collar|Aufsatzrahmen|Cerco para palé|托盘围板|إطار منصة|Pallekarm|Lavakaulus
Constructie op maat|Structure sur mesure|Custom structure|Sonderkonstruktion|Estructura a medida|定制结构|هيكل حسب الطلب|Spesialkonstruksjon|Mittatilausrakenne
Iets anders|Autre|Something else|Sonstiges|Otro producto|其他|منتج آخر|Noe annet|Muu tuote
Pallet met blokken|Palette à dés|Block pallet|Klotzpalette|Palé de tacos|垫块托盘|منصة بكتل|Klossepall|Palikkalava
Pallet met balken|Palette à chevrons|Stringer pallet|Balkenpalette|Palé de largueros|纵梁托盘|منصة بعوارض|Bjelkepall|Palkkilava
Kist standaard|Caisse standard|Standard case|Standardkiste|Caja estándar|标准木箱|صندوق مغلق قياسي|Standardkasse|Vakiolaatikko
Kist met balken onderkader|Caisse sur chevrons|Case on stringers|Kiste auf Balken|Caja sobre largueros|纵梁底木箱|صندوق مغلق بعوارض|Kasse på bjelker|Palkkipohjainen laatikko
Kist met palletbodem|Caisse sur palette|Pallet-base case|Kiste auf Palette|Caja sobre palé|托盘底木箱|صندوق مغلق بقاعدة منصة|Kasse med pallebunn|Lavapohjainen laatikko
Krat standaard|Caisse ajourée standard|Standard crate|Standardverschlag|Jaula estándar|标准木条箱|صندوق مفتوح قياسي|Standard sprinkelkasse|Vakiosälelaatikko
Krat met balken onderkader|Caisse ajourée sur chevrons|Crate on stringers|Verschlag auf Balken|Jaula sobre largueros|纵梁底木条箱|صندوق مفتوح بعوارض|Sprinkelkasse på bjelker|Palkkipohjainen sälelaatikko
Krat met palletbodem|Caisse ajourée sur palette|Pallet-base crate|Verschlag auf Palette|Jaula sobre palé|托盘底木条箱|صندوق مفتوح بقاعدة منصة|Sprinkelkasse med pallebunn|Lavapohjainen sälelaatikko
Houten vloer|Plancher en bois|Wooden floor|Holzboden|Suelo de madera|木底板|أرضية خشبية|Tregulv|Puupohja
Deksels / Vloeren|Couvercles / Planchers|Lids / Floors|Deckel / Böden|Tapas / Suelos|盖板 / 底板|أغطية / أرضيات|Lokk / Gulv|Kannet / Pohjat
Onderbouw|Base|Base|Unterbau|Base|底座|القاعدة|Understell|Alusta
Van welke kant kunnen de vorken erin?|De quel côté insérer les fourches ?|Which sides need fork access?|Von welchen Seiten sollen die Gabeln einfahren?|¿Por qué lados entran las horquillas?|货叉从哪侧进入？|من أي جهة تدخل شوكات الرافعة؟|Fra hvilke sider skal gaflene inn?|Miltä sivuilta trukin piikit työnnetään sisään?
Twee zijden open|Deux côtés ouverts|Two open sides|Zwei offene Seiten|Dos lados abiertos|两侧开放|جانبان مفتوحان|To åpne sider|Kaksi avointa sivua
Vier zijden open|Quatre côtés ouverts|Four open sides|Vier offene Seiten|Cuatro lados abiertos|四侧开放|أربعة جوانب مفتوحة|Fire åpne sider|Neljä avointa sivua
Kies 2-weg, met balken|2 entrées, sur chevrons|Choose two-way, with stringers|Zweiweg mit Balken wählen|2 entradas con largueros|选择双向纵梁底座|اختر مدخلين مع عوارض|Toveis med bjelker|Kaksitielava palkeilla
Kies 4-weg, met blokken|4 entrées, sur dés|Choose four-way, with blocks|Vierweg mit Klötzen wählen|4 entradas con tacos|选择四向垫块底座|اختر أربعة مداخل مع كتل|Fireveis med klosser|Nelitielava palikoilla
Kies een vlakke bodem, zonder onderbouw|Choisir un fond plat sans support|Choose a flat bottom without a raised base|Flachen Boden ohne Unterbau wählen|Elegir fondo plano sin soporte|选择无底架的平底|اختر قاعًا مسطحًا بلا قاعدة مرتفعة|Velg flat bunn uten understell|Valitse tasainen pohja ilman alustaa
Afmetingen|Dimensions|Dimensions|Maße|Dimensiones|尺寸|الأبعاد|Mål|Mitat
Afmeting|Dimensions|Dimensions|Maße|Dimensiones|尺寸|الأبعاد|Mål|Mitat
Buitenmaat|Dimensions extérieures|Outer dimensions|Außenmaße|Medidas exteriores|外尺寸|الأبعاد الخارجية|Utvendige mål|Ulkomitat
Binnenmaat|Dimensions intérieures|Inner dimensions|Innenmaße|Medidas interiores|内尺寸|الأبعاد الداخلية|Innvendige mål|Sisämitat
Goederen|Marchandise|Goods|Ware|Mercancía|货物|البضائع|Varer|Tavara
Vloer|Plancher|Floor|Boden|Suelo|底板|الأرضية|Gulv|Pohja
Lengte|Longueur|Length|Länge|Largo|长度|الطول|Lengde|Pituus
Breedte|Largeur|Width|Breite|Ancho|宽度|العرض|Bredde|Leveys
Hoogte|Hauteur|Height|Höhe|Alto|高度|الارتفاع|Høyde|Korkeus
Gewicht last|Poids de la charge|Load weight|Lastgewicht|Peso de la carga|载重|وزن الحمولة|Lastvekt|Kuorman paino
Lattype|Type de latte|Board type|Bretttyp|Tipo de listón|板条类型|نوع اللوح|Bordtype|Lautatyyppi
Tussenafstand latten|Écart entre lattes|Board spacing|Brettabstand|Separación de listones|板间距|تباعد الألواح|Bordavstand|Lautaväli
Tussenafstand vloer|Écart au sol|Floor spacing|Bodenabstand|Separación del suelo|底板间距|تباعد ألواح الأرضية|Gulvbordavstand|Pohjalautojen väli
Zwaardere uitvoering|Modèle renforcé|Heavy duty|Verstärkt|Reforzado|加固型|مقوى|Forsterket|Vahvistettu
Compatibel met transpallet|Compatible transpalette|Pallet truck compatible|Für Hubwagen geeignet|Apto para transpaleta|适用托盘车|متوافق مع عربة المنصات|For jekketralle|Haarukkavaunulle sopiva
Vloerlatten|Lattes de fond|Deck boards|Bodenbretter|Tablas de base|底板条|ألواح الأرضية|Gulvbord|Pohjalaudat
Blokken|Dés|Blocks|Klötze|Tacos|垫块|كتل|Klosser|Palikat
Poten|Pieds|Runners|Kufen|Patines|支脚|قواعد|Meier|Jalakset
Blokken per poot|Dés par pied|Blocks per runner|Klötze je Kufe|Tacos por patín|每支脚垫块数|كتل لكل قاعدة|Klosser per meie|Palikoita jalasta kohti
Balken|Chevrons|Beams|Balken|Vigas|梁|عوارض|Bjelker|Palkit
Dwarsbalken|Traverses|Crossbeams|Querbalken|Travesaños|横梁|عوارض عرضية|Tverrbjelker|Poikkipalkit
Kaderbalken|Poutres du cadre|Frame beams|Rahmenbalken|Vigas del marco|框架梁|عوارض الإطار|Rammebjelker|Runkopalkit
Dwarslatten|Lattes transversales|Cross boards|Querlatten|Listones transversales|横板|ألواح عرضية|Tverrbord|Poikkilaudat
Wandlatten|Lattes latérales|Side boards|Wandlatten|Tablas laterales|侧板|ألواح جانبية|Sidebord|Sivulaudat
Staanders|Montants|Uprights|Stützen|Montantes|立柱|قوائم|Stolper|Pystytuet
Deksel|Couvercle|Lid|Deckel|Tapa|盖板|غطاء|Lokk|Kansi
Onderlatten|Lattes inférieures|Bottom boards|Bodenlatten|Tablas inferiores|底部板条|ألواح سفلية|Bunnbord|Alalaudat
Uitvoering|Version|Build|Ausführung|Versión|规格|الطراز|Utførelse|Rakenne
Nagelpunten|Points de clouage|Nailing points|Nagelpunkte|Puntos de clavado|钉位|نقاط التسمير|Spikerpunkter|Naulauspisteet
Onderdelen|Pièces|Components|Bauteile|Componentes|部件|المكونات|Deler|Osat
tussenafstand|écart|spacing|Abstand|separación|间距|تباعد|avstand|väli
stuks|pièces|pieces|Stück|unidades|件|قطع|stk.|kpl
per zijde|par côté|per side|je Seite|por lado|每侧|لكل جانب|per side|per sivu
per lange zijde|par côté long|per long side|je Längsseite|por lado largo|每长边|لكل جانب طويل|per langside|per pitkä sivu
per kopzijde|par extrémité|per end|je Stirnseite|por extremo|每端|لكل طرف|per ende|per pääty
latten|lattes|boards|Bretter|tablas|板条|ألواح|bord|lautaa
geen|aucun|none|keine|ninguno|无|بدون|ingen|ei ole
zwaar|renforcé|heavy duty|verstärkt|reforzado|加固|مقوى|forsterket|vahvistettu
standaard|standard|standard|Standard|estándar|标准|قياسي|standard|vakio
transpallet|transpalette|pallet truck|Hubwagen|transpaleta|托盘车|عربة منصات|jekketralle|haarukkavaunu
boven|en haut|top|oben|arriba|上|أعلى|oppe|ylhäällä
onder|en bas|bottom|unten|abajo|下|أسفل|nede|alhaalla
nagels per punt|clous par point|nails per point|Nägel pro Punkt|clavos por punto|每点钉数|مسامير لكل نقطة|spiker per punkt|naulaa per piste
vloerlat|latte de fond|deck board|Bodenbrett|tabla de base|底板条|لوح أرضية|gulvbord|pohjalauta
dwarslat|traverse|cross board|Querlatte|travesaño|横板|لوح عرضي|tverrbord|poikkilauta
blok|dé|block|Klotz|taco|垫块|كتلة|kloss|palikka
ligger|longeron|stringer|Träger|larguero|纵梁|عارضة طولية|drager|kannatin
onderlat|latte inférieure|bottom board|Bodenlatte|tabla inferior|底条|لوح سفلي|bunnbord|alalauta
balk|poutre|beam|Balken|viga|梁|عارضة|bjelke|palkki
kaderbalk|poutre du cadre|frame beam|Rahmenbalken|viga del marco|框架梁|عارضة إطار|rammebjelke|runkopalkki
zijwandlat|latte latérale|side board|Seitenbrett|tabla lateral|侧板|لوح جانبي|sidebord|sivulauta
kopwandlat|latte de bout|end board|Stirnbrett|tabla de extremo|端板|لوح طرفي|endebord|päätylauta
staander|montant|upright|Stütze|montante|立柱|قائم|stolpe|pystytuki
deksellat|latte du couvercle|lid board|Deckelbrett|tabla de tapa|盖板条|لوح غطاء|lokkebord|kansilauta
dekselbalk|poutre du couvercle|lid beam|Deckelbalken|viga de tapa|盖梁|عارضة غطاء|lokkbjelke|kansipalkki
lat|latte|board|Brett|tabla|板条|لوح|bord|lauta
Opties|Options|Options|Optionen|Opciones|选项|خيارات|Valg|Valinnat
3D-weergave|Vue 3D|3D preview|3D-Ansicht|Vista 3D|三维预览|عرض ثلاثي الأبعاد|3D-visning|3D-näkymä
Bestelling|Commande|Order|Bestellung|Pedido|订单|الطلب|Bestilling|Tilaus
Aantal stuks|Quantité|Quantity|Stückzahl|Cantidad|数量|الكمية|Antall|Määrä
Opmerkingen|Remarques|Comments|Bemerkungen|Comentarios|备注|ملاحظات|Merknader|Huomautukset
Bijlage|Pièce jointe|Attachment|Anhang|Adjunto|附件|مرفق|Vedlegg|Liite
Toevoegen aan offerte|Ajouter au devis|Add to quote|Zum Angebot hinzufügen|Añadir al presupuesto|加入报价单|أضف إلى عرض السعر|Legg til i tilbudet|Lisää tarjouspyyntöön
Naar mijn offerte (|Voir mon devis (|View my quote (|Zum Angebot (|Ver presupuesto (|查看报价单 (|عرض طلبي (|Se tilbudet (|Näytä tarjouspyyntö (
toegevoegd. U kunt nog een product configureren of naar uw offerte gaan.|ajouté. Configurez un autre produit ou ouvrez le devis.|added. Configure another product or view your quote.|hinzugefügt. Weiteres Produkt konfigurieren oder Angebot ansehen.|añadido. Configure otro producto o consulte el presupuesto.|已添加。请继续配置或查看报价单。|تمت الإضافة. خصص منتجًا آخر أو اعرض الطلب.|lagt til. Tilpass et nytt produkt eller se tilbudet.|lisätty. Määritä toinen tuote tai katso tarjouspyyntöä.
Samenvatting|Résumé|Summary|Übersicht|Resumen|摘要|الملخص|Sammendrag|Yhteenveto
Offerte|Devis|Quote|Angebot|Presupuesto|报价|عرض السعر|Tilbud|Tarjous
Offerte aanvragen|Demander un devis|Request a quote|Angebot anfordern|Solicitar presupuesto|请求报价|طلب عرض سعر|Be om tilbud|Pyydä tarjous
Uw offerte-aanvraag|Votre demande de devis|Your quote request|Ihre Angebotsanfrage|Su solicitud de presupuesto|您的询价单|طلب عرض السعر|Din forespørsel|Tarjouspyyntösi
Nog een product toevoegen|Ajouter un produit|Add another product|Weiteres Produkt hinzufügen|Añadir otro producto|添加其他产品|أضف منتجًا آخر|Legg til et produkt|Lisää toinen tuote
Uw configuraties.|Vos configurations.|Your configurations.|Ihre Konfigurationen.|Sus configuraciones.|您的配置。|تكويناتك.|Dine konfigurasjoner.|Valintasi.
Pas het aantal aan of haal een regel weg. Alles wat hier staat, gaat mee in de aanvraag.|Modifiez les quantités ou supprimez des lignes. Tous les articles affichés seront inclus.|Change quantities or remove items. All listed items will be included in the request.|Mengen ändern oder Positionen entfernen. Alle angezeigten Positionen werden angefragt.|Cambie cantidades o elimine artículos. La solicitud incluirá todo lo mostrado.|可修改数量或删除项目。所列项目均包含在询价单中。|عدّل الكمية أو احذف بندًا. يشمل الطلب كل البنود المعروضة.|Endre antall eller fjern varer. Alt på listen tas med i forespørselen.|Muuta määriä tai poista rivejä. Kaikki luetellut tuotteet sisältyvät pyyntöön.
Aantal|Quantité|Quantity|Menge|Cantidad|数量|الكمية|Antall|Määrä
Verwijderen|Supprimer|Remove|Entfernen|Eliminar|移除|حذف|Fjern|Poista
Alles wissen|Tout effacer|Clear all|Alles löschen|Borrar todo|清空|حذف الكل|Fjern alt|Tyhjennä
Er staat nog niets in uw offerte.|Votre devis est vide.|Your quote is empty.|Ihr Angebot ist leer.|Su presupuesto está vacío.|报价单为空。|طلبك فارغ.|Tilbudet er tomt.|Tarjouspyyntösi on tyhjä.
Uw gegevens.|Vos coordonnées.|Your details.|Ihre Daten.|Sus datos.|您的信息。|بياناتك.|Dine opplysninger.|Yhteystietosi.
Wat we maken|Nos produits|What we make|Unsere Produkte|Qué fabricamos|我们的产品|منتجاتنا|Dette lager vi|Tuotteemme
Pallets op maat|Palettes sur mesure|Custom pallets|Paletten nach Maß|Palés a medida|定制托盘|منصات حسب الطلب|Paller på mål|Mittatilauslavat
Kisten & kratten|Caisses pleines et ajourées|Cases and crates|Kisten und Verschläge|Cajas y jaulas|木箱和木条箱|صناديق مغلقة ومفتوحة|Kasser og sprinkelkasser|Laatikot ja sälelaatikot
Glasbokken|Chevalets à verre|Glass racks|Glasgestelle|Caballetes para vidrio|玻璃架|حوامل زجاج|Glasstativer|Lasitelineet
Palletranden / opzetranden|Rehausses de palettes|Pallet collars|Aufsatzrahmen|Cercos para palés|托盘围板|إطارات منصات|Pallekarmer|Lavakaulukset
Hout en platen op maat|Bois et panneaux sur mesure|Timber and panels cut to size|Holz und Platten nach Maß|Madera y tableros a medida|定制木材及板材|أخشاب وألواح حسب الطلب|Trelast og plater på mål|Puutavara ja levyt mittojen mukaan
Constructies op maat|Structures sur mesure|Custom structures|Sonderkonstruktionen|Estructuras a medida|定制结构|هياكل حسب الطلب|Spesialkonstruksjoner|Mittatilausrakenteet
Voor glas dat niet mag breken of verschuiven.|Pour éviter les bris et les déplacements du verre.|Keeps glass from shifting or breaking.|Schützt Glas vor Bruch und Verrutschen.|Evita roturas y desplazamientos del vidrio.|防止玻璃破碎或移位。|لحماية الزجاج من الكسر والانزلاق.|Hindrer at glass knuser eller forskyves.|Estää lasin rikkoutumisen ja liikkumisen.
Standaard of op maat, om te stapelen en te stockeren.|Standard ou sur mesure pour empiler et stocker.|Standard or custom sizes for stacking and storage.|Standard oder nach Maß zum Stapeln und Lagern.|Estándar o a medida para apilar y almacenar.|标准或定制尺寸，便于堆叠和存储。|قياسي أو حسب الطلب للتكديس والتخزين.|Standard eller på mål for stabling og lagring.|Vakio- tai erikoiskoko pinoamiseen ja varastointiin.
Skids, transportwiegen, machineverpakking en meer.|Patins, berceaux de transport, emballages de machines et plus.|Skids, transport cradles, machinery packaging and more.|Kufen, Transportgestelle, Maschinenverpackungen und mehr.|Patines, cunas de transporte, embalajes de maquinaria y más.|滑撬、运输托架和机械包装等。|قواعد وحوامل نقل وتغليف آلات وغيرها.|Meier, transportvugger, maskinemballasje og mer.|Jalakset, kuljetustuet, konepakkaukset ja muuta.
Beschrijf wat u nodig hebt. Foto, schets of tekening volstaat.|Décrivez votre besoin. Une photo, un croquis ou un plan suffit.|Describe your needs. A photo, sketch or drawing is enough.|Beschreiben Sie Ihren Bedarf. Foto, Skizze oder Zeichnung genügt.|Describa sus necesidades. Basta una foto, un boceto o un plano.|请说明需求，提供照片、草图或图纸即可。|صف احتياجك. تكفي صورة أو رسم أو مخطط.|Beskriv behovet. Et bilde, en skisse eller en tegning er nok.|Kerro tarpeestasi. Kuva, luonnos tai piirustus riittää.
Werkelijke tussenafstand|Écart réel|Actual spacing|Tatsächlicher Abstand|Separación real|实际间距|التباعد الفعلي|Faktisk avstand|Todellinen väli
staanders en deksel inbegrepen|montants et couvercle compris|uprights and lid included|inklusive Stützen und Deckel|incluye montantes y tapa|含立柱和盖板|بما في ذلك القوائم والغطاء|inkludert stolper og lokk|pystytuet ja kansi mukana
Bodem met|Base sur|Base with|Boden mit|Base con|底座配|قاعدة مع|Bunn med|Pohja ja
2-weg|2 entrées|two-way|Zweiweg|2 entradas|双向|مدخلين|toveis|kaksitie
4-weg|4 entrées|four-way|Vierweg|4 entradas|四向|أربعة مداخل|fireveis|nelitie
pallet|palette|pallet|Palette|palé|托盘|للمنصة|pall|lava
De onderbouw bepaalt dit — achteraf wijzigen kan niet.|Le choix de la base est définitif.|The base determines access and cannot be changed later.|Der Unterbau bestimmt den Zugang und lässt sich später nicht ändern.|La base determina el acceso y no se puede cambiar después.|底座决定进叉方向，之后无法更改。|تحدد القاعدة اتجاه الدخول ولا يمكن تغييرها لاحقًا.|Understellet avgjør dette og kan ikke endres senere.|Alusta määrittää suunnan, eikä sitä voi muuttaa myöhemmin.
Geen heftruck of transpallet nodig?|Pas de chariot ni de transpalette ?|No forklift or pallet truck needed?|Kein Stapler oder Hubwagen nötig?|¿Sin carretilla ni transpaleta?|无需叉车或托盘车？|لا تحتاج إلى رافعة أو عربة منصات؟|Trenger du ikke truck eller jekketralle?|Et tarvitse trukkia tai haarukkavaunua?
Kies hieronder wat u wilt laten maken. Daarna vult u de afmetingen en het gewicht in, en ziet u het resultaat meteen in 3D.|Choisissez un produit, puis indiquez dimensions et poids pour la vue 3D.|Choose a product and enter dimensions and weight for a 3D preview.|Produkt wählen und Maße und Gewicht für die 3D-Ansicht eingeben.|Elija un producto e indique medidas y peso para verlo en 3D.|选择产品，输入尺寸和重量，即可查看三维预览。|اختر المنتج وأدخل الأبعاد والوزن للمعاينة ثلاثية الأبعاد.|Velg produkt og oppgi mål og vekt for 3D-visning.|Valitse tuote ja syötä mitat ja paino 3D-esikatselua varten.
Kies het product. Pallets, kisten, kratten en vloeren stelt u hier zelf samen en ziet u meteen in 3D. De rest rekenen wij uit op basis van uw tekening.|Configurez palettes, caisses, caisses ajourées et planchers en 3D. Pour le reste, envoyez un plan.|Configure pallets, cases, crates and floors in 3D. For other products, send us a drawing.|Paletten, Kisten, Verschläge und Böden in 3D konfigurieren. Für andere Produkte senden Sie uns eine Zeichnung.|Configure palés, cajas, jaulas y suelos en 3D. Para otros productos, envíe un plano.|托盘、木箱、木条箱和底板可在线三维配置。其他产品请提供图纸。|خصّص المنصات والصناديق والأرضيات ثلاثية الأبعاد. أرسل رسماً للمنتجات الأخرى.|Tilpass paller, kasser, sprinkelkasser og gulv i 3D. Send tegning for andre produkter.|Suunnittele lavat, laatikot, sälelaatikot ja pohjat 3D-näkymässä. Lähetä muista tuotteista piirustus.
Elke maat en elke belasting, met balken of met blokken.|Toutes dimensions et charges, avec chevrons ou dés.|Any size and load, with stringers or blocks.|Alle Maße und Lasten, mit Balken oder Klötzen.|Cualquier medida y carga, con largueros o tacos.|任意尺寸和载荷，可选纵梁或垫块。|لكل المقاسات والأحمال، مع عوارض أو كتل.|Alle mål og laster, med bjelker eller klosser.|Kaikki mitat ja kuormat, palkeilla tai palikoilla.
Gesloten wanden: beschermt tegen stof, vocht en zicht.|Parois fermées contre la poussière, l’humidité et les regards.|Solid sides keep out dust, moisture and prying eyes.|Geschlossene Wände schützen vor Staub, Feuchtigkeit und Blicken.|Paredes cerradas contra polvo, humedad y miradas.|封闭箱壁，防尘、防潮、遮挡视线。|جوانب مغلقة للحماية من الغبار والرطوبة وحجب الرؤية.|Tette vegger beskytter mot støv, fukt og innsyn.|Umpiseinät suojaavat pölyltä, kosteudelta ja katseilta.
Open wanden met tussenruimte: lichter, en laat lucht door.|Parois ajourées, légères et aérées.|Slatted sides reduce weight and allow ventilation.|Offene Seiten für weniger Gewicht und gute Belüftung.|Paredes abiertas, ligeras y ventiladas.|镂空侧壁，轻便透气。|جوانب متباعدة لوزن أخف وتهوية أفضل.|Åpne sider gir lavere vekt og god lufting.|Avoimet sivut keventävät ja päästävät ilman läpi.
Latten op een frame, in de maat die u opgeeft.|Lattes sur cadre à vos dimensions.|Boards on a frame built to your dimensions.|Latten auf einem Rahmen nach Maß.|Listones sobre un marco a medida.|按尺寸定制框架和板条。|ألواح على إطار حسب مقاساتك.|Bord på ramme etter dine mål.|Laudat mittojesi mukaan tehdyllä rungolla.
`;
for (const line of rows.trim().split('\n')) {
  const values = line.split('|');
  dictionary.set(values[0], values);
}
dictionary.set('Voor zagerijen | ’t Palletje', dictionary.get('Voor zagerijen').map(x => x + ' | ’t Palletje'));
dictionary.set('poten', dictionary.get('Poten'));
const terms = /per lange zijde|per kopzijde|per zijde|nagels per punt|[a-zA-Z]+/g;
const original = new WeakMap();
const attributes = new WeakMap();
const nativeTitle = document.title;
const loaded = new Map();
const version = '20261231e';
function loadLanguage(code) {
  if (code === 'nl' || loaded.has(code)) return;
  const slot = codes.indexOf(code);
  const request = fetch('/assets/i18n/'+code+'.json?v='+version)
    .then(res => { if (!res.ok) throw Error(res.status); return res.json(); })
    .then(entries => {
      for (const [source, value] of Object.entries(entries)) {
        if (typeof value !== 'string' || !value.trim()) continue;
        const row = dictionary.get(source) || [source];
        row[slot] = value;
        dictionary.set(source, row);
      }
      if (index === slot) {
        const obs = document.documentElement;
        obs.dispatchEvent(new Event('translations-ready'));
      }
    }).catch(err => {loaded.delete(code); console.warn('Translations',code,err);});
  loaded.set(code,request);
}
function translateAttributes(el) {
  if(el.closest('#talen,#vraag-mikey,#mikey-chat,[contenteditable]')) return;
  const saved = attributes.get(el) || {};
  for (const name of ['title','alt','placeholder','aria-label']) {
    const current = el.getAttribute(name);
    if (!current) continue;
    const prev = saved[name];
    const raw = prev && current === prev.output ? prev.raw : current;
    const output = tr(raw);
    if (output !== current) el.setAttribute(name,output);
    saved[name]={raw,output};
  }
  attributes.set(el,saved);
}
const $ = s => document.querySelector(s);
let index;
const tr = key => dictionary.get(key)?.[index] ?? key;

function liveText(s) {
  let m;
  if ((m=s.match(/^(\d+) stuks(?: · (.+))?$/))) return m[1]+' '+tr('stuks')+(m[2]?' · '+tr(m[2]):'');
  if ((m=s.match(/^(.+) per stuk$/))) return m[1]+' '+tr('per stuk');
  if ((m=s.match(/^(\d+) (rit|ritten) · (.+)$/))) return m[1]+' '+tr(m[2])+' · '+m[3];
  if ((m=s.match(/^Voorbeeld voor (\d+) × (\d+) mm · (\d+) plaatsen per laag × 18 fictieve lagen = (\d+) per rit\. (?:Nog (\d+) stuks.*|De laatste rit.*)$/)))
    return m[1]+' × '+m[2]+' mm · '+m[3]+' '+tr('plaatsen per laag')+' × 18 '+tr('fictieve lagen')+' = '+m[4]+' / '+tr('rit')+'. '+tr('Aanvulling')+' +'+(m[5]||0);
  if (s.startsWith('Voorbeeld incl. 21% btw · ')) return tr('Voorbeeld incl. 21% btw')+' · '+s.split(' · ')[1];
  if ((m=s.match(/^Voorbeeld · (.+?) · (.+?) incl\. btw\./))) return tr('Demo · geen betaling')+' · '+tr(m[1])+' · '+tr('Voorbeeld incl. 21% btw')+' · '+m[2];
  if ((m=s.match(/^(\d+) (antwoord gevonden|antwoorden gevonden|vragen over dit thema\.)$/))) return m[1]+' '+tr(m[2]==='antwoord gevonden'?'antwoorden gevonden':m[2]);
  if (s.startsWith('Uw aanvraag staat klaar in uw e-mailprogramma.')) return tr('Voeg uw bestanden toe en verstuur de e-mail zelf.')+' '+tr('Gaat er niets open?')+' info@palletje.be · +32 499 19 68 02';
  return null;
}
window.palletText = tr;
function translated(s, el) {
  if (s === 'Wij bouwen uw oplossing.' && el.matches('.hero h1')) s = headline;
  if (!index) return s;
  const live=liveText(s);
  if(live)return live;
  if (dictionary.has(s)) return tr(s);
  if (el.id === 'gapNote' && !el.classList.contains('fout'))
    return s.replace(/Binnenmaat|buitenmaat|staanders en deksel inbegrepen|latten|Werkelijke tussenafstand|lattype/g,
      term => tr(({buitenmaat:'Buitenmaat',lattype:'Lattype'})[term] || term));
  if (el.matches('dd')) return s.replace(terms, tr);
  if (el.id === 'toegevoegdMelding') return s.replace(/^(\d+ × )(.+?) (toegevoegd\..*)$/, (_,n,p,m) => n + tr(p) + ' ' + tr(m));
  if (el.id === 'obStap') return s.replace(/^(\w+) op maat · onderbouw$/, (_,p) => tr(p) + ' · ' + tr('Onderbouw'));
  if (s.startsWith('Stap ')) return s.replace('Stap', tr('Stap')).replace(' van ', ' / ');
  if (s === 'Uw offerte-aanvraag.') return tr(s.slice(0,-1)) + '.';
  if (el.matches('.offerteregel-bijlage')) return s.replace(/^Bijlage:/, tr('Bijlage') + ':');
  return s;
}

function renderText(node) {
  const el = node.parentElement;
  // De verborgen bron wordt door app.js als invoer voor de offerte gelezen.
  if (!el || el.closest('script,style,textarea,pre,code,#cncBlok #sheetWrap,#samenvattingBlok[hidden],.offerteregel-opmerking,#talen,#vraag-mikey,#mikey-chat,[contenteditable]')) return;
  const prev = original.get(node);
  const raw = prev && node.data === prev.output ? prev.raw : node.data;
  const key = raw.trim();
  if (!key) return;
  const output = raw.replace(key, () => translated(key, el));
  if (output !== node.data) {
    original.set(node, {raw, output});
    node.data = output;
  }
}
function localized(url, code) {
  const u = new URL(url, location.href);
  u.searchParams.set('lang',code);
  return u.href;
}
function render(root) {
  if (root.nodeType === 3) return renderText(root);
  if (root.nodeType !== 1) return;
  translateAttributes(root);
  root.querySelectorAll('[title],[alt],[placeholder],[aria-label]').forEach(translateAttributes);
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) renderText(walk.currentNode);
  const update = a => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || a.closest('#talen') || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.origin === location.origin && /^(https?|file):$/.test(u.protocol) && /\/$|\.html?$/.test(u.pathname))
      a.href = localized(u, codes[index]);
  };
  if (root.matches('a[href]')) update(root);
  root.querySelectorAll('a[href]').forEach(update);
  root.querySelectorAll('optgroup').forEach(g => {
    if (!original.has(g)) original.set(g,g.label);
    g.label = tr(original.get(g));
  });
}
function start() {
  if ($('#talen')) return;
  const nav = document.createElement('nav');
  nav.id = 'talen';
  const css = document.createElement('style');
  css.textContent = `#talen{display:flex;flex-wrap:wrap;justify-content:center;gap:3px;padding:4px;background:#102e48}
#talen a{font:600 14px/34px system-ui;color:white;min-width:34px;text-align:center;border-radius:4px;text-decoration:none}
#talen a:is(:hover,:focus-visible,[aria-current]){background:white;color:#102e48;text-decoration:underline}
#zagerijen{margin:2rem auto;padding:clamp(1rem,4vw,3rem);background:#eff5f5;color:#102e48;max-width:70rem;line-height:1.6}
#zagerijen p{max-width:68ch;margin:.75em 0}#zagerijen a{color:inherit;text-decoration:underline}
html[dir=rtl] :is(input[type=number],input[type=email],a[href^="tel:"],.offerteregel-maat){direction:ltr;unicode-bidi:isolate}
@media print{#talen{display:none}}`;
  document.head.append(css);
  const anchor = $('.topstrip') || $('header');
  if (anchor) anchor.before(nav); else document.body.prepend(nav);
  const home = $('body[data-pagina=home] main') || $('.hero')?.closest('main');
  if (home && !$('#zagerijen')) {
    const section = document.createElement('section');
    section.id = 'zagerijen';
    section.className = 'wrap';
    section.innerHTML = '<h2>Voor zagerijen</h2><p>’t Palletje maakt houten pallets en kisten op maat in Wingene.</p><p>Wilt u hout aanbieden? Mail ons de afmetingen, houtsoort, het beschikbare volume en de levermogelijkheden.</p><a dir="ltr" href="mailto:info@palletje.be">info@palletje.be</a>';
    home.append(section);
  }
  const observer = new MutationObserver(records => {
    observer.disconnect();
    for (const r of records) {
      if (r.type === 'attributes') translateAttributes(r.target);
      else if (r.type === 'characterData') renderText(r.target);
      else for (const n of r.addedNodes) if (n.isConnected) render(n);
    }
    observe();
  });
  const observe = () => observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributeFilter:['alt','title','placeholder','aria-label']});
  function refresh() {
    observer.disconnect();
    document.title = tr(nativeTitle);
    render(document.body);
    observe();
  }
  document.documentElement.addEventListener('translations-ready',refresh);
  function apply() {
    observer.disconnect();
    const code = new URL(location.href).searchParams.get('lang')?.toLowerCase() || ({'/nb/':'nb','/fi/':'fi'})[location.pathname];
    index = Math.max(0,codes.indexOf(code));
    loadLanguage(codes[index]);
    document.title = tr(nativeTitle);
    document.documentElement.lang = codes[index];
    delete document.documentElement.dataset.translated;
    const active = codes[index];
    if (loaded.has(active)) loaded.get(active).then(() => {
      if (codes[index] === active && loaded.has(active)) document.documentElement.dataset.translated = active;
    });
    document.documentElement.dir = codes[index] === 'ar' ? 'rtl' : 'ltr';
    nav.setAttribute('aria-label',tr('Taal'));
    nav.replaceChildren(...codes.map((lang,i) => {
      const a = document.createElement('a');
      a.href = localized(location.href,lang);
      a.lang = a.hreflang = lang;
      a.title = names[i];
      a.setAttribute('aria-label',names[i]);
      a.textContent = lang.toUpperCase();
      if (index === i) a.setAttribute('aria-current','page');
      return a;
    }));
    render(document.body);
    observe();
  }
  nav.addEventListener('click',e => {
    const a = e.target.closest('a');
    if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    // De glasbok- en houtmodules initialiseren hun eigen tabel op basis van de URL.
    if (document.querySelector('.racklist,.board')) return;
    try { history.pushState(history.state,'',a.href); } catch { return; }
    e.preventDefault();
    apply();
    nav.querySelector('[aria-current]').focus({preventScroll:true});
  });
  window.addEventListener('popstate',apply);
  window.addEventListener('hashchange',apply);
  apply();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',start);
else start();
})();
