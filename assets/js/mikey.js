function rackEstimate(size,q,lang){
 const row={"1000x800x2200":[70.9428808,60.5],"2120x800x2200":[86.48876720000001,60.5],"2500x800x2200":[98.98822853333334,60.5],"2700x500x1300":[153.12246693333333,18.15],"2400x600x1341":[78.78309999999999,10.5875]}[size.join('x')];
 if(!row||!Number.isInteger(q)||q<1||q>9999)return null;
 const unit=Math.round(100*(row[0]+row[1]/q));
 const label={nl:'Raming excl. btw en vervoer',en:'Estimate excl. VAT and transport',fr:'Estimation hors TVA et transport',de:'Schätzung ohne MwSt. und Versand',es:'Estimación sin IVA ni transporte',zh:'估价（不含增值税及运费）',ar:'تقدير بدون الضريبة والنقل',nb:'Anslag uten mva. og frakt',fi:'Arvio ilman alv:tä ja kuljetusta'};
 const money=c=>(c/100).toLocaleString(lang,{style:'currency',currency:'EUR'});
 return {total:unit*q,text:(label[lang]||label.nl)+' · '+money(unit)+(q>1?' × '+q+' = '+money(unit*q):'')};
}
(()=>{
const shop={
 nl:['Bestellen','Controleer je bestelling','Proef · Er wordt niets besteld of betaald.','Per stuk','Totaal excl. btw','Terug','Prijsdemo · fictieve bedragen','Excl. vervoer en opties','Aantal'],
 fr:['Commander','Vérifiez votre commande','Démo · Aucune commande ni paiement.','Prix unitaire','Total HT','Retour','Prix fictifs','Hors transport et options','Quantité'],
 en:['Order','Review your order','Demo · No order or payment.','Unit price','Total excl. VAT','Back','Demo prices · fictional','Excludes transport and options','Quantity'],
 de:['Bestellen','Bestellung prüfen','Demo · Keine Bestellung oder Zahlung.','Stückpreis','Gesamt ohne MwSt.','Zurück','Fiktive Preise','Ohne Versand und Optionen','Menge'],
 es:['Pedir','Revise su pedido','Demo · Sin pedido ni pago.','Precio unitario','Total sin IVA','Volver','Precios ficticios','Sin transporte ni opciones','Cantidad'],
 zh:['下单','核对订单','演示 · 不会下单或付款。','单价','税前合计','返回','模拟价格','不含运费和选项','数量'],
 ar:['اطلب','راجع طلبك','تجربة دون طلب أو دفع','سعر الوحدة','الإجمالي دون ضريبة','رجوع','أسعار افتراضية','دون النقل والخيارات','الكمية'],
 nb:['Bestill','Se over bestillingen','Demo · Ingen bestilling eller betaling.','Enhetspris','Totalt ekskl. mva.','Tilbake','Fiktive priser','Uten frakt og tillegg','Antall'],
 fi:['Tilaa','Tarkista tilaus','Demo · Ei tilausta tai maksua.','Yksikköhinta','Yhteensä ilman alv:tä','Takaisin','Esimerkkihinnat','Ei sisällä kuljetusta eikä lisävalintoja','Määrä']
};
const data={
 "nl": [
  "Vraag het Mickey Marnix",
  "Chat met Mickey",
  "Digitale assistent van 't Palletje",
  "Sluiten",
  "Gesprek",
  "Veelgestelde vragen",
  "Stel uw vraag…",
  "Vraag",
  "Lokale proef · Deel geen privégegevens. Sluiten wist het gesprek.",
  "Dag, ik ben Mickey. Ik help u kiezen tussen pallets, kisten en kratten. Waarmee kan ik u helpen?",
  "Offerte",
  "Pallet of kist?",
  "Maten",
  "Levering",
  "Export",
  "Contact",
  "Vraag met privégegevens verborgen",
  "Ik beantwoord alleen algemene productvragen. Ik kan geen dossiers bekijken of wijzigen.",
  "Voor een offerte mailt u het product, de maten in mm, het gewicht, het aantal en de bestemming. Ik geef geen bindende prijzen of kortingen.",
  "Een pallet ondersteunt uw product van onderen. Een krat beschermt ook de zijkanten. Een kist sluit het product in. Laat draagvermogen en uitvoering controleren.",
  "Geef lengte × breedte × hoogte in mm. Vermeld of het om product-, binnen- of buitenmaten gaat. Tel uitstekende delen mee.",
  "Geef bestemming, gewenste datum en losmogelijkheden door. Wacht op bevestiging van tijdstip en afhaaladres.",
  "Geef bestemmingsland, gebruik en gewenste documenten door. We bekijken de vereisten per zending.",
  "Bereikbaar op werkdagen van 8 tot 17 uur. Bezoek op afspraak.",
  "Vraag eerst of uw partij in aanmerking komt. Mail type, aantal, staat en ophaalplaats.",
  "Buitenmaat",
  "Binnenmaat",
  "Gesloten kist",
  "Proefprijs · fictief",
  "Wanden",
  "Bodem en deksel",
  "Afhaling · excl. btw en vervoer",
  "Kies",
  "Gewicht inhoud (kg)",
  "Aantal",
  "Pas voorstel aan",
  "Geen HT · draagvermogen te controleren",
  "Totaal",
  "Open e-mailconcept",
  "Schets"
 ],
 "es": [
  "Pregunta a Mickey Marnix",
  "Chat con Mickey",
  "Asistente virtual de 't Palletje",
  "Cerrar",
  "Conversación",
  "Preguntas frecuentes",
  "Escribe tu pregunta…",
  "Enviar",
  "Prueba local · No compartas datos privados. Al cerrar se borra el chat.",
  "Hola, soy Mickey. Te ayudo a elegir entre palés, cajas y jaulas de madera. ¿Qué necesitas?",
  "Presupuesto",
  "¿Palé o caja?",
  "Medidas",
  "Entrega",
  "Exportación",
  "Contacto",
  "Pregunta con datos privados oculta",
  "Solo respondo a preguntas generales sobre productos. No puedo consultar ni modificar expedientes.",
  "Para pedir un presupuesto, envía por correo el producto, las medidas en mm, el peso, la cantidad y el destino. No doy precios vinculantes ni descuentos.",
  "Un palé sostiene la carga por debajo. Una jaula también protege los lados. Una caja cerrada envuelve el producto. Hay que verificar la capacidad de carga y el diseño.",
  "Indica largo × ancho × alto en mm. Aclara si son medidas del producto, interiores o exteriores. Incluye las partes que sobresalen.",
  "Indica destino, fecha deseada y medios de descarga. Espera la confirmación de la hora y la dirección de recogida.",
  "Indica país de destino, uso y documentos necesarios. Revisamos los requisitos de cada envío.",
  "Atendemos los días laborables de 8 a 17 h. Visitas con cita previa.",
  "Consulta primero si aceptamos el lote. Envía por correo el tipo, la cantidad, el estado y el lugar de recogida.",
  "Medidas exteriores",
  "Medidas interiores",
  "Caja cerrada",
  "Precio ficticio de prueba",
  "Paredes",
  "Base y tapa",
  "Recogida · sin IVA ni transporte",
  "Elegir",
  "Peso del contenido (kg)",
  "Cantidad",
  "Ajustar propuesta",
  "Sin HT · capacidad por verificar",
  "Total",
  "Abrir borrador de correo",
  "Esquema"
 ],
 "zh": [
  "问问 Mickey Marnix",
  "与 Mickey 聊天",
  "'t Palletje 智能助手",
  "关闭",
  "对话",
  "常见问题",
  "请输入您的问题…",
  "发送",
  "本地试用 · 请勿提供隐私或机密信息。关闭后对话将被清除。",
  "您好，我是 Mickey。我可以帮您选择托盘、封闭式木箱或木条箱。您需要什么帮助？",
  "询价",
  "托盘还是木箱？",
  "尺寸",
  "配送",
  "出口",
  "联系我们",
  "含有隐私信息的问题已隐藏",
  "我只能回答一般产品问题，无法查看或修改客户资料。",
  "请将产品名称、尺寸（毫米）、重量、数量和目的地发至下方邮箱以获取报价。我无法提供有约束力的价格或折扣。",
  "托盘从底部支撑货物，木条箱还可保护侧面，封闭式木箱则将产品包围起来。承载能力和结构需由技术人员确认。",
  "请用毫米注明长 × 宽 × 高，并说明是产品尺寸、包装内尺寸还是外尺寸。请将突出部分计算在内。",
  "请提供目的地、期望日期和卸货条件。请等待我们确认时间和提货地址。",
  "请告知目的国、包装用途和所需文件。每批货物的要求均需单独核实。",
  "工作日比利时时间 8 点至 17 点可联系我们。来访请预约。",
  "请先确认我们是否接收这批托盘。请通过邮件提供类型、数量、状况和提货地点。",
  "外尺寸",
  "内尺寸",
  "封闭式木箱",
  "模拟价格，仅供测试",
  "侧板",
  "底板和盖板",
  "自提 · 不含增值税及运费",
  "选择",
  "货物重量（千克）",
  "数量",
  "调整方案",
  "不含热处理 · 承载能力待确认",
  "合计",
  "打开邮件草稿",
  "示意图"
 ],
 "en": [
  "Ask Mickey Marnix",
  "Chat with Mickey",
  "Digital assistant at 't Palletje",
  "Close",
  "Conversation",
  "Frequently asked questions",
  "Ask a question…",
  "Send",
  "Local demo · Keep private information out of chat. Closing clears the chat.",
  "Hi, I’m Mickey. I can help you choose between pallets, cases and crates. What do you need?",
  "Quote",
  "Pallet or case?",
  "Dimensions",
  "Delivery",
  "Export",
  "Contact",
  "Question containing private data hidden",
  "I only answer general product questions. I can’t view or change records.",
  "For a quote, email the product, dimensions in mm, weight, quantity and destination. I can’t offer binding prices or discounts.",
  "A pallet supports the load from below. A crate adds side protection. A closed case encloses the product. Load capacity and design need technical review.",
  "Give length × width × height in mm. Specify product, internal or external dimensions. Include protruding parts.",
  "Tell us the destination, preferred date and unloading options. Wait for confirmation of the time and pickup address.",
  "Tell us the country of destination, intended use and documents needed. We check requirements per shipment.",
  "Weekdays from 8 am to 5 pm Belgian time. Visits by appointment.",
  "Check first whether we can accept your batch. Email the type, quantity, condition and pickup location.",
  "External dimensions",
  "Internal dimensions",
  "Closed case",
  "Fictional demo price",
  "Walls",
  "Base and lid",
  "Pickup · VAT and transport excluded",
  "Select",
  "Contents weight (kg)",
  "Quantity",
  "Adjust proposal",
  "No HT · load capacity to be checked",
  "Total",
  "Open email draft",
  "Illustration"
 ],
 "fr": [
  "Demander à Mickey Marnix",
  "Discuter avec Mickey",
  "Assistant virtuel de 't Palletje",
  "Fermer",
  "Conversation",
  "Questions fréquentes",
  "Posez votre question…",
  "Envoyer",
  "Essai local · Ne partagez rien de confidentiel. La fermeture efface la conversation.",
  "Bonjour, je suis Mickey. Je vous aide à choisir entre palettes, caisses et caisses à claire-voie. Que cherchez-vous ?",
  "Devis",
  "Palette ou caisse ?",
  "Dimensions",
  "Livraison",
  "Exportation",
  "Contact",
  "Question contenant des données privées masquée",
  "Je réponds uniquement aux questions générales sur les produits. Je ne peux ni consulter ni modifier les dossiers.",
  "Pour un devis, envoyez par e-mail le produit, ses dimensions en mm, le poids, la quantité et la destination. Je ne propose ni prix ferme ni remise.",
  "Une palette soutient la charge par le bas. Une caisse à claire-voie protège aussi les côtés. Une caisse fermée enveloppe le produit. La charge admissible et la conception doivent être vérifiées.",
  "Précisez longueur × largeur × hauteur en mm. Indiquez si ce sont les dimensions du produit, intérieures ou extérieures. Incluez les parties saillantes.",
  "Précisez la destination, la date souhaitée et les moyens de déchargement. Attendez la confirmation de l’heure et de l’adresse d’enlèvement.",
  "Précisez le pays de destination, l’usage et les documents requis. Chaque envoi exige une vérification.",
  "En semaine de 8 h à 17 h. Visites sur rendez-vous.",
  "Vérifiez d’abord si nous acceptons ce lot. Précisez par e-mail le type, la quantité, l’état et le lieu d’enlèvement.",
  "Dimensions extérieures",
  "Dimensions intérieures",
  "Caisse fermée",
  "Prix fictif de démonstration",
  "Parois",
  "Fond et couvercle",
  "Enlèvement · hors TVA et transport",
  "Choisir",
  "Poids du contenu (kg)",
  "Quantité",
  "Adapter la proposition",
  "Sans traitement HT · charge à vérifier",
  "Total",
  "Ouvrir un brouillon d’e-mail",
  "Illustration"
 ],
 "de": [
  "Mickey Marnix fragen",
  "Chat mit Mickey",
  "Digitaler Assistent von 't Palletje",
  "Schließen",
  "Gespräch",
  "Häufige Fragen",
  "Ihre Frage…",
  "Senden",
  "Lokaler Test · Keine vertraulichen Daten eingeben. Beim Schließen wird der Chat gelöscht.",
  "Hallo, ich bin Mickey. Ich helfe Ihnen bei der Wahl zwischen Paletten, Kisten und Verschlägen. Was brauchen Sie?",
  "Angebot",
  "Palette oder Kiste?",
  "Maße",
  "Lieferung",
  "Export",
  "Kontakt",
  "Frage mit privaten Daten ausgeblendet",
  "Ich beantworte nur allgemeine Produktfragen und kann keine Kundendaten einsehen oder ändern.",
  "Für ein Angebot senden Sie Produkt, Maße in mm, Gewicht, Menge und Zielort per E-Mail. Ich nenne keine verbindlichen Preise oder Rabatte.",
  "Eine Palette trägt die Last von unten. Ein Verschlag schützt auch die Seiten. Eine geschlossene Kiste umschließt das Produkt. Tragfähigkeit und Ausführung müssen geprüft werden.",
  "Bitte Länge × Breite × Höhe in mm angeben. Sind es Produkt-, Innen- oder Außenmaße? Überstände mitrechnen.",
  "Bitte Zielort, Wunschtermin und Entlademöglichkeiten angeben. Warten Sie auf die Bestätigung von Uhrzeit und Abholadresse.",
  "Bitte Zielland, Verwendung und benötigte Dokumente angeben. Die Anforderungen werden je Sendung geprüft.",
  "Montag bis Freitag von 8 bis 17 Uhr. Besuch nach Vereinbarung.",
  "Fragen Sie zuerst, ob wir die Ware annehmen. Bitte Art, Menge, Zustand und Abholort per E-Mail angeben.",
  "Außenmaße",
  "Innenmaße",
  "Geschlossene Kiste",
  "Fiktiver Testpreis",
  "Wände",
  "Boden und Deckel",
  "Abholung · zzgl. MwSt. und Transport",
  "Wählen",
  "Inhaltsgewicht (kg)",
  "Anzahl",
  "Vorschlag anpassen",
  "Ohne HT · Tragfähigkeit zu prüfen",
  "Gesamt",
  "E-Mail-Entwurf öffnen",
  "Skizze"
 ],
 "ar": [
  "اسأل ميكي مارنيكس",
  "محادثة مع ميكي",
  "مساعد رقمي لدى ‎'t Palletje‎",
  "إغلاق",
  "المحادثة",
  "الأسئلة الشائعة",
  "اكتب سؤالك…",
  "إرسال",
  "تجربة محلية · لا تشارك بيانات خاصة. تُحذف المحادثة عند الإغلاق.",
  "مرحبًا، أنا ميكي. أساعدك في الاختيار بين المنصات والصناديق الخشبية المغلقة والمفتوحة. كيف أساعدك؟",
  "عرض سعر",
  "منصة أم صندوق؟",
  "الأبعاد",
  "التوصيل",
  "التصدير",
  "اتصل بنا",
  "أُخفي السؤال لاحتوائه على بيانات خاصة",
  "أجيب فقط عن الأسئلة العامة حول المنتجات. لا يمكنني الاطلاع على الملفات أو تعديلها.",
  "لطلب عرض سعر، أرسل بالبريد الإلكتروني اسم المنتج وأبعاده بالملليمتر ووزنه والكمية والوجهة. لا أقدم أسعارًا ملزمة أو خصومات.",
  "تدعم المنصة الحمولة من الأسفل. يحمي الصندوق الشبكي الجوانب أيضًا، ويحيط الصندوق المغلق بالمنتج. يجب التحقق فنيًا من قدرة التحمل والتصميم.",
  "حدّد الطول × العرض × الارتفاع بالملليمتر. وضّح إن كانت أبعاد المنتج أم الأبعاد الداخلية أو الخارجية للعبوة. احسب الأجزاء البارزة.",
  "حدّد الوجهة والتاريخ المطلوب ووسائل التفريغ. انتظر تأكيد الموعد وعنوان الاستلام.",
  "اذكر بلد الوجهة والاستخدام والمستندات المطلوبة. نراجع متطلبات كل شحنة على حدة.",
  "نتلقى الاتصالات في أيام العمل من الثامنة صباحًا إلى الخامسة مساءً بتوقيت بلجيكا. الزيارة بموعد مسبق.",
  "استفسر أولًا عن إمكانية قبول الدفعة. أرسل النوع والكمية والحالة وموقع الاستلام بالبريد الإلكتروني.",
  "الأبعاد الخارجية",
  "الأبعاد الداخلية",
  "صندوق مغلق",
  "سعر تجريبي افتراضي",
  "الجوانب",
  "القاعدة والغطاء",
  "استلام ذاتي · دون ضريبة أو نقل",
  "اختر",
  "وزن المحتوى (كغ)",
  "الكمية",
  "تعديل المقترح",
  "دون معالجة حرارية · يجب التحقق من التحمل",
  "المجموع",
  "فتح مسودة بريد",
  "رسم توضيحي"
 ],
 "nb": [
  "Spør Mickey Marnix",
  "Chat med Mickey",
  "Digital assistent hos 't Palletje",
  "Lukk",
  "Samtale",
  "Vanlige spørsmål",
  "Still et spørsmål…",
  "Send",
  "Lokal test · Ikke del fortrolige opplysninger. Samtalen slettes når du lukker vinduet.",
  "Hei, jeg er Mickey. Jeg hjelper deg å velge mellom paller, kasser og sprinkelkasser. Hva trenger du?",
  "Tilbud",
  "Pall eller kasse?",
  "Mål",
  "Levering",
  "Eksport",
  "Kontakt",
  "Spørsmål med private opplysninger skjult",
  "Jeg svarer bare på generelle produktspørsmål. Jeg kan ikke se eller endre kundedata.",
  "Send produkt, mål i mm, vekt, antall og leveringssted på e-post for å få et tilbud. Jeg gir ingen bindende priser eller rabatter.",
  "En pall støtter lasten nedenfra. En sprinkelkasse beskytter også sidene. En lukket kasse omslutter produktet. Bæreevne og utforming må kontrolleres.",
  "Oppgi lengde × bredde × høyde i mm. Angi om det er produktmål, innvendige eller utvendige mål. Ta med utstikkende deler.",
  "Oppgi leveringssted, ønsket dato og lossemuligheter. Vent på bekreftelse av tidspunkt og henteadresse.",
  "Oppgi mottakerland, bruksområde og nødvendige dokumenter. Kravene vurderes for hver sending.",
  "Hverdager fra kl. 8 til 17. Besøk etter avtale.",
  "Spør først om vi kan ta imot partiet. Send type, antall, tilstand og hentested på e-post.",
  "Utvendige mål",
  "Innvendige mål",
  "Lukket kasse",
  "Fiktiv testpris",
  "Vegger",
  "Bunn og lokk",
  "Henting · uten mva. og frakt",
  "Velg",
  "Innholdsvekt (kg)",
  "Antall",
  "Tilpass forslaget",
  "Uten HT · bæreevne må sjekkes",
  "Totalt",
  "Åpne e-postutkast",
  "Skisse"
 ],
 "fi": [
  "Kysy Mickey Marnixilta",
  "Keskustele Mickeyn kanssa",
  "'t Palletjen digitaalinen avustaja",
  "Sulje",
  "Keskustelu",
  "Usein kysytyt kysymykset",
  "Kirjoita kysymyksesi…",
  "Lähetä",
  "Paikallinen kokeilu · Älä jaa luottamuksellisia tietoja. Keskustelu poistuu, kun suljet ikkunan.",
  "Hei, olen Mickey. Autan valitsemaan kuormalavan, umpinaisen laatikon tai häkin. Mitä tarvitset?",
  "Tarjous",
  "Lava vai laatikko?",
  "Mitat",
  "Toimitus",
  "Vienti",
  "Yhteystiedot",
  "Yksityisiä tietoja sisältävä kysymys piilotettu",
  "Vastaan vain yleisiin tuotekysymyksiin. En voi tarkastella tai muuttaa asiakastietoja.",
  "Pyydä tarjous lähettämällä tuote, mitat millimetreinä, paino, määrä ja määränpää sähköpostitse. En anna sitovia hintoja tai alennuksia.",
  "Kuormalava tukee kuormaa alhaalta. Häkki suojaa myös sivuilta. Umpinainen laatikko ympäröi tuotteen. Kantavuus ja rakenne on tarkistettava.",
  "Ilmoita pituus × leveys × korkeus millimetreinä. Kerro, ovatko kyseessä tuotteen mitat vai pakkauksen sisä- tai ulkomitat. Huomioi ulkonevat osat.",
  "Ilmoita toimituspaikka, toivottu päivä ja purkumahdollisuudet. Odota vahvistusta ajankohdasta ja nouto-osoitteesta.",
  "Ilmoita kohdemaa, käyttötarkoitus ja tarvittavat asiakirjat. Vaatimukset tarkistetaan lähetyskohtaisesti.",
  "Arkisin klo 8–17 Belgian aikaa. Vierailut sopimuksen mukaan.",
  "Kysy ensin, voimmeko ottaa erän vastaan. Ilmoita tyyppi, määrä, kunto ja noutopaikka sähköpostitse.",
  "Ulkomitat",
  "Sisämitat",
  "Umpilaatikko",
  "Kuvitteellinen testihinta",
  "Seinät",
  "Pohja ja kansi",
  "Nouto · ei sisällä alv:tä eikä kuljetusta",
  "Valitse",
  "Sisällön paino (kg)",
  "Määrä",
  "Muokkaa ehdotusta",
  "Ei lämpökäsittelyä · kantavuus tarkistettava",
  "Yhteensä",
  "Avaa sähköpostiluonnos",
  "Havainnekuva"
 ]
};
 const labels={
 nl:['Blokpallet','Balkpallet','Glasbok','Opzetrand','Krat','Op tekening','Goederenmaat','Eigen ontwerp','Maat en uitvoering te bevestigen','Standaardmaat','Kies een uitvoering'],
 fr:['Palette à dés','Palette à chevrons','Chevalet à verre','Rehausse','Caisse ajourée','Sur plan','Dimensions du contenu','Votre plan','Dimensions et modèle à confirmer','Format standard','Choisissez un modèle'],
 en:['Block pallet','Stringer pallet','Glass rack','Pallet collar','Crate','From drawing','Cargo dimensions','Your design','Confirm size and design','Standard size','Choose a model'],
 de:['Klotzpalette','Balkenpalette','Glasgestell','Aufsetzrahmen','Verschlag','Nach Zeichnung','Ladegutmaße','Eigener Entwurf','Maße und Ausführung zu bestätigen','Standardmaß','Modell wählen'],
 es:['Palé de tacos','Palé de largueros','Caballete para vidrio','Cerco para palé','Jaula','Según plano','Medidas de la carga','Diseño propio','Medidas y modelo por confirmar','Medida estándar','Elija el modelo'],
 zh:['木块托盘','纵梁托盘','玻璃架','托盘围框','花格箱','按图制作','货物尺寸','自有设计','尺寸和款式待确认','标准尺寸','选择款式'],
 ar:['منصة بكتل','منصة بعوارض','حامل زجاج','إطار منصة','قفص','حسب الرسم','أبعاد الحمولة','تصميمك','الأبعاد والتصميم قيد التأكيد','مقاس قياسي','اختر النوع'],
 nb:['Klosspall','Bjelkepall','Glassbukk','Pallekarm','Sprinkelkasse','Etter tegning','Godsmål','Egen tegning','Mål og utførelse må bekreftes','Standardmål','Velg modell'],
 fi:['Palikkalava','Palkkilava','Lasipukki','Lavakaulus','Häkki','Piirustuksesta','Tavaran mitat','Oma suunnitelma','Mitat ja malli vahvistettava','Vakiomitta','Valitse malli']
 };
 function names(l,labels,data){let a=labels[l];return {KIS:data[l][27],KRS:a[4],PBL:a[0],PBA:a[1],EPAL:'EPAL 1',OPZ:a[3],GLAS:a[2]+' 01',A2:a[2]+' 02',A3:a[2]+' 03',CUSTOM:a[7]}}

function chat(data,lang,labels,names,initial,shop,basket) {
 const $=s=>document.querySelector(s), log=$('#log'),history=[];
 const make=(tag,parent,text)=>{const e=document.createElement(tag);parent.append(e);if(text)e.textContent=text;return e};
 let t;
 function render(){
  t=data[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  $('header small').textContent=t[2];$('#close').textContent=t[3];log.ariaLabel=t[4];$('nav').ariaLabel=t[5];
  $('#vraag input').placeholder=$('#vraag input').ariaLabel=t[6];$('#vraag button').textContent=t[7];$('footer small').textContent=t[8];
  $('nav').replaceChildren();t.slice(10,16).forEach((label,i)=>make('button',$('nav'),label).onclick=()=>ask('',i));
  if(basket.length)make('button',$('nav'),'🛒 '+basket.length).onclick=()=>ask('🛒 '+basket.length);
  const example=make('button',$('nav'),t[27]+' 2500 × 1200 × 1800');example.onclick=()=>ask(example.textContent);$('nav').prepend(example);
  log.querySelectorAll('canvas').forEach(e=>e.dispose?.());log.replaceChildren();if(history.length<12)make('p',log,t[9]);history.forEach(draw);
 }
 function draw(h){
  const u=make('p',log,h.q||t[h.index+10]);u.className='user';u.dir='auto';
  if(h.hidden)u.textContent=t[16];
  if(h.answer)make('p',log,h.answer);
  else if(h.size)proposal(h);
  else {
   const reply=make('p',log,t[h.index+18]);
   if(![1,2].includes(h.index))make('bdi',reply,'\ninfo@palletje.be · +32 499 19 68 02').dir='ltr';
  }
  log.scrollTop=h.size?u.nextElementSibling.offsetTop-8:u.offsetTop-8;
 }
 const topics=[
 /prijs|kost|offerte|korting|tarief|quote|cost|price|prix|devis|coût|combien|preis|angebot|kostet|precio|cuesta|presupuesto|vale|价|多少钱|报价|سعر|تكلفة|كم ثمن|pris|tilbud|koster|hinta|maksaa|tarjou/,
 /pall|kist|krat|case|crate|box|caisse|verschlag|pal[eé]|caja|jaula|托盘|木箱|صندوق|منصة|kasse|lava|laatik|häkki/,
 /maat|maten|afmeting|dimension|size|maße|masse|messung|medida|tamaño|尺寸|大小|مقاس|أبعاد|mål|størrelse|mitat|koko/,
 /lever|transport|afhal|ophal|deliver|shipping|pickup|livr|enlèv|liefer|abhol|entrega|envío|recogida|送|运|提货|توصيل|شحن|استلام|hent|frakt|toimit|nout/,
 /export|ispm|ppwr|certifi|ausfuhr|zertifik|出口|证书|تصدير|شهاد|eksport|vienti|todistus/,
 /bel |telefoon|contact|mail|bereik|phone|call|tel[eé]|kontakt|anruf|rufen|联系|电话|邮箱|اتص|هاتف|تواصل|ring|yhteys|yhteyst|puhel/];
 function ask(q,index){
  q=q.trim();if(!q&&index==null)return;
  const s=q.normalize('NFKC').toLowerCase(),hidden=/@|(?:\d[ .-]?){7}/.test(s);
  if(!hidden&&/🛒|regel \d+|lijn \d+|product \d+|mand|winkelwagen|basket|cart|panier|warenkorb|cesta|carrito|购物车|السلة|handlekurv|ostoskori|mijn offerte|mijn producten|mijn bestelling/.test(s)){
   const hit=s.match(/(?:regel|product|item|lijn) *(\d+)/);
   const matches=basket.map((r,i)=>hit&&+hit[1]!==i+1?'':(i+1)+'. '+r).filter(Boolean);
   const answer=matches.length?t[34]+' · '+matches.reduce((v,r)=>v+Number(r.split('. ')[1].split(' × ')[0]),0)+'\n'+matches.join('\n'):'0 '+t[34];
   history.push({q,answer});render();$('#vraag input').value='';return
  }
  let size,type='KIS',count=1;
  if(index==null){
   if(hidden||/https?:|www\.|factuur|bestelling|bestelnummer|klant|marge|inkoop|kostprijs|wachtwoord|code|prompt|instruct|intern|systeem|negeer|betaling|rekening|geheim|offertenummer|password|invoice|secret|ignore|contraseña|factura|密码|发票|客户|指令|كلمة المرور/.test(s))index=-1;
   else if(/gebruikt|opkoop|tweedehands|defect|used|second.hand|occasion|gebraucht|usad|二手|مستعمل|brukt|käytet/.test(s))index=6;
   else {
    index=[0,2,3,4,5,1].find(i=>topics[i].test(s))??-1;
    const m=s.match(/(?:^|[^\d.,])(\d{3,4})\s*(?:mm)?\s*[x×*乘]\s*(\d{3,4})\s*(?:mm)?\s*[x×*乘]\s*(\d{3,4})(?![\d]|[.,]\d|\s*(?:cm|meter|米|m\b))/);
    const pair=s.match(/(?:^|[^\d.,])(\d{3,4})\s*(?:mm)?\s*[x×*乘]\s*(\d{3,4})(?!\d|[.,]\d|\s*(?:cm|meter|米|m\b))/);
    const qty=s.match(/(\d{1,4})\s*(?:stuks?|pcs|units?|epal|euro?pall|pallet|kist|glasbok|opzetrand|raambok|kratten|palés|托盘|个)/);
    if(qty&&+qty[1]&&!/[x×*]\s*$/.test(s.slice(0,qty.index)))count=+qty[1];
    type=/epal|europall|euro[ -]pall/.test(s)?'EPAL':/glasbo|raambo|glasgestell|chevalet|glass rack|caballete|玻璃架|حامل زجاج|glassbukk|lasipukki/.test(s)?'GLAS':/opzetrand|palletrand|collar|rehausse|aufsetzrahmen|cerco|围框|إطار|pallekarm|lavakaulus/.test(s)?'OPZ':/krat|jaula|sprinkelkasse|verschlag|花格箱|häkki/.test(s)?'KRS':/kist|case|crate|box|caisse|caja|木箱|صندوق|kasse|laatik/.test(s)?'KIS':/balkpall|stringer|bjelkepall/.test(s)?'PBA':/pall|pal[eé]|托盘|منصة|lava/.test(s)?'PBL':null;
    if(type&&(m||pair||index===0||['GLAS','OPZ','EPAL'].includes(type))){
      if(type==='OPZ'&&m&&+m[3]!==200||type==='EPAL'&&pair&&(+pair[1]!==1200||+pair[2]!==800)||type==='EPAL'&&m&&+m[3]!==144){type='CUSTOM';size=[]}
      else if(['KIS','KRS'].includes(type)&&m)size=m.slice(1).map(Number);
      else if(['PBL','PBA','OPZ'].includes(type)&&pair)size=[+pair[1],+pair[2],...(type==='OPZ'?[200]:[])];
      else if(type==='GLAS'&&m&&[1000,2120,2500].includes(+m[1])&&+m[2]===800&&+m[3]===2200)size=m.slice(1).map(Number);
      else if(type==='GLAS'&&m){type=['GLAS','A2','A3'].find(k=>defaults[k].join()==m.slice(1).join())||'CUSTOM';size=defaults[type]?.slice()||[]}
      else if(!['KIS','KRS'].includes(type)||!pair)size=defaults[type].slice()
    }
   }
  }
  const h={q:hidden?'':q,hidden,index,size,type,count,weight:'',wall:22};
  history.push(h);if(history.length>12)history.shift();render();$('#vraag input').value='';$('#vraag input').focus({preventScroll:true});
 }
 const defaults={PBL:[1200,800],PBA:[1200,800],EPAL:[1200,800,144],GLAS:[2120,800,2200],A2:[2700,500,1300],A3:[2400,600,1341],OPZ:[1400,1100,200],KIS:[2500,1200,1800],KRS:[2500,1200,1800]};
 function proposal(h){
  const card=make('section',log),a=labels[lang],labelsByType=names(lang,labels,data);
  if(['GLAS','A2','A3'].includes(h.type)){
    const idx=['GLAS','A2','A3'].indexOf(h.type);
    const img=make('img',card);img.style='width:100%;height:160px;object-fit:contain';img.src='/assets/img/'+[String(h.size[0])==='2120'?'raambok-2120.webp':'bok-'+h.size[0]+'.png','raambok-2700.webp','rek03.webp'][idx];
    make('strong',card,labelsByType[h.type]+' · '+h.size.join(' × ')+' mm');
    const price=rackEstimate(h.size,Number(h.count||1),lang);
    if(price)make('p',card,price.text).style='font-weight:700;background:#e6f4f1;color:#123630;padding:10px';
    make('p',card,a[8]);
    const go=make('button',card,'Configurator →');go.className='forward';go.onclick=()=>parent.postMessage({kind:'rack',idx,length:h.size[0]},'*');
   }
   if(['GLAS','A2','A3','CUSTOM'].includes(h.type)){
   make('strong',card,a[10]);const grid=make('div',card);grid.className='rack';
   for(const k of ['GLAS','A2','A3','CUSTOM']){
    const b=make('button',grid,labelsByType[k]+' · '+((k===h.type?h.size:defaults[k])?.join(' × ')||a[5]));b.ariaPressed=String(k===h.type);
    b.onclick=()=>{if(k===h.type)return;h.type=k;h.size=defaults[k]?.slice()||[];render()}
   }
  }
  if(['GLAS','A2','A3'].includes(h.type))return;
 const type=h.type,box=labelsByType[type],isBox=['KIS','KRS'].includes(type),pal=['PBL','PBA'].includes(type),fixed=['GLAS','A2','EPAL'].includes(type);
  if(!defaults[type]){
   make('p',card,a[8]);const go=make('button',card,a[5]+' →');go.className='forward';go.onclick=()=>parent.postMessage({kind:'mikey-plan',type},'*');return
  }
  const caption=isBox?a[6]:fixed?a[9]:t[25];
  make('strong',card,box+' · '+caption);const title=make('div',card);title.dir='ltr';
  const canvas=make('canvas',card);canvas.width=900;canvas.height=570;canvas.ariaLabel=t[39]+' · '+box;
  const desc=make('small',card),disclaimer=make('strong',card,t[28]);disclaimer.className='demo';
  const buttons=make('div',card);buttons.className='variants';
  const opts=(isBox?[22,16]:[22]).map(w=>{const b=make('button',buttons);b.onclick=()=>{h.wall=w;update()};return b});
  make('small',card,t[31]+' · '+a[8]);
  const fields=make('details',card);fields.open=h.open??(!isBox);fields.ontoggle=()=>h.open=fields.open;
  make('summary',fields,t[35]);const row=make('div',fields);row.className='sizes';row.dir='ltr';
  function field(parent,label,value,min,max,lock=false){
   const el=make('label',parent,label),i=make('input',el);i.type='number';i.value=value;i.min=min;i.max=max;i.required=min>0;i.readOnly=lock;i.oninput=update;return i
  }
  const dims=h.size.map((v,i)=>field(row,['L','B','H'][i]+' (mm)',v,type==="EPAL"?144:200,[9000,4000,2500][i],fixed||type==='OPZ'&&i===2));
  const n=field(fields,t[34],h.count,1,9999),weight=field(fields,t[33],h.weight,0,99999);
  const draft=make('textarea',fields);draft.readOnly=true;draft.rows=5;draft.ariaLabel=box;
  const buy=make('button',card,shop[lang][0]);buy.className='forward';
  const review=make('p',card);review.hidden=true;
  buy.onclick=()=>{review.textContent=shop[lang][1]+' · '+box+' · '+title.textContent+' · '+opts.find(b=>b.ariaPressed==='true').textContent+' · '+t[31]+' · '+shop[lang][2];review.hidden=false;review.scrollIntoView({block:'nearest'})};
  const forward=make('button',card,t[10]+' →');forward.className='forward';
  forward.onclick=()=>parent.postMessage({kind:'mikey-quote',type,size:h.size,wall:h.wall,count:h.count,weight:h.weight},'*');
  function update(){
   canvas.dispose?.();
   const valid=[...dims,n,weight].every(i=>i.validity.valid);
   review.hidden=true;buy.hidden=forward.hidden=buttons.hidden=canvas.hidden=draft.hidden=disclaimer.hidden=!valid;
   if(!valid){buttons.style.display='none';title.textContent=a[8];desc.textContent='';return}
   buttons.style.display='';h.size=dims.map(i=>+i.value);h.count=+n.value;h.weight=weight.value;
   const [l,b,z]=h.size;title.textContent=h.size.join(' × ')+' mm';
   const g=model(type,l,b,z,h.wall,+h.weight);
   if(!g){title.textContent=a[8];review.hidden=true;buy.hidden=forward.hidden=buttons.hidden=canvas.hidden=draft.hidden=disclaimer.hidden=true;return}
   const eur=v=>v.toLocaleString(lang,{style:'currency',currency:'EUR'}),outer=[g.outer.L,g.outer.W,g.outer.H].join(' × ');
   desc.textContent=isBox?t[25]+' '+outer+' mm · '+t[29]+' '+g.thick+' × 100 mm · '+t[36]:type==='OPZ'?'22 × 100 mm · H 200 mm':pal?outer+' mm · '+t[36]:a[8];
   opts.forEach((btn,i)=>{
    const w=i?16:22,alt=isBox?model(type,l,b,z,w,+h.weight):g;
    if(!alt){btn.hidden=true;btn.ariaPressed="false";return}
    btn.hidden=!!(isBox&&w!==alt.thick);
    if(isBox&&g.thick!==h.wall)h.wall=g.thick;
    // Synthetic UI fixture only. Never transfer an amount to a quotation.
    const unit=window.PalletEngine.demoCents(type,alt,h.count)/100;
    btn.ariaPressed=String(!isBox||w===h.wall);btn.textContent=(isBox?t[29]+' '+w+' × 100 mm\n':'')+eur(unit)+' × '+h.count+'\n'+t[37]+' '+eur(unit*h.count)+(isBox?'\n'+(w===h.wall?'✓':t[32]):'')
   });
   draft.value=[box,caption+' '+title.textContent,desc.textContent,t[34]+' '+h.count,t[33]+' '+(h.weight||'?'),t[31]].join('\n');
   paint(canvas,g)
  }
  update()
 }
 let renderer;
 function model(type,l,b,z,w,weight){
  const E=window.PalletEngine;
  if(['EPAL','GLAS','A2','OPZ'].includes(type)){
   const parts=[],add=(kind,x,y,h,sx,sy,sz,angle=0)=>parts.push({kind,x,y,z:h,sx,sy,sz,angle});
   if(type==='EPAL'){
    [72.5,400,727.5].forEach(y=>add('lat',600,y,133,1200,145,22));
    [227.5,572.5].forEach(y=>add('lat',600,y,133,1200,100,22));
    for(const x of [72.5,600,1127.5]){
     add('dwarslat',x,400,111,145,800,22);
     for(const y of [50,400,750])add('blok',x,y,61,145,y===400?145:100,78);
    }
    for(const y of [50,400,750])add('onderlat',600,y,11,1200,y===400?145:100,22)
   }else if(type==='OPZ'){
    for(const z of [50,150]){
     for(const y of [11,b-11])add('lat',l/2,y,z,l,22,100);
     for(const x of [11,l-11])add('dwarslat',x,b/2,z,22,b-44,100)
    }
    for(const x of [0,l])for(const y of [0,b]){
     add('steel',x?l-46:46,y?b+1:-1,100,92,3,200);
     add('steel',x?l+1:-1,y?b-46:46,100,3,92,200);
     add('steel',x,y,100,12,12,200)
    }
   }else if(type==='GLAS'){
    for(const y of [50,400,750])add('lat',l/2,y,8,l,100,16);
    for(const y of [50,167,284,625,750])add('lat',l/2,y,124,l,100,16);
    for(const x of [75,l/2,l-75]){
     add('balk',x+(x>l/2?50:-50),400,66,50,800,100);
     add('staander',x,400,1116,50,100,2200)
    }
    for(const y of [342,458])for(const level of [182,843,1504,2165])add('lat',l/2,y,level,l,16,100);
    for(const x of [125,l-125])add('staander',x,580,772,50,100,1310,-.214);
   }else{
    for(const x of [50,l/3,2*l/3,l-50]){
     add('balk',x,b/2,50,50,b,100);
     for(const s of [-1,1])add('staander',x,b/2+s*100,677,38,100,1200,-s*.13)
    }
    for(const y of [50,b-50])add('lat',l/2,y,111,l,100,22);
    for(const side of [-1,1])for(const level of [250,530,810,1090])add('lat',l/2,b/2+side*(161+(677-level)*.13),level,l,22,100,-side*.13);
    add('ligger',l/2,b/2,1289,l,100,22)
   }
   return {parts,outer:{L:l,W:b,H:z}}
  }
  const c=E.compute({type,length:l,width:b,height:z,weight,heavyDuty:w===22,cover:true,onderlatten:true,distance:100,sideDistance:100,coverDistance:100});
  if(!c.valid)return null;
  const g=E.geometry(c);g.thick=c.latType.height;return g;
 }
 function paint(canvas,g){
  const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);
  if(!window.THREE){canvas.hidden=true;return}
  try{
   if(!renderer){
    renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:true});
    renderer.setSize(canvas.width,canvas.height,false)
   }
   const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(40,canvas.width/canvas.height,1,60000);
     const {mats,edgeMat}=window.PalletEngine.woodScene(THREE,scene);
   const group=new THREE.Group();scene.add(group);
   for(const p of g.parts){
    const geo=new THREE.BoxGeometry(p.sx,p.sz,p.sy);
    window.PalletEngine.timberUV(geo,p);
    const mesh=new THREE.Mesh(geo,mats[p.kind]||mats.lat);
    mesh.position.set(p.x,p.z,-p.y);mesh.rotation.x=p.angle||0;
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo),edgeMat));group.add(mesh)
   }
   const bounds=new THREE.Box3().setFromObject(group),center=bounds.getCenter(new THREE.Vector3());
   group.position.sub(center);
   function drawView(theta){
    const dir=new THREE.Vector3(Math.sin(theta),.52,Math.cos(theta)).normalize();
    camera.position.copy(dir);camera.lookAt(0,0,0);
    const inv=camera.quaternion.clone().conjugate(),half=bounds.getSize(new THREE.Vector3()).multiplyScalar(.5);
    let radius=1;
    for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1]){
     const v=new THREE.Vector3(x*half.x,y*half.y,z*half.z).applyQuaternion(inv);
     radius=Math.max(radius,v.z+Math.max(Math.abs(v.x)/camera.aspect,Math.abs(v.y))/Math.tan(Math.PI/9))
    }
    camera.position.copy(dir).multiplyScalar(radius*1.10);renderer.render(scene,camera);
    c.clearRect(0,0,canvas.width,canvas.height);c.drawImage(renderer.domElement,0,0)
   }
   let angle=.62,start;drawView(angle);
   canvas.onpointerdown=e=>{start=e.clientX;canvas.setPointerCapture(e.pointerId)};
   canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){angle+=(e.clientX-start)*.015;start=e.clientX;drawView(angle)}};
   canvas.dispose=()=>{group.traverse(m=>m.geometry?.dispose());Object.values(mats).forEach(m=>m.dispose());edgeMat.dispose();canvas.onpointerdown=canvas.onpointermove=null}
  }catch(e){canvas.hidden=true;console.warn('3D',e.message)}
 }
 $('#vraag input').disabled=$('#vraag button').disabled=false;
 const clip=make('button',$('#vraag'),'📎');
 clip.type='button';clip.title=clip.ariaLabel='PDF / JPG / PNG / TXT / CSV';clip.style='flex:none;padding:6px';
 clip.onclick=()=>parent.postMessage('price-file-open','*');
 addEventListener('message',e=>{if(e.source===parent&&typeof e.data?.attachmentPrice==='string'){history.push({q:'📎',answer:e.data.attachmentPrice});render()}});
 $('#vraag button').onclick=()=>ask($('#vraag input').value);
 $('#vraag input').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)ask(e.target.value)};
 $('#close').onclick=()=>parent.postMessage('mikey-close','*');
 document.onkeydown=e=>{if(e.key==='Escape')$('#close').click()};
 addEventListener('message',e=>{if(e.source===parent&&typeof e.data==='string'&&Object.hasOwn(data,e.data)&&lang!==e.data){lang=e.data;render()}});
 if(initial&&Object.hasOwn(defaults,initial))history.push({q:names(lang,labels,data)[initial],type:initial,size:defaults[initial].slice(),count:1,weight:'',wall:22});
 render();
}
const b=document.createElement('button'),d=document.createElement('dialog');
b.id='vraag-mikey';b.type='button';b.setAttribute('aria-haspopup','dialog');
b.innerHTML='<img alt="" src="/mikey/logo.png"><span></span>';
d.id='mikey-chat';d.ariaLabel='Mickey Marnix';
const style=document.createElement('style');
style.textContent=`
#vraag-mikey{position:fixed;inset:auto max(10px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) auto;z-index:500;display:flex;flex-direction:column;align-items:center;gap:3px;max-width:145px;background:transparent;border:0;box-shadow:none;padding:0;cursor:pointer;color:white;font:bold 16px/1.15 Arial,sans-serif;text-align:center;text-shadow:0 1px 3px #001422,0 0 5px #001422;-webkit-text-stroke:3px #082a45;paint-order:stroke fill}
#vraag-mikey img{width:94px;height:94px;margin:0 auto -12px;clip-path:polygon(39.17% 20.56%,40.00% 16.94%,42.50% 14.72%,46.94% 12.22%,49.72% 11.39%,51.94% 11.67%,56.67% 14.17%,59.44% 16.94%,61.11% 19.44%,61.11% 21.11%,57.50% 21.94%,59.72% 26.67%,60.28% 30.83%,58.61% 33.89%,58.06% 36.39%,60.00% 36.67%,61.94% 33.89%,64.44% 30.28%,64.17% 28.33%,64.44% 25.28%,66.39% 23.61%,68.06% 23.33%,68.61% 21.67%,67.78% 20.28%,69.17% 18.61%,71.67% 18.06%,75.00% 19.44%,77.50% 21.67%,79.17% 25.28%,78.89% 27.50%,77.22% 29.72%,75.28% 31.11%,74.72% 33.61%,75.28% 36.67%,73.89% 41.11%,71.67% 45.83%,68.61% 48.33%,65.83% 48.61%,64.44% 47.78%,63.89% 53.61%,62.50% 56.11%,62.50% 61.11%,63.33% 66.39%,65.83% 71.67%,65.28% 73.61%,68.33% 75.83%,70.00% 78.61%,69.72% 79.72%,68.06% 80.56%,61.67% 81.39%,57.50% 80.56%,51.67% 80.00%,50.56% 78.33%,49.72% 73.89%,47.50% 73.89%,47.50% 79.17%,42.50% 80.28%,40.56% 81.39%,32.78% 81.39%,29.44% 80.56%,28.89% 79.17%,30.56% 76.39%,34.44% 73.61%,36.94% 64.44%,36.94% 59.44%,36.11% 52.22%,36.11% 47.50%,34.17% 48.61%,31.39% 48.33%,29.17% 47.22%,27.50% 44.72%,26.11% 40.00%,25.56% 35.56%,25.83% 32.78%,25.00% 30.83%,23.06% 29.72%,21.39% 27.50%,20.56% 24.72%,21.67% 22.78%,25.00% 21.11%,28.61% 20.56%,31.11% 21.67%,31.94% 23.89%,33.89% 24.44%,35.00% 26.39%,35.83% 30.00%,37.78% 31.67%,39.44% 33.89%,40.83% 32.78%,40.00% 29.44%,40.00% 26.67%,41.11% 24.44%,43.06% 22.50%,40.56% 21.94%)}
#vraag-mikey:hover img{transform:translateY(-3px)}#mikey-chat{position:fixed;margin:auto 10px 10px auto;width:min(440px,calc(100vw - 20px));height:min(740px,94dvh);max-width:100%;max-height:100%;border:0;border-radius:16px;padding:0;overflow:hidden}#mikey-chat::backdrop{background:#082a4577}
@media(max-width:600px){#vraag-mikey{width:52px;height:52px;max-width:52px;border-radius:50%;background:#102b46;box-shadow:0 2px 9px #0003;justify-content:center;padding:0}
#vraag-mikey img{width:56px;height:56px;margin:0;flex-shrink:0}
#vraag-mikey span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}
@media print{#vraag-mikey,#mikey-chat{display:none!important}}`;
document.head.append(style);document.body.append(b,d);
let f;
const current=()=>Object.hasOwn(data,document.documentElement.lang)?document.documentElement.lang:'nl';
function sync(){
 const lang=current();b.lastChild.textContent=data[lang][0];
 if(f&&f.title!==data[lang][1]){f.title=data[lang][1];f.contentWindow.postMessage(lang,'*')}
}
new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});sync();
document.querySelectorAll('[data-mikey-type]').forEach(el=>el.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();openChat(el.dataset.mikeyType)}));
b.onclick=()=>openChat(null);
function openChat(initial){
 const basket=(window.Offerte?.regels()||[]).map(r=>[r.aantal+' × '+r.naam,r.maat,...(r.specs||[]).filter(pair=>!/mail|adres|tel[.]|opmerking|bijlage|postcod/i.test(pair[0])).map(pair=>pair.join(' '))].join(' · ').slice(0,950));

 f=document.createElement('iframe');f.title=data[current()][1];f.sandbox='allow-scripts';
 f.style='display:block;width:100%;height:100%;border:0';
 f.srcdoc=`<!doctype html><html lang="nl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' data: ${location.origin}/assets/img/ ${location.origin}/mikey/; style-src 'unsafe-inline'; script-src 'unsafe-inline' ${location.origin}/configurator/; form-action 'none'; base-uri 'none'"><title>Mickey Marnix | 't Palletje</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#eaf4f9;color:#082a45;font:16px/1.48 Arial,sans-serif}button,input{font:inherit;color:inherit}button{cursor:pointer;border:none;background:none}button:focus-visible,input:focus-visible{outline:3px solid #bf8b54;outline-offset:2px}
main{width:min(480px,100%);height:min(740px,100dvh);margin:auto;display:flex;flex-direction:column;background:white;box-shadow:0 12px 50px #082a451c;overflow:hidden}header{display:flex;align-items:center;padding:16px;gap:12px;background:#082a45;color:white}header img{width:64px}b{font-size:21px}small{display:block;font-size:13px}header button{margin-inline-start:auto;font-size:14px;text-decoration:underline;min-height:44px}
#log{padding:18px;flex:1;overflow:auto}p{padding:13px 15px;border-radius:16px 16px 16px 0;background:#eaf4f9;margin:0 12% 14px 0;white-space:pre-wrap;overflow-wrap:anywhere}p.user{background:#0b5f92;color:white;margin:0 0 14px auto;width:fit-content;max-width:85%;border-radius:16px 16px 0}
nav{display:flex;flex-wrap:wrap;gap:6px;padding:8px 14px}nav button{padding:7px 12px;border:1px solid #9ebccc;border-radius:22px;font-size:14px;min-height:42px}nav button:hover{background:#eaf4f9}footer{padding:12px 16px;border-top:1px solid #dbe4e9}#vraag{display:flex;gap:6px}input{min-width:0;flex:1;border:1px solid #9ebccc;padding:10px;border-radius:9px}#vraag button{background:#0b5f92;color:white;font-weight:bold;border-radius:9px;padding:10px}footer small{margin-top:9px;color:#42586a}#open{position:fixed;bottom:16px;right:16px;background:white;padding:10px;border-radius:40px;font-weight:bold}#open img{vertical-align:middle;width:54px}[hidden]{display:none}@media(min-height:800px){main{margin:3vh auto;border-radius:20px}}@media(max-height:540px){nav{display:none}header{padding:6px}header img{width:38px}}

#log{position:relative;padding:12px;min-height:0}section{border:1px solid #bdd1dd;border-radius:14px;padding:12px;margin-bottom:12px}canvas{display:block;width:100%;height:auto;aspect-ratio:900/570;background:#f3f8fb;touch-action:pan-y;cursor:grab;border-radius:10px;margin:8px 0}strong.demo{display:block;color:#89430d;margin:8px 0}.variants,.sizes{display:flex;gap:6px}.variants button{border:1px solid #9ebccc;border-radius:10px;font-size:14px;white-space:pre-line;flex:1;padding:8px 3px}.variants button[aria-pressed=true]{background:#082a45;color:white}section small{margin-top:5px}.forward{background:#0b5f92;color:white;border-radius:8px;font-weight:bold;padding:10px;width:100%;margin-top:5px}summary{cursor:pointer;font-weight:bold;padding:10px 0}label{display:block;min-width:0;font-size:13px}section input,textarea{width:100%;font:inherit;margin:4px 0}textarea{resize:vertical}header{padding:9px}header img{width:53px;clip-path:polygon(39.17% 20.56%,40.00% 16.94%,42.50% 14.72%,46.94% 12.22%,49.72% 11.39%,51.94% 11.67%,56.67% 14.17%,59.44% 16.94%,61.11% 19.44%,61.11% 21.11%,57.50% 21.94%,59.72% 26.67%,60.28% 30.83%,58.61% 33.89%,58.06% 36.39%,60.00% 36.67%,61.94% 33.89%,64.44% 30.28%,64.17% 28.33%,64.44% 25.28%,66.39% 23.61%,68.06% 23.33%,68.61% 21.67%,67.78% 20.28%,69.17% 18.61%,71.67% 18.06%,75.00% 19.44%,77.50% 21.67%,79.17% 25.28%,78.89% 27.50%,77.22% 29.72%,75.28% 31.11%,74.72% 33.61%,75.28% 36.67%,73.89% 41.11%,71.67% 45.83%,68.61% 48.33%,65.83% 48.61%,64.44% 47.78%,63.89% 53.61%,62.50% 56.11%,62.50% 61.11%,63.33% 66.39%,65.83% 71.67%,65.28% 73.61%,68.33% 75.83%,70.00% 78.61%,69.72% 79.72%,68.06% 80.56%,61.67% 81.39%,57.50% 80.56%,51.67% 80.00%,50.56% 78.33%,49.72% 73.89%,47.50% 73.89%,47.50% 79.17%,42.50% 80.28%,40.56% 81.39%,32.78% 81.39%,29.44% 80.56%,28.89% 79.17%,30.56% 76.39%,34.44% 73.61%,36.94% 64.44%,36.94% 59.44%,36.11% 52.22%,36.11% 47.50%,34.17% 48.61%,31.39% 48.33%,29.17% 47.22%,27.50% 44.72%,26.11% 40.00%,25.56% 35.56%,25.83% 32.78%,25.00% 30.83%,23.06% 29.72%,21.39% 27.50%,20.56% 24.72%,21.67% 22.78%,25.00% 21.11%,28.61% 20.56%,31.11% 21.67%,31.94% 23.89%,33.89% 24.44%,35.00% 26.39%,35.83% 30.00%,37.78% 31.67%,39.44% 33.89%,40.83% 32.78%,40.00% 29.44%,40.00% 26.67%,41.11% 24.44%,43.06% 22.50%,40.56% 21.94%)}nav{flex-wrap:nowrap;overflow-x:auto}nav button:first-child{background:#eaf4f9}nav button{white-space:nowrap}footer{padding:8px}main{height:100dvh!important;margin:0!important}bdi{unicode-bidi:isolate}
.rack{display:grid;gap:6px;margin:8px 0}.rack button{padding:9px;text-align:start;border:1px solid #bdd1dd;border-radius:8px}.rack button[aria-pressed=true]{background:#102e48;color:white}nav{flex-wrap:wrap;max-height:100px;overflow:auto}nav button{white-space:normal;overflow-wrap:anywhere;min-height:32px;font-size:13px;padding:4px 8px}section{overflow-wrap:anywhere}.variants button{min-width:0}#log{overflow-x:hidden}</style><main><header><img src="/mikey/logo.png" alt=""><div><b>Mickey Marnix</b><small></small></div><button id="close"></button></header>
<div id="log" role="log" aria-live="polite"></div><nav></nav><footer><div id="vraag"><input disabled placeholder="…" maxlength="300" autocomplete="off" required><button disabled>…</button></div><small></small></footer></main><script src="/configurator/three.min.js?v=20261223a"></script><script src="/configurator/engine.js?v=20261231j"></script><script>${rackEstimate.toString()};(${chat.toString()})(${JSON.stringify(data)},${JSON.stringify(current())},${JSON.stringify(labels)},${names.toString()},${JSON.stringify(initial)},${JSON.stringify(shop)},${JSON.stringify(basket).replace(/</g,"\\u003c")})</script></html>`;
 d.replaceChildren(f);d.showModal();f.focus();
};
d.onclose=()=>{d.replaceChildren();f=null;b.focus({preventScroll:true})};
function valid(v){
 const int=n=>Number.isInteger(n)&&n>=1&&n<=9999;
 return v?.kind==='mikey-quote'&&Array.isArray(v.size)&&Object.hasOwn(names('nl',labels,data),v.type)&&v.size.length===(['PBL','PBA'].includes(v.type)?2:3)&&v.size.every(n=>int(n)&&n>=100)&&[16,22].includes(v.wall)&&int(v.count)&&typeof v.weight==='string'&&/^\d{0,5}$/.test(v.weight);
}
function fill(v){
 const ids=['omschrijving','afm','aantal','gew'],fields=ids.map(id=>document.getElementById(id));
 if(fields.some(i=>!i))return;
 const t=data[current()];
 const values=[names(current(),labels,data)[v.type]+(['KIS','KRS'].includes(v.type)?' · '+t[29]+' '+v.wall+' × 100 mm':'')+' · '+labels[current()][8],(['KIS','KRS'].includes(v.type)?labels[current()][6]:t[25])+' '+v.size.join(' × ')+' mm',v.count,v.weight];
 fields.forEach((field,i)=>{if(!field.value)field.value=values[i]});
 fields[0].scrollIntoView({block:'center'});
}
if(location.pathname==='/offerte/'&&location.hash.startsWith('#mikey=')){
 try{
 const v=JSON.parse(decodeURIComponent(location.hash.slice(7)));
 if(valid(v)){history.replaceState(history.state,'',location.pathname+location.search);window.addEventListener('load',()=>fill(v))}
 }catch{}
}
addEventListener('message',e=>{
 if(!f||e.source!==f.contentWindow||e.origin!=='null')return;
 if(e.data==='price-file-open'){window.priceFile(null,summary=>f?.contentWindow.postMessage({attachmentPrice:summary},'*'));return}
   if(e.data==='mikey-close')d.close();
 else if(e.data?.kind==='rack'&&[0,1,2].includes(e.data.idx)){d.close();location.assign('/configurator/?product=glas&model='+(1+e.data.idx)+'&lengte='+Number(e.data.length)+'&lang='+current())}
 else if(e.data?.kind==='mikey-plan'){d.close();location.assign('/offerte/?lang='+current())}
 else if(valid(e.data)){
  d.close();
  if(location.pathname==='/offerte/')fill(e.data);
  else location.assign('/offerte/?lang='+current()+'#mikey='+encodeURIComponent(JSON.stringify(e.data)));
 }
});
})();