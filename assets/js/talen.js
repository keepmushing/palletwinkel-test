// Plaats na de sitescripts. Alleen de URL onthoudt de taal.
(() => {
'use strict';
const codes = 'nl fr en de es zh ar nb fi'.split(' ');
const names = 'Nederlands|Français|English|Deutsch|Español|中文|العربية|Norsk bokmål|Suomi'.split('|');
const headline = 'Pallets en kisten op maat, vanaf 1 stuk.';
const dictionary = new Map();
const rows = `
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
dictionary.set('poten', dictionary.get('Poten'));
const terms = /per lange zijde|per kopzijde|per zijde|nagels per punt|[a-zA-Z]+/g;
const original = new WeakMap();
const $ = s => document.querySelector(s);
let index;
const tr = key => dictionary.get(key)?.[index] ?? key;

function translated(s, el) {
  if (s === 'Wij bouwen uw oplossing.' && el.matches('.hero h1')) s = headline;
  if (!index) return s;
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
  if (!el || el.closest('script,style,textarea,pre,code,#cncBlok,#samenvattingBlok[hidden],.offerteregel-opmerking,#talen,[contenteditable]')) return;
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
      if (r.type === 'characterData') renderText(r.target);
      else for (const n of r.addedNodes) if (n.isConnected) render(n);
    }
    observe();
  });
  const observe = () => observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  function apply() {
    observer.disconnect();
    const code = new URL(location.href).searchParams.get('lang')?.toLowerCase() || ({'/nb/':'nb','/fi/':'fi'})[location.pathname];
    index = Math.max(0,codes.indexOf(code));
    document.documentElement.lang = codes[index];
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
