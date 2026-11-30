import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Seo } from "../components/Seo";
import { ADDRESS, OWNER_NAME, PHONE, PHONE_DISPLAY, PRIVACY_EMAIL, VAT_NUMBER } from "../lib/business";

const LAST_UPDATE = "30 novembre 2026";
// Il paragrafo sulle statistiche compare solo quando Umami è attivo (vedi lib/analytics.ts).
const ANALYTICS_ACTIVE = Boolean(import.meta.env.VITE_UMAMI_WEBSITE_ID);

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-margarine text-2xl text-pizzario-green-dark sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

export default function Privacy() {
  return (
    <div className="min-h-screen bg-pizzario-beige text-pizzario-brown">
      <Seo
        title="Privacy e cookie | PizzaRio San Giovanni Rotondo"
        description="Come PizzaRio tratta i dati di chi visita pizzariosgr.it: statistiche anonime senza cookie, mappa Google su richiesta, contatti telefonici e diritti degli utenti."
        canonical="/privacy/"
      />

      <header className="border-b border-pizzario-green/20 bg-pizzario-beige">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="inline-flex min-h-11 items-center gap-2 rounded-full px-2 font-montserrat text-sm font-bold text-pizzario-brown transition hover:text-pizzario-red">
            <ArrowLeft className="size-5" aria-hidden="true" />
            Torna al sito
          </Link>
          <img src="/images/icons/logo-pizzario.webp" alt="PizzaRio" className="h-9 w-auto sm:h-11" width="600" height="140" />
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-10 px-4 py-10 font-montserrat text-base leading-relaxed sm:px-6 sm:py-14 [&_a]:font-semibold [&_a]:text-pizzario-red [&_a]:underline [&_a]:decoration-pizzario-red/40 [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc">
        <div>
          <h1 className="font-margarine text-4xl leading-tight sm:text-5xl">Privacy e cookie</h1>
          <p className="mt-3 text-sm text-pizzario-brown/70">Ultimo aggiornamento: {LAST_UPDATE}</p>
          <p className="mt-4">
            Questa pagina spiega quali dati vengono trattati quando visiti pizzariosgr.it, perché e quali sono i tuoi diritti,
            come previsto dal Regolamento UE 2016/679 (GDPR).
          </p>
        </div>

        <Block title="Chi è il titolare">
          <p>
            {OWNER_NAME}, {ADDRESS.street}, {ADDRESS.postalCode} {ADDRESS.city} ({ADDRESS.province})
            {VAT_NUMBER && <>, P.IVA {VAT_NUMBER}</>}.
          </p>
          <p>
            Per qualsiasi domanda sulla privacy:{" "}
            {PRIVACY_EMAIL && <><a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a> oppure </>}
            telefono <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>.
          </p>
        </Block>

        <Block title="Quali dati trattiamo">
          <ul className="space-y-3">
            <li>
              <strong>Dati tecnici di navigazione.</strong> Il sito è ospitato da Netlify, che registra nei log del server l'indirizzo IP,
              la pagina richiesta, data e ora e il tipo di browser. Servono a far funzionare il sito e a proteggerlo da abusi.
            </li>
            {ANALYTICS_ACTIVE && <li>
              <strong>Statistiche anonime.</strong> Usiamo Umami per sapere quante persone visitano il sito e quali pulsanti usano di più
              (per esempio "Chiama" o "Menu"). Umami non usa cookie, non salva l'indirizzo IP e non permette di riconoscere chi visita il sito.
            </li>}
            <li>
              <strong>Mappa di Google.</strong> La mappa nella sezione Contatti si carica solo se premi "Mostra la mappa". Da quel momento Google
              riceve alcuni dati di navigazione (come l'indirizzo IP) e può impostare propri cookie, secondo la{" "}
              <a href="https://policies.google.com/privacy?hl=it" target="_blank" rel="noopener noreferrer">privacy policy di Google</a>.
            </li>
            <li>
              <strong>Contatti.</strong> Se ci chiami o ci scrivi sui social, usiamo il tuo numero o il tuo profilo solo per rispondere,
              gestire prenotazioni e ordini da asporto.
            </li>
          </ul>
          <p>Il sito non ha moduli di registrazione o pagamento e non raccoglie altri dati personali.</p>
        </Block>

        <Block title="Perché e su quale base">
          <ul className="space-y-2">
            <li>Far funzionare il sito e proteggerlo{ANALYTICS_ACTIVE && ", e capire in forma anonima come viene usato"}: legittimo interesse (art. 6.1.f GDPR).</li>
            <li>Rispondere a chiamate e messaggi e gestire prenotazioni e ordini: richiesta dell'interessato (art. 6.1.b GDPR).</li>
            <li>Mostrare la mappa di Google: tua scelta esplicita, con il clic su "Mostra la mappa".</li>
          </ul>
        </Block>

        <Block title="A chi arrivano i dati">
          <p>
            Ai fornitori che ci aiutano a gestire il sito: Netlify (hosting){ANALYTICS_ACTIVE && ", Umami (statistiche anonime)"} e, solo se apri la mappa, Google.
            Alcuni di questi fornitori hanno sede negli Stati Uniti: in quel caso il trasferimento avviene con le garanzie previste dal GDPR,
            come il Data Privacy Framework UE-USA o le clausole contrattuali standard. Non vendiamo né cediamo i dati a nessuno.
          </p>
        </Block>

        <Block title="Per quanto tempo">
          <p>
            I log tecnici restano per il tempo stabilito da Netlify per sicurezza e funzionamento.{ANALYTICS_ACTIVE && " Le statistiche sono anonime e aggregate."}
            I dati dei contatti li teniamo solo per il tempo necessario a gestire la tua richiesta.
          </p>
        </Block>

        <Block title="Cookie">
          <p>
            Il sito non usa cookie di profilazione né cookie di statistica. Salva solo nel tuo browser, per la durata della visita, il fatto
            che hai chiuso l'avviso della merenda scolastica, così non ricompare. I cookie di Google si attivano solo se scegli di aprire la mappa.
            Per questo non serve un banner per il consenso.
          </p>
        </Block>

        <Block title="I tuoi diritti">
          <p>
            Puoi chiedere in qualsiasi momento di accedere ai tuoi dati, correggerli, cancellarli, limitarne l'uso o opporti al trattamento
            (artt. 15–22 GDPR), scrivendo ai contatti indicati sopra. Se ritieni che i tuoi dati siano trattati in modo non corretto puoi
            presentare reclamo al{" "}
            <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">Garante per la protezione dei dati personali</a>.
          </p>
        </Block>
      </main>
    </div>
  );
}
