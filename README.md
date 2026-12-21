<div align="center">

<img src="docs/icon.png" width="128" alt="Icona di Dueffe Home">

# Dueffe Home

**Tutti i progetti di Flavio, in un solo posto.**

Un piccolo store personale, per Android e per il web, che raccoglie app, giochi, strumenti e gist pubblicati su [GitHub](https://github.com/carellice).

<a href="https://github.com/carellice/dueffe-home/releases/latest"><img src="https://img.shields.io/github/v/release/carellice/dueffe-home?label=Scarica%20APK&style=for-the-badge&color=FFD84D&labelColor=11100D" alt="Scarica l'APK"></a>
<a href="https://carellice.github.io/dueffe-home/"><img src="https://img.shields.io/badge/Apri-versione%20web-FFB800?style=for-the-badge&labelColor=11100D" alt="Apri la versione web"></a>

<img src="https://img.shields.io/badge/Android-8.0%2B-B8AA8D?style=flat-square&labelColor=11100D" alt="Android 8.0+">
<img src="https://img.shields.io/badge/Kotlin-Jetpack%20Compose-B8AA8D?style=flat-square&labelColor=11100D" alt="Kotlin e Jetpack Compose">

</div>

<p align="center">
  <img src="docs/screenshots/chiaro.png" width="24%" alt="Home in tema chiaro">
  <img src="docs/screenshots/tablet.png" width="68%" alt="Catalogo e scheda affiancati su tablet">
</p>

## Ecosistema D

Nella Home trovi tutte le app della famiglia D in una sola sezione. Seleziona [Vedi tutte](https://carellice.github.io/dueffe-home/#/esplora?cat=ecosistema-d) per filtrare il catalogo. D Launcher mantiene il pacchetto Android `app.kanso` per gli aggiornamenti delle installazioni esistenti.

![Le tredici icone dell’ecosistema D](docs/ecosistema-d.png)

## Su Android

La Home mette in evidenza l’ultima app D aggiornata. Sotto la griglia delle app trovi le altre categorie e le uscite recenti. In **Esplora** puoi cercare un progetto e filtrare per categoria o piattaforma. Ogni scheda raccoglie anteprime, note di rilascio, download e collegamenti. Nella sezione **Gist** puoi leggere e copiare gli script.

Sui tablet la navigazione si sposta sul lato sinistro. A partire da 910 dp di larghezza puoi aprire una scheda accanto al catalogo. Il tema chiaro usa testi scuri su fondi avorio e il tema scuro conserva gli accenti dorati.

In **Info → Controlla aggiornamenti** puoi scaricare l’APK di Dueffe Home e aprire l’installazione di Android. Quando è disponibile una nuova versione compare anche un avviso in Home.

## Sul web

[Apri Dueffe Home](https://carellice.github.io/dueffe-home/) e usa il catalogo con il mouse, il touch o la tastiera. Premi `/` o `Ctrl+K` per cercare. Nelle anteprime usa le frecce per cambiare immagine ed `Esc` per chiudere. Puoi condividere il link di una ricerca con i filtri già impostati.

![Sito su desktop](docs/screenshots/web.png)

Ogni giorno GitHub Actions aggiorna `catalog.json` a partire dai repository pubblici, dalle release e dai Gist. L’app conserva una copia del catalogo per la consultazione offline.

## Struttura

| Percorso | Contenuto |
|---|---|
| `app/` | App Android (Kotlin, Jetpack Compose, Coil) |
| `web/` | Versione web |
| `tools/build-catalog.mjs` | Generatore del catalogo dai dati GitHub |
| `tools/catalog-overrides.json` | Categorie, progetti in evidenza, nomi e piattaforme corretti a mano |
| `catalog/catalog.json` | Copia del catalogo inclusa nell'APK |
| `rilascia.bat` | Pubblica una nuova release |
| `DS.md` | Design system Dueffe: token, tipografia, movimento e componenti da riusare in altre app |

## Pubblicare una release

Doppio clic su **`rilascia.bat`**. Lo script:

1. incrementa la versione (`rilascia.bat minor` o `major` per salti più grandi);
2. aggiorna il catalogo incluso nell'APK;
3. compila l'APK firmato;
4. crea commit e tag, li invia a GitHub e pubblica la release con l'APK allegato.

Serve la cartella privata `.release/` con la chiave di firma (`dueffe-home.jks` e `signing.properties`): non è nel repository, va conservata con un backup. Senza la stessa chiave Android rifiuta gli aggiornamenti.

Requisiti sul PC: Git, GitHub CLI autenticata, JDK 17+, Node.js e Android SDK.

## Licenza

MIT — Flavio Ceccarelli
