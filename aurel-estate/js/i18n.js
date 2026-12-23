// Translation columns: English | Ukrainian | Spanish | German | French.
const dictionary={};
const languages=['en','uk','es','de','fr'];
const locale={en:'en-GB',uk:'uk-UA',es:'es-ES',de:'de-DE',fr:'fr-FR'};
const rows=`home|Home|Головна|Inicio|Startseite|Accueil
properties|Properties|Нерухомість|Propiedades|Immobilien|Biens
favorites|Favorites|Обране|Favoritos|Merkliste|Favoris
compare|Compare|Порівняння|Comparar|Vergleichen|Comparer
about|About|Про нас|Nosotros|Über uns|À propos
contact|Contact|Контакти|Contacto|Kontakt|Contact
heroEyebrow|EXCEPTIONAL HOMES. ELEVATED LIVING.|ВИНЯТКОВІ ОСЕЛІ. ВИЩИЙ РІВЕНЬ ЖИТТЯ.|HOGARES EXCEPCIONALES. UNA VIDA ELEVADA.|AUSSERGEWÖHNLICHE HÄUSER. GEHOBENES LEBEN.|DES DEMEURES D’EXCEPTION. UN ART DE VIVRE.
heroTitle|Discover a place beyond ordinary.|Відкрийте для себе винятковий дім.|Descubra un lugar fuera de lo común.|Entdecken Sie einen außergewöhnlichen Ort.|Découvrez un lieu hors du commun.
heroSub|An exclusive collection of Europe's most extraordinary properties.|Ексклюзивна колекція виняткової нерухомості Європи.|Una colección exclusiva de las propiedades más extraordinarias de Europa.|Eine exklusive Auswahl außergewöhnlicher Immobilien in Europa.|Une collection exclusive des plus beaux biens d’Europe.
explore|Explore properties|Переглянути нерухомість|Explorar propiedades|Immobilien entdecken|Découvrir les biens
consult|Contact an advisor|Зв’язатися з консультантом|Contactar con un asesor|Berater kontaktieren|Contacter un conseiller
collection|THE COLLECTION|КОЛЕКЦІЯ|LA COLECCIÓN|DIE KOLLEKTION|LA COLLECTION
featured|Handpicked for you|Обрано для вас|Seleccionadas para usted|Für Sie ausgewählt|Sélectionnés pour vous
featuredSub|Distinctive homes, remarkable locations and timeless design.|Виняткові оселі, чудові місця та позачасовий дизайн.|Hogares singulares, ubicaciones excepcionales y diseño atemporal.|Besondere Häuser, hervorragende Lagen und zeitloses Design.|Des demeures singulières, des lieux remarquables et un design intemporel.
all|View all properties|Уся нерухомість|Ver todas las propiedades|Alle Immobilien ansehen|Voir tous les biens
stat1|Exclusive properties|Ексклюзивні об’єкти|Propiedades exclusivas|Exklusive Immobilien|Biens exclusifs
stat2|European destinations|Європейські напрямки|Destinos europeos|Europäische Standorte|Destinations européennes
stat3|Property categories|Категорії нерухомості|Categorías de propiedades|Immobilienkategorien|Catégories de biens
storyTag|THE AUREL APPROACH|ПІДХІД AUREL|EL ENFOQUE AUREL|DER AUREL-ANSATZ|L’APPROCHE AUREL
storyTitle|More than a home. A way of life.|Більше ніж дім. Стиль життя.|Más que un hogar. Un estilo de vida.|Mehr als ein Zuhause. Ein Lebensstil.|Plus qu’un foyer. Un art de vivre.
storyText|We bring together exceptional architecture and a personal approach to finding a home that feels right for you.|Ми поєднуємо виняткову архітектуру та індивідуальний підхід до пошуку вашого дому.|Unimos arquitectura excepcional y un enfoque personal para encontrar su hogar ideal.|Wir verbinden außergewöhnliche Architektur mit persönlicher Beratung für Ihr neues Zuhause.|Nous associons architecture d’exception et accompagnement personnalisé pour trouver votre demeure idéale.
learn|Discover our agency|Дізнатися про агентство|Conozca nuestra agencia|Unsere Agentur entdecken|Découvrir notre agence
destinations|Explore Europe|Відкрийте Європу|Explore Europa|Europa entdecken|Explorer l’Europe
ctaTitle|Your next chapter begins here.|Ваш наступний розділ починається тут.|Su próximo capítulo empieza aquí.|Ihr nächstes Kapitel beginnt hier.|Votre prochain chapitre commence ici.
ctaSub|Let's find a place that reflects your ambitions.|Знайдімо місце, що відповідає вашим прагненням.|Encontremos un lugar que refleje sus aspiraciones.|Finden wir einen Ort, der Ihren Wünschen entspricht.|Trouvons un lieu à la hauteur de vos aspirations.
catalogSub|Explore our curated collection of exceptional European homes.|Перегляньте нашу колекцію виняткових європейських осель.|Explore nuestra selección de hogares europeos excepcionales.|Entdecken Sie unsere Auswahl außergewöhnlicher europäischer Häuser.|Explorez notre sélection de demeures européennes d’exception.
search|Search by name or city|Пошук за назвою або містом|Buscar por nombre o ciudad|Nach Name oder Stadt suchen|Rechercher par nom ou ville
searchBtn|Search|Пошук|Buscar|Suchen|Rechercher
city|City|Місто|Ciudad|Stadt|Ville
type|Property type|Тип нерухомості|Tipo de propiedad|Immobilientyp|Type de bien
allCities|All cities|Усі міста|Todas las ciudades|Alle Städte|Toutes les villes
allTypes|All types|Усі типи|Todos los tipos|Alle Typen|Tous les types
beds|Bedrooms|Спальні|Dormitorios|Schlafzimmer|Chambres
baths|Bathrooms|Ванні кімнати|Baños|Badezimmer|Salles de bains
area|Living area|Площа|Superficie|Wohnfläche|Surface habitable
year|Year built|Рік будівництва|Año de construcción|Baujahr|Année de construction
anyBeds|Any bedrooms|Будь-яка кількість спалень|Cualquier número|Beliebige Schlafzimmer|Toutes chambres
min|Min. price|Мін. ціна|Precio mín.|Mindestpreis|Prix min.
max|Max. price|Макс. ціна|Precio máx.|Höchstpreis|Prix max.
reset|Reset filters|Скинути фільтри|Restablecer filtros|Filter zurücksetzen|Réinitialiser
sort|Sort by|Сортувати|Ordenar|Sortieren|Trier
newest|Newest|Найновіші|Más recientes|Neueste|Les plus récents
priceLow|Price: low to high|Ціна: від низької|Precio ascendente|Preis aufsteigend|Prix croissant
priceHigh|Price: high to low|Ціна: від високої|Precio descendente|Preis absteigend|Prix décroissant
found|properties found|об’єктів знайдено|propiedades encontradas|Immobilien gefunden|biens trouvés
view|View property|Переглянути об’єкт|Ver propiedad|Immobilie ansehen|Voir le bien
empty|No properties found.|Об’єкти не знайдено.|No se encontraron propiedades.|Keine Immobilien gefunden.|Aucun bien trouvé.
emptyHint|Try adjusting your filters.|Спробуйте змінити фільтри.|Pruebe otros filtros.|Ändern Sie Ihre Filter.|Essayez de modifier vos filtres.
addFav|Add to favorites|Додати до обраного|Añadir a favoritos|Zur Merkliste hinzufügen|Ajouter aux favoris
removeFav|Remove from favorites|Видалити з обраного|Quitar de favoritos|Aus Merkliste entfernen|Retirer des favoris
addCompare|Add to comparison|Додати до порівняння|Añadir a comparación|Zum Vergleich hinzufügen|Ajouter au comparatif
removeCompare|Remove from comparison|Видалити з порівняння|Quitar de comparación|Aus Vergleich entfernen|Retirer du comparatif
compareLimit|You can compare up to three properties.|Можна порівняти до трьох об’єктів.|Puede comparar hasta tres propiedades.|Sie können bis zu drei Immobilien vergleichen.|Vous pouvez comparer trois biens au maximum.
favSub|Your personal collection of exceptional homes.|Ваша особиста колекція виняткових осель.|Su colección personal de hogares excepcionales.|Ihre persönliche Auswahl außergewöhnlicher Häuser.|Votre collection personnelle de demeures d’exception.
favEmpty|Your favorites are empty.|У вас поки немає обраних об’єктів.|Aún no tiene favoritos.|Ihre Merkliste ist leer.|Vos favoris sont vides.
compareSub|Compare up to three properties side by side.|Порівняйте до трьох об’єктів поруч.|Compare hasta tres propiedades.|Vergleichen Sie bis zu drei Immobilien.|Comparez jusqu’à trois biens côte à côte.
compareEmpty|Select properties to start comparing.|Оберіть об’єкти для порівняння.|Seleccione propiedades para comparar.|Wählen Sie Immobilien zum Vergleich aus.|Sélectionnez des biens à comparer.
clear|Clear all|Очистити все|Borrar todo|Alles löschen|Tout effacer
remove|Remove|Видалити|Eliminar|Entfernen|Retirer
price|Price|Ціна|Precio|Preis|Prix
back|Back to properties|До каталогу|Volver a propiedades|Zurück zu Immobilien|Retour aux biens
overview|Property overview|Огляд нерухомості|Descripción del inmueble|Immobilienübersicht|Présentation du bien
amenities|Amenities|Зручності|Comodidades|Ausstattung|Équipements
schedule|Schedule a viewing|Записатися на перегляд|Programar una visita|Besichtigung vereinbaren|Planifier une visite
contactAgent|Contact an agent|Зв’язатися з агентом|Contactar con un agente|Makler kontaktieren|Contacter un agent
photos|View all photos|Усі фотографії|Ver todas las fotos|Alle Fotos ansehen|Voir toutes les photos
prev|Previous photo|Попереднє фото|Foto anterior|Vorheriges Foto|Photo précédente
next|Next photo|Наступне фото|Foto siguiente|Nächstes Foto|Photo suivante
close|Close|Закрити|Cerrar|Schließen|Fermer
aboutSub|A personal approach to extraordinary real estate.|Індивідуальний підхід до виняткової нерухомості.|Un enfoque personal para propiedades extraordinarias.|Persönliche Beratung für außergewöhnliche Immobilien.|Une approche personnelle de l’immobilier d’exception.
mission|Our philosophy|Наша філософія|Nuestra filosofía|Unsere Philosophie|Notre philosophie
missionText|AUREL Estate is a fictional European agency concept built around considered architecture, attentive service and a curated property collection.|AUREL Estate — вигадана концепція європейського агентства, заснована на продуманій архітектурі, уважному сервісі та добірній колекції нерухомості.|AUREL Estate es un concepto ficticio de agencia europea basado en arquitectura cuidada, servicio atento y una colección seleccionada.|AUREL Estate ist ein fiktives europäisches Agenturkonzept mit durchdachter Architektur, aufmerksamem Service und einer ausgewählten Kollektion.|AUREL Estate est un concept fictif d’agence européenne, axé sur l’architecture, le service attentif et une collection soignée.
team|Meet our experts|Познайомтеся з командою|Conozca a nuestros expertos|Unser Expertenteam|Rencontrez nos experts
founder|Founder & CEO|Засновник і директор|Fundador y director|Gründer und Geschäftsführer|Fondateur et directeur
advisor|Senior Property Advisor|Старший консультант|Asesora inmobiliaria sénior|Senior-Immobilienberaterin|Conseillère immobilière senior
consultant|Luxury Real Estate Consultant|Консультант елітної нерухомості|Consultor inmobiliario de lujo|Berater für Luxusimmobilien|Consultant en immobilier de luxe
agentBio1|International property strategy and personal advisory.|Міжнародна нерухомість та персональні консультації.|Estrategia inmobiliaria internacional y asesoría personal.|Internationale Immobilienstrategie und persönliche Beratung.|Stratégie immobilière internationale et conseil personnalisé.
agentBio2|Specialist in distinctive French and Italian homes.|Спеціалістка з нерухомості Франції та Італії.|Especialista en propiedades de Francia e Italia.|Spezialistin für französische und italienische Immobilien.|Spécialiste des biens français et italiens.
agentBio3|Focused on Spain, Portugal and Austria.|Спеціаліст з Іспанії, Португалії та Австрії.|Especialista en España, Portugal y Austria.|Spezialist für Spanien, Portugal und Österreich.|Spécialiste de l’Espagne, du Portugal et de l’Autriche.
contactTitle|Let's start a conversation.|Почнімо розмову.|Empecemos a conversar.|Beginnen wir ein Gespräch.|Entamons la conversation.
contactSub|Tell us what you're looking for. Explore the demonstration form below.|Розкажіть, що ви шукаєте. Спробуйте демонстраційну форму.|Cuéntenos qué busca. Pruebe el formulario de demostración.|Erzählen Sie uns, was Sie suchen. Testen Sie das Demoformular.|Dites-nous ce que vous recherchez. Essayez le formulaire de démonstration.
name|Full name|Ім’я та прізвище|Nombre completo|Vollständiger Name|Nom complet
email|Email address|Електронна пошта|Correo electrónico|E-Mail-Adresse|Adresse e-mail
message|Message|Повідомлення|Mensaje|Nachricht|Message
date|Preferred date|Бажана дата|Fecha preferida|Wunschdatum|Date souhaitée
send|Send inquiry|Надіслати запит|Enviar consulta|Anfrage senden|Envoyer la demande
formNote|Demo only. Nothing is sent or stored.|Лише демонстрація. Дані не надсилаються і не зберігаються.|Solo demostración. No se envían ni guardan datos.|Nur Demo. Es werden keine Daten gesendet oder gespeichert.|Démonstration uniquement. Aucune donnée envoyée ni conservée.
sent|Your demo inquiry is ready. No message has been sent.|Ваш демонстраційний запит готовий. Повідомлення не надіслано.|Su consulta de demostración está lista. No se ha enviado ningún mensaje.|Ihre Demoanfrage ist fertig. Es wurde keine Nachricht gesendet.|Votre demande de démonstration est prête. Aucun message n’a été envoyé.
demo|Portfolio demonstration. All listings, agents and prices are fictional. AI imagery is illustrative; some images are reused. No real transactions.|Демонстраційне портфоліо. Об’єкти, агенти та ціни вигадані. Зображення ШІ ілюстративні; деякі повторюються. Без реальних угод.|Demostración de portafolio. Bienes, agentes y precios ficticios. Imágenes de IA ilustrativas; algunas se repiten. Sin transacciones reales.|Portfolio-Demo. Angebote, Makler und Preise sind fiktiv. KI-Bilder dienen zur Illustration; einige werden wiederverwendet. Keine echten Transaktionen.|Démo de portfolio. Biens, agents et prix fictifs. Images IA illustratives, certaines réutilisées. Aucune transaction réelle.
rateNote|Indicative demo currency rates.|Демонстраційні курси валют.|Tipos de cambio de demostración.|Beispielhafte Wechselkurse.|Taux de change de démonstration.
menu|Menu|Меню|Menú|Menü|Menu
language|Language|Мова|Idioma|Sprache|Langue
currency|Currency|Валюта|Moneda|Währung|Devise
Apartment|Apartment|Квартира|Apartamento|Wohnung|Appartement
Penthouse|Penthouse|Пентхаус|Ático|Penthouse|Penthouse
Villa|Villa|Вілла|Villa|Villa|Villa
Paris|Paris|Париж|París|Paris|Paris
Milan|Milan|Мілан|Milán|Mailand|Milan
Barcelona|Barcelona|Барселона|Barcelona|Barcelona|Barcelone
Monaco|Monaco|Монако|Mónaco|Monaco|Monaco
Lisbon|Lisbon|Лісабон|Lisboa|Lissabon|Lisbonne
Vienna|Vienna|Відень|Viena|Wien|Vienne
France|France|Франція|Francia|Frankreich|France
Italy|Italy|Італія|Italia|Italien|Italie
Spain|Spain|Іспанія|España|Spanien|Espagne
Portugal|Portugal|Португалія|Portugal|Portugal|Portugal
Austria|Austria|Австрія|Austria|Österreich|Autriche
pool|Private pool|Приватний басейн|Piscina privada|Privater Pool|Piscine privée
terrace|Terrace or balcony|Тераса або балкон|Terraza o balcón|Terrasse oder Balkon|Terrasse ou balcon
interior|Premium finishes|Преміальне оздоблення|Acabados de lujo|Hochwertige Ausstattung|Finitions haut de gamme
light|Natural light|Природне освітлення|Luz natural|Tageslicht|Lumière naturelle
garden|Garden|Сад|Jardín|Garten|Jardin
cityView|City views|Вид на місто|Vistas urbanas|Stadtblick|Vue sur la ville
seaView|Coastal views|Вид на узбережжя|Vistas al litoral|Küstenblick|Vue sur le littoral
notFound|Property not found.|Об’єкт не знайдено.|Propiedad no encontrada.|Immobilie nicht gefunden.|Bien introuvable.
testimonials|Client perspectives|Відгуки клієнтів|Opiniones de clientes|Kundenstimmen|Avis clients
testimonialNote|Fictional testimonials for the portfolio.|Вигадані відгуки для портфоліо.|Testimonios ficticios para el portafolio.|Fiktive Kundenstimmen für das Portfolio.|Témoignages fictifs pour le portfolio.
quote1|A considered, calm approach to finding a home.|Виважений, спокійний підхід до пошуку дому.|Un enfoque atento y tranquilo para encontrar un hogar.|Ein durchdachter, ruhiger Ansatz zur Immobiliensuche.|Une approche réfléchie et sereine pour trouver un foyer.
quote2|An inspiring collection with remarkable attention to detail.|Натхненна колекція з винятковою увагою до деталей.|Una colección inspiradora con gran atención al detalle.|Eine inspirierende Kollektion mit viel Liebe zum Detail.|Une collection inspirante, attentive aux détails.
quote3|A truly personal experience from start to finish.|Справді персональний досвід від початку до кінця.|Una experiencia realmente personal de principio a fin.|Ein persönliches Erlebnis von Anfang bis Ende.|Une expérience vraiment personnelle du début à la fin.`;
for(const line of rows.split('\n')){const [key,...vals]=line.split('|');dictionary[key]=Object.fromEntries(languages.map((l,i)=>[l,vals[i]]));}
const descriptions=[
['Classic Parisian proportions, ornate mouldings and a beautifully balanced salon.','Класичні паризькі пропорції, ліпнина та гармонійна вітальня.','Proporciones parisinas clásicas, molduras y un salón equilibrado.','Klassische Pariser Proportionen, Stuck und ein harmonischer Salon.','Proportions parisiennes classiques, moulures et salon harmonieux.'],
['A rooftop sanctuary with generous terraces and refined contemporary interiors.','Затишна резиденція на даху з терасами та сучасними інтер’єрами.','Un refugio en la azotea con terrazas e interiores refinados.','Ein Rückzugsort auf dem Dach mit Terrassen und modernen Innenräumen.','Un refuge sur les toits, avec terrasses et intérieurs contemporains.'],
['Italian craftsmanship meets a restrained palette and generous windows.','Італійська майстерність поєднується зі стриманою палітрою та великими вікнами.','Artesanía italiana, tonos sobrios y amplios ventanales.','Italienisches Handwerk, dezente Farben und großzügige Fenster.','Artisanat italien, palette sobre et grandes fenêtres.'],
['Contemporary lines, open living spaces and a private urban retreat.','Сучасні лінії, відкриті простори та приватна міська резиденція.','Líneas contemporáneas, espacios abiertos y un retiro urbano.','Moderne Linien, offene Wohnräume und ein privater Stadtrückzugsort.','Lignes contemporaines, espaces ouverts et retraite urbaine privée.'],
['A Mediterranean villa with warm stone, generous outdoor living and a private pool.','Середземноморська вілла з теплим каменем, терасами та приватним басейном.','Villa mediterránea con piedra cálida, terrazas y piscina privada.','Mediterrane Villa mit warmem Stein, Terrassen und privatem Pool.','Villa méditerranéenne en pierre chaleureuse, terrasses et piscine privée.'],
['An intimate Mediterranean home with a garden and sun-filled rooms.','Затишний середземноморський дім із садом і сонячними кімнатами.','Un hogar mediterráneo íntimo con jardín y habitaciones soleadas.','Ein mediterranes Haus mit Garten und sonnigen Räumen.','Une demeure méditerranéenne intime avec jardin et pièces lumineuses.'],
['A refined coastal penthouse with generous spaces and a private terrace.','Вишуканий пентхаус на узбережжі з просторими кімнатами та терасою.','Ático costero refinado con espacios amplios y terraza privada.','Elegantes Penthouse an der Küste mit großzügigen Räumen und Terrasse.','Penthouse côtier raffiné, spacieux, avec terrasse privée.'],
['Elegant living in the heart of Monaco with a quiet, private atmosphere.','Елегантне життя в серці Монако з тихою приватною атмосферою.','Vida elegante en el corazón de Mónaco, con privacidad y calma.','Elegantes Wohnen im Herzen Monacos mit Ruhe und Privatsphäre.','Une vie élégante au cœur de Monaco, calme et intime.'],
['An airy contemporary residence inspired by the Atlantic landscape.','Світла сучасна резиденція, натхненна атлантичним пейзажем.','Residencia contemporánea luminosa inspirada en el Atlántico.','Luftige moderne Residenz, inspiriert von der Atlantiklandschaft.','Résidence contemporaine lumineuse inspirée du paysage atlantique.'],
['A welcoming apartment with natural textures and a relaxed city lifestyle.','Привітна квартира з природними фактурами та спокійним міським життям.','Apartamento acogedor con texturas naturales y vida urbana relajada.','Einladende Wohnung mit natürlichen Texturen und entspanntem Stadtleben.','Appartement accueillant, textures naturelles et vie urbaine détendue.'],
['Historic elegance reimagined with restrained modern comfort.','Історична елегантність у поєднанні зі стриманим сучасним комфортом.','Elegancia histórica reinterpretada con confort moderno.','Historische Eleganz neu interpretiert mit modernem Komfort.','Élégance historique réinterprétée dans un confort moderne.'],
['A gracious family residence with a private garden and elegant proportions.','Вишукана сімейна резиденція з приватним садом і гармонійними пропорціями.','Residencia familiar elegante con jardín privado y proporciones armoniosas.','Elegantes Familienhaus mit privatem Garten und harmonischen Proportionen.','Élégante résidence familiale avec jardin privé et proportions harmonieuses.']];
