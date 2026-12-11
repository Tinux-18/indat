import { ExternalLink } from "components/ExternalLink/ExternalLink"
import { Link, type Locale } from "i18n/routing"
import { COMPANY, streetLine } from "lib/company"

/**
 * The privacy policy (GDPR Art. 13). It describes what the site actually does, so it must change
 * with it: a new third-party script, embed, cookie or form needs a section here.
 *
 * Checked against the code on 11 December 2026: hosting on Vercel (functions in iad1, USA),
 * Vercel Web Analytics and Speed Insights (no cookies), the Vimeo video (loads only on click),
 * email through Proton (Switzerland), the Google booking page and social links (plain links), and
 * the cookies NEXT_LOCALE (session), theme (one year, set on toggle) and Tonight's passcode cookie.
 */
export function Privacy({ locale }: { locale: Locale }) {
  const Text = TEXT[locale]
  return <Text locale={locale} />
}

const UPDATED = { en: "11 December 2026", de: "11. Dezember 2026", ro: "11 decembrie 2026" }

const VIMEO_PRIVACY = "https://vimeo.com/privacy"
const VERCEL_PRIVACY = "https://vercel.com/legal/privacy-policy"
const GOOGLE_PRIVACY = "https://policies.google.com/privacy"
const ANSPDCP = "https://www.dataprotection.ro"

const Email = () => <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>

/** Cookie names are code, not words: shown as such and read out letter by letter. */
const Code = ({ children }: { children: string }) => <code className="text-[0.95em]">{children}</code>

function English({ locale }: { locale: Locale }) {
  return (
    <>
      <h1>Privacy policy</h1>
      <p>Last updated: {UPDATED.en}</p>

      <h2>Who is responsible</h2>
      <p>
        The controller for this website is {COMPANY.name}, {streetLine(locale)}, {COMPANY.postcode} {COMPANY.locality},
        Prahova County, Romania (see the <Link href="/impressum">legal notice</Link>). For anything about your data,
        write to <Email />.
      </p>

      <h2>In short</h2>
      <p>
        This site has no ads, no tracking cookies and no user accounts. It counts visits without cookies, and the intro
        video only connects to Vimeo after you press play.
      </p>

      <h2>Hosting</h2>
      <p>
        The site is hosted by Vercel Inc. (USA). Each time you open a page, your browser sends technical data that every
        web server receives: your IP address, the date and time, the page requested, the page you came from, and your
        browser and operating system. Vercel processes this data on our behalf to deliver the site and keep it secure,
        and keeps server logs only for a short time. Legal basis: our legitimate interest in running a secure website
        (Art. 6(1)(f) GDPR).
      </p>
      <p>
        The servers are in the USA. Vercel is certified under the EU-U.S. Data Privacy Framework, for which the European
        Commission has found an adequate level of protection (Art. 45 GDPR). More in{" "}
        <ExternalLink href={VERCEL_PRIVACY}>Vercel&apos;s privacy notice</ExternalLink>.
      </p>

      <h2>Visitor statistics and loading times</h2>
      <p>
        We use Vercel Web Analytics and Vercel Speed Insights to see which pages are read and how fast they load.
        Neither sets cookies. Web Analytics records the page, the page you came from, your country, region and city, and
        your browser, operating system and device type. It tells visits apart with a hash of the request that is
        discarded after 24 hours, and stores no data that links visits to you or to your IP address. Speed Insights
        records loading-time measurements together with the page, browser, device type, operating system, network speed
        and country. Legal basis: our legitimate interest in improving the site (Art. 6(1)(f) GDPR).
      </p>

      <h2>Intro video (Vimeo)</h2>
      <p>
        The video on the home page is hosted by Vimeo.com, Inc. (USA). Until you press play, the page shows only a still
        image from our own server, and nothing is sent to Vimeo. When you press play, your browser loads Vimeo&apos;s
        player, and Vimeo receives your IP address, details about your browser and the address of our page. We tell the
        player not to track you (&quot;do not track&quot;), but Vimeo may still set cookies it needs to play the video.
        Legal basis: your consent, given by pressing play (Art. 6(1)(a) GDPR). If you don&apos;t play the video, no data
        reaches Vimeo. Vimeo is certified under the EU-U.S. Data Privacy Framework. More in{" "}
        <ExternalLink href={VIMEO_PRIVACY}>Vimeo&apos;s privacy policy</ExternalLink>.
      </p>

      <h2>Contact by email</h2>
      <p>
        If you email us, we process your address, your message and any details in it in order to answer. Our email is
        hosted by Proton AG in Switzerland, a country for which the European Commission has found an adequate level of
        data protection. Legal basis: steps before entering into a contract (Art. 6(1)(b) GDPR), or our legitimate
        interest in answering enquiries (Art. 6(1)(f) GDPR). We delete messages once they are no longer needed, unless
        commercial or tax law requires us to keep them.
      </p>

      <h2>Booking a call</h2>
      <p>
        The &quot;Book a call&quot; links open a booking page run by Google. Nothing is sent to Google until you click
        one. If you book a call, Google processes what you enter, such as your name, email address and the time you
        choose, under <ExternalLink href={GOOGLE_PRIVACY}>Google&apos;s privacy policy</ExternalLink>, and we receive
        these details to hold the call. Legal basis: steps before entering into a contract (Art. 6(1)(b) GDPR).
      </p>

      <h2>Links to social networks</h2>
      <p>
        The footer links to our profiles on LinkedIn, XING and Instagram. They are plain links: no data reaches these
        networks until you click one. After that, their own privacy policies apply.
      </p>

      <h2>Cookies and local storage</h2>
      <p>This site stores only what it needs to work the way you chose:</p>
      <ul>
        <li>
          <Code>NEXT_LOCALE</Code> (cookie, deleted when you close the browser): remembers the language the site is
          shown in.
        </li>
        <li>
          <Code>theme</Code> (cookie and local storage, one year, only once you switch between light and dark mode):
          remembers your choice.
        </li>
        <li>A login cookie for a passcode-protected private area that is not open to visitors.</li>
      </ul>
      <p>
        These are strictly necessary for features you ask for, so they need no consent (Art. 4 of Romanian Law 506/2004,
        Art. 5(3) of the ePrivacy Directive).
      </p>

      <h2>Your rights</h2>
      <p>
        You have the right to access your data (Art. 15 GDPR), to have it corrected (Art. 16) or deleted (Art. 17), to
        restrict its processing (Art. 18), to data portability (Art. 20), and to object to processing based on
        legitimate interests (Art. 21). Where processing is based on your consent, you can withdraw it at any time, for
        the future (Art. 7(3)). To use any of these rights, email <Email />.
      </p>
      <p>
        You can also complain to a data protection authority, in particular in the EU country where you live or work. In
        Romania, that is the National Supervisory Authority for Personal Data Processing (ANSPDCP), B-dul G-ral.
        Gheorghe Magheru 28-30, sector 1, 010336 Bucharest,{" "}
        <ExternalLink href={ANSPDCP}>dataprotection.ro</ExternalLink>.
      </p>

      <h2>Other information</h2>
      <p>
        You don&apos;t have to provide any personal data to use this site. We don&apos;t make automated decisions or
        build profiles. We update this policy when the site changes; the date at the top shows the current version.
      </p>
    </>
  )
}

function German({ locale }: { locale: Locale }) {
  return (
    <>
      <h1>Datenschutzerklärung</h1>
      <p>Stand: {UPDATED.de}</p>

      <h2>Verantwortlicher</h2>
      <p>
        Verantwortlich für diese Website ist die {COMPANY.name}, {streetLine(locale)}, {COMPANY.postcode}{" "}
        {COMPANY.locality}, Kreis Prahova, Rumänien (weitere Angaben im <Link href="/impressum">Impressum</Link>). Bei
        Fragen zu Ihren Daten schreiben Sie an <Email />.
      </p>

      <h2>Kurz gesagt</h2>
      <p>
        Diese Website hat keine Werbung, keine Tracking-Cookies und keine Nutzerkonten. Sie zählt Besuche ohne Cookies,
        und das Intro-Video verbindet sich erst mit Vimeo, wenn Sie auf Abspielen drücken.
      </p>

      <h2>Hosting</h2>
      <p>
        Die Website wird von Vercel Inc. (USA) gehostet. Bei jedem Seitenaufruf übermittelt Ihr Browser technische
        Daten, die jeder Webserver erhält: Ihre IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite, die zuvor besuchte
        Seite sowie Browser und Betriebssystem. Vercel verarbeitet diese Daten in unserem Auftrag, um die Website
        auszuliefern und abzusichern, und speichert Server-Logs nur kurz. Rechtsgrundlage: unser berechtigtes Interesse
        an einem sicheren Betrieb der Website (Art. 6 Abs. 1 lit. f DSGVO).
      </p>
      <p>
        Die Server stehen in den USA. Vercel ist nach dem EU-U.S. Data Privacy Framework zertifiziert, für das die
        Europäische Kommission ein angemessenes Schutzniveau festgestellt hat (Art. 45 DSGVO). Mehr dazu im{" "}
        <ExternalLink href={VERCEL_PRIVACY}>Datenschutzhinweis von Vercel</ExternalLink>.
      </p>

      <h2>Besucherstatistik und Ladezeiten</h2>
      <p>
        Wir nutzen Vercel Web Analytics und Vercel Speed Insights, um zu sehen, welche Seiten gelesen werden und wie
        schnell sie laden. Beide setzen keine Cookies. Web Analytics erfasst die Seite, die zuvor besuchte Seite, Land,
        Region und Stadt sowie Browser, Betriebssystem und Gerätetyp. Besuche werden über einen Hashwert der Anfrage
        unterschieden, der nach 24 Stunden verworfen wird; Daten, die Besuche mit Ihnen oder Ihrer IP-Adresse
        verknüpfen, werden nicht gespeichert. Speed Insights erfasst Ladezeit-Messwerte zusammen mit Seite, Browser,
        Gerätetyp, Betriebssystem, Netzwerkgeschwindigkeit und Land. Rechtsgrundlage: unser berechtigtes Interesse an
        der Verbesserung der Website (Art. 6 Abs. 1 lit. f DSGVO).
      </p>

      <h2>Intro-Video (Vimeo)</h2>
      <p>
        Das Video auf der Startseite wird von Vimeo.com, Inc. (USA) bereitgestellt. Bis Sie auf Abspielen drücken, zeigt
        die Seite nur ein Standbild von unserem eigenen Server, und es werden keine Daten an Vimeo übertragen. Wenn Sie
        auf Abspielen drücken, lädt Ihr Browser den Vimeo-Player, und Vimeo erhält Ihre IP-Adresse, Angaben zu Ihrem
        Browser und die Adresse unserer Seite. Wir weisen den Player an, Sie nicht zu verfolgen („Do Not Track“), Vimeo
        kann aber Cookies setzen, die es für die Wiedergabe braucht. Rechtsgrundlage: Ihre Einwilligung durch das
        Drücken auf Abspielen (Art. 6 Abs. 1 lit. a DSGVO). Wenn Sie das Video nicht abspielen, erreichen Vimeo keine
        Daten. Vimeo ist nach dem EU-U.S. Data Privacy Framework zertifiziert. Mehr dazu in der{" "}
        <ExternalLink href={VIMEO_PRIVACY}>Datenschutzerklärung von Vimeo</ExternalLink>.
      </p>

      <h2>Kontakt per E-Mail</h2>
      <p>
        Wenn Sie uns schreiben, verarbeiten wir Ihre Adresse, Ihre Nachricht und die Angaben darin, um zu antworten.
        Unser E-Mail-Postfach wird von der Proton AG in der Schweiz betrieben, für die die Europäische Kommission ein
        angemessenes Datenschutzniveau festgestellt hat. Rechtsgrundlage: vorvertragliche Maßnahmen (Art. 6 Abs. 1 lit.
        b DSGVO) oder unser berechtigtes Interesse an der Beantwortung von Anfragen (Art. 6 Abs. 1 lit. f DSGVO). Wir
        löschen Nachrichten, sobald sie nicht mehr gebraucht werden, es sei denn, handels- oder steuerrechtliche
        Pflichten verlangen, dass wir sie aufbewahren.
      </p>

      <h2>Terminbuchung</h2>
      <p>
        Die Links „Termin buchen“ öffnen eine Buchungsseite von Google. Bevor Sie einen davon anklicken, wird nichts an
        Google übertragen. Wenn Sie einen Termin buchen, verarbeitet Google Ihre Eingaben, etwa Name, E-Mail-Adresse und
        gewählte Uhrzeit, nach der <ExternalLink href={GOOGLE_PRIVACY}>Datenschutzerklärung von Google</ExternalLink>,
        und wir erhalten diese Angaben, um das Gespräch zu führen. Rechtsgrundlage: vorvertragliche Maßnahmen (Art. 6
        Abs. 1 lit. b DSGVO).
      </p>

      <h2>Links zu sozialen Netzwerken</h2>
      <p>
        In der Fußzeile stehen Links zu unseren Profilen bei LinkedIn, XING und Instagram. Es sind einfache Links: Bevor
        Sie einen anklicken, erreichen diese Netzwerke keine Daten. Danach gelten deren eigene Datenschutzerklärungen.
      </p>

      <h2>Cookies und lokaler Speicher</h2>
      <p>Diese Website speichert nur, was sie braucht, um so zu funktionieren, wie Sie es gewählt haben:</p>
      <ul>
        <li>
          <Code>NEXT_LOCALE</Code> (Cookie, wird beim Schließen des Browsers gelöscht): merkt sich die Sprache, in der
          die Website angezeigt wird.
        </li>
        <li>
          <Code>theme</Code> (Cookie und lokaler Speicher, ein Jahr, erst wenn Sie zwischen hellem und dunklem Modus
          wechseln): merkt sich Ihre Wahl.
        </li>
        <li>Ein Anmelde-Cookie für einen passwortgeschützten privaten Bereich, der Besuchern nicht offensteht.</li>
      </ul>
      <p>
        Diese sind für von Ihnen gewünschte Funktionen unbedingt erforderlich und brauchen daher keine Einwilligung
        (Art. 4 des rumänischen Gesetzes Nr. 506/2004, Art. 5 Abs. 3 der ePrivacy-Richtlinie).
      </p>

      <h2>Ihre Rechte</h2>
      <p>
        Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der
        Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20) sowie das Recht, Verarbeitungen zu widersprechen, die
        auf berechtigten Interessen beruhen (Art. 21). Eine Einwilligung können Sie jederzeit mit Wirkung für die
        Zukunft widerrufen (Art. 7 Abs. 3). Schreiben Sie dazu an <Email />.
      </p>
      <p>
        Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren, insbesondere in dem EU-Land, in dem
        Sie leben oder arbeiten. In Rumänien ist das die Nationale Aufsichtsbehörde für die Verarbeitung
        personenbezogener Daten (ANSPDCP), B-dul G-ral. Gheorghe Magheru 28-30, sector 1, 010336 Bukarest,{" "}
        <ExternalLink href={ANSPDCP}>dataprotection.ro</ExternalLink>.
      </p>

      <h2>Sonstiges</h2>
      <p>
        Sie müssen keine personenbezogenen Daten angeben, um diese Website zu nutzen. Es gibt keine automatisierten
        Entscheidungen und kein Profiling. Wir passen diese Erklärung an, wenn sich die Website ändert; das Datum oben
        zeigt die aktuelle Fassung.
      </p>
    </>
  )
}

function Romanian({ locale }: { locale: Locale }) {
  return (
    <>
      <h1>Politica de confidențialitate</h1>
      <p>Ultima actualizare: {UPDATED.ro}</p>

      <h2>Cine este responsabil</h2>
      <p>
        Operatorul acestui site este {COMPANY.name}, {streetLine(locale)}, {COMPANY.locality}, județul Prahova, cod
        poștal {COMPANY.postcode}, România (vezi <Link href="/impressum">informațiile legale</Link>). Pentru orice
        întrebare despre datele dumneavoastră, scrieți la <Email />.
      </p>

      <h2>Pe scurt</h2>
      <p>
        Acest site nu are reclame, nu folosește cookie-uri de urmărire și nu are conturi de utilizator. Numără vizitele
        fără cookie-uri, iar videoclipul de prezentare se conectează la Vimeo doar după ce apăsați pe redare.
      </p>

      <h2>Găzduire</h2>
      <p>
        Site-ul este găzduit de Vercel Inc. (SUA). De fiecare dată când deschideți o pagină, browserul trimite date
        tehnice pe care le primește orice server web: adresa IP, data și ora, pagina solicitată, pagina de pe care
        veniți, precum și browserul și sistemul de operare. Vercel prelucrează aceste date în numele nostru pentru a
        livra site-ul și a-l menține în siguranță și păstrează jurnalele serverului doar pentru scurt timp. Temei legal:
        interesul nostru legitim de a opera un site sigur (art. 6 alin. (1) lit. f) din GDPR).
      </p>
      <p>
        Serverele se află în SUA. Vercel este certificat în cadrul EU-U.S. Data Privacy Framework, pentru care Comisia
        Europeană a constatat un nivel adecvat de protecție (art. 45 din GDPR). Detalii în{" "}
        <ExternalLink href={VERCEL_PRIVACY}>nota de confidențialitate Vercel</ExternalLink>.
      </p>

      <h2>Statistici de vizitare și timpi de încărcare</h2>
      <p>
        Folosim Vercel Web Analytics și Vercel Speed Insights pentru a vedea ce pagini sunt citite și cât de repede se
        încarcă. Niciunul nu setează cookie-uri. Web Analytics înregistrează pagina, pagina de pe care veniți, țara,
        regiunea și orașul, precum și browserul, sistemul de operare și tipul dispozitivului. Vizitele sunt deosebite
        printr-un hash al cererii, care este șters după 24 de ore; nu sunt stocate date care să lege vizitele de
        dumneavoastră sau de adresa dumneavoastră IP. Speed Insights înregistrează măsurători ale timpului de încărcare,
        împreună cu pagina, browserul, tipul dispozitivului, sistemul de operare, viteza rețelei și țara. Temei legal:
        interesul nostru legitim de a îmbunătăți site-ul (art. 6 alin. (1) lit. f) din GDPR).
      </p>

      <h2>Videoclipul de prezentare (Vimeo)</h2>
      <p>
        Videoclipul de pe pagina principală este găzduit de Vimeo.com, Inc. (SUA). Până când apăsați pe redare, pagina
        afișează doar o imagine statică de pe serverul nostru și nu se trimite nimic către Vimeo. Când apăsați pe
        redare, browserul încarcă playerul Vimeo, iar Vimeo primește adresa IP, informații despre browser și adresa
        paginii noastre. Cerem playerului să nu vă urmărească („do not track”), dar Vimeo poate seta cookie-uri de care
        are nevoie pentru redare. Temei legal: consimțământul dumneavoastră, exprimat prin apăsarea pe redare (art. 6
        alin. (1) lit. a) din GDPR). Dacă nu redați videoclipul, nu ajung date la Vimeo. Vimeo este certificat în cadrul
        EU-U.S. Data Privacy Framework. Detalii în{" "}
        <ExternalLink href={VIMEO_PRIVACY}>politica de confidențialitate Vimeo</ExternalLink>.
      </p>

      <h2>Contact prin e-mail</h2>
      <p>
        Dacă ne scrieți, prelucrăm adresa dumneavoastră, mesajul și informațiile din el pentru a vă răspunde. E-mailul
        nostru este găzduit de Proton AG în Elveția, țară pentru care Comisia Europeană a constatat un nivel adecvat de
        protecție a datelor. Temei legal: demersuri înainte de încheierea unui contract (art. 6 alin. (1) lit. b) din
        GDPR) sau interesul nostru legitim de a răspunde solicitărilor (art. 6 alin. (1) lit. f) din GDPR). Ștergem
        mesajele când nu mai sunt necesare, cu excepția cazului în care legislația comercială sau fiscală ne obligă să
        le păstrăm.
      </p>

      <h2>Programarea unei discuții</h2>
      <p>
        Linkurile de programare deschid o pagină de rezervare a Google. Nu se trimite nimic către Google până nu dați
        clic pe unul dintre ele. Dacă faceți o programare, Google prelucrează ce introduceți, de exemplu numele, adresa
        de e-mail și ora aleasă, conform{" "}
        <ExternalLink href={GOOGLE_PRIVACY}>politicii de confidențialitate Google</ExternalLink>, iar noi primim aceste
        date pentru a ține discuția. Temei legal: demersuri înainte de încheierea unui contract (art. 6 alin. (1) lit.
        b) din GDPR).
      </p>

      <h2>Linkuri către rețele sociale</h2>
      <p>
        Subsolul paginii conține linkuri către profilurile noastre de pe LinkedIn, XING și Instagram. Sunt linkuri
        simple: nu ajung date la aceste rețele până nu dați clic pe unul dintre ele. După aceea se aplică propriile lor
        politici de confidențialitate.
      </p>

      <h2>Cookie-uri și stocare locală</h2>
      <p>Site-ul stochează doar ce îi trebuie ca să funcționeze așa cum ați ales:</p>
      <ul>
        <li>
          <Code>NEXT_LOCALE</Code> (cookie, șters la închiderea browserului): reține limba în care este afișat site-ul.
        </li>
        <li>
          <Code>theme</Code> (cookie și stocare locală, un an, doar după ce comutați între modul luminos și cel
          întunecat): reține alegerea dumneavoastră.
        </li>
        <li>
          Un cookie de autentificare pentru o zonă privată, protejată prin parolă, care nu este deschisă vizitatorilor.
        </li>
      </ul>
      <p>
        Acestea sunt strict necesare pentru funcțiile pe care le solicitați, deci nu necesită consimțământ (art. 4 din
        Legea nr. 506/2004, art. 5 alin. (3) din Directiva privind confidențialitatea și comunicațiile electronice).
      </p>

      <h2>Drepturile dumneavoastră</h2>
      <p>
        Aveți dreptul de acces la date (art. 15 din GDPR), la rectificarea (art. 16) sau ștergerea lor (art. 17), la
        restricționarea prelucrării (art. 18), la portabilitatea datelor (art. 20), precum și dreptul de a vă opune
        prelucrării bazate pe interese legitime (art. 21). Dacă prelucrarea se bazează pe consimțământ, îl puteți
        retrage oricând, pentru viitor (art. 7 alin. (3)). Pentru oricare dintre aceste drepturi, scrieți la <Email />.
      </p>
      <p>
        Puteți depune și o plângere la o autoritate de supraveghere a protecției datelor, în special în statul UE în
        care locuiți sau lucrați. În România, aceasta este Autoritatea Națională de Supraveghere a Prelucrării Datelor
        cu Caracter Personal (ANSPDCP), B-dul G-ral. Gheorghe Magheru nr. 28-30, sector 1, 010336 București,{" "}
        <ExternalLink href={ANSPDCP}>dataprotection.ro</ExternalLink>.
      </p>

      <h2>Alte informații</h2>
      <p>
        Nu sunteți obligat să furnizați date personale pentru a folosi acest site. Nu luăm decizii automate și nu creăm
        profiluri. Actualizăm această politică atunci când site-ul se schimbă; data de mai sus arată versiunea curentă.
      </p>
    </>
  )
}

const TEXT = { en: English, de: German, ro: Romanian }
