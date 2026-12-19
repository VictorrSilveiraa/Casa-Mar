import type { Content } from "../types";

/**
 * Politique de confidentialité et Conditions d’utilisation en français (19/12/2026), traduites de lib/legal.ts :
 * mêmes sections, mêmes faits. Vouvoiement. Écrire avec des espaces normaux : fr.ts applique frenchTypography à tout.
 */
export const frLegal: Content["legal"] = {
  overline: "Informations légales",
  updated: "Dernière mise à jour",
  toc: "Sur cette page",
  summary: "En bref",
  related: "À lire aussi",
  identity: {
    label: "Identification et contact",
    name: "Nom",
    document: "CNPJ (numéro fiscal)",
    address: "Adresse",
    phone: "Téléphone et WhatsApp",
    whatsapp: "Écrire sur WhatsApp",
    email: "E-mail",
    instagram: "Instagram",
  },
};

export const frPrivacyPage: Content["privacyPage"] = {
  metadata: {
    title: "Politique de confidentialité | Casa Praiamar, Acaraú, Brésil",
    description: "Comment Casa Praiamar traite les données personnelles sur son site et lors des échanges par WhatsApp, téléphone et Instagram, conformément à la loi brésilienne sur la protection des données (LGPD).",
    imageAlt: "Chaise longue tressée sur la pelouse face à la mer, avec des cocotiers et des kites dans le ciel",
  },
  title: "Politique de confidentialité",
  lead: "Comment nous traitons les informations des personnes qui visitent ce site et de celles qui échangent avec notre équipe, en toute transparence et conformément à la loi générale brésilienne sur la protection des données personnelles (Lei 13.709/2018, LGPD).",
  summary: [
    "Le site n’utilise ni cookies, ni outils de mesure d’audience, ni publicité.",
    "Nous ne vendons, ne louons et ne cédons aucune donnée personnelle.",
    "Ce que vous nous envoyez par WhatsApp, par téléphone ou sur Instagram sert à vous répondre et à organiser votre séjour.",
    "Vous pouvez demander à tout moment l’accès à vos données, leur rectification ou leur suppression.",
  ],
  sections: [
    {
      id: "controlador",
      title: "Qui est responsable de vos données",
      body: [
        "Cette Politique de confidentialité explique comment Casa Praiamar, maison de plage pour séjours sur la plage d’Arpoeiras, à Acaraú (Ceará, Brésil), traite les données personnelles sur ce site, dans toutes ses langues, et dans les canaux de contact qui y sont indiqués.",
        "Au sens de la LGPD, Casa Praiamar est la responsable du traitement de ces données, c’est-à-dire celle qui décide pourquoi et comment elles sont traitées. Ses informations d’identification figurent ci-dessous.",
      ],
    },
    {
      id: "abrangencia",
      title: "À qui s’applique cette politique",
      body: [
        "Elle s’applique à toutes les personnes qui visitent le site et à celles qui contactent Casa Praiamar par les canaux qui y sont indiqués : WhatsApp, téléphone et Instagram.",
        "Elle ne s’applique pas aux sites et applications de tiers qui peuvent être ouverts depuis le site, comme Google Maps, Waze, WhatsApp et Instagram. Ces services ont leurs propres politiques, que nous vous invitons à lire.",
      ],
    },
    {
      id: "dados",
      title: "Quelles données nous traitons",
      body: [
        "Nous ne traitons que ce qui est nécessaire au fonctionnement du site et pour vous répondre :",
        {
          items: [
            { term: "Données de navigation.", text: "Lorsque vous accédez au site, le serveur d’hébergement enregistre automatiquement des informations techniques, comme l’adresse IP, la date et l’heure de l’accès, la page demandée, le navigateur et le système d’exploitation." },
            { term: "Recherche d’itinéraire sur la carte.", text: "Si vous saisissez un point de départ sur la carte de la localisation, ce texte et les coordonnées du lieu choisi sont envoyés à notre serveur et à un service cartographique pour calculer le trajet jusqu’à la maison. Nous ne conservons pas cette information et ne l’associons pas à vous." },
            { term: "Données que vous nous envoyez.", text: "Lorsque vous échangez avec notre équipe, nous recevons ce que vous choisissez de partager, comme votre nom, votre numéro de téléphone, votre nom d’utilisateur, les dates envisagées, le nombre de voyageurs et le contenu des messages." },
            { term: "Données du séjour.", text: "Si un séjour est convenu, nous pouvons demander les informations nécessaires pour formaliser la réservation et respecter nos obligations légales, comme le nom complet et une pièce d’identité des voyageurs." },
          ],
        },
        "Le site ne comporte ni formulaire, ni inscription, ni espace de connexion, ni paiement en ligne. Nous ne demandons aucune donnée sensible, comme les données de santé, la religion, l’origine raciale ou la biométrie, et nous vous prions de ne pas en envoyer.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies et technologies similaires",
      body: [
        "Le site n’utilise aucun cookie, propre ou tiers, et n’enregistre rien dans le stockage de votre navigateur. Il n’utilise pas non plus d’outils de mesure d’audience, de pixels de réseaux sociaux ni de publicité.",
        "Les polices, les photos et les autres fichiers sont servis par le site lui-même. La seule ressource tierce chargée pendant la navigation est la carte de la localisation, expliquée dans « Avec qui nous partageons ».",
        "Si nous utilisons un jour des cookies qui ne sont pas strictement nécessaires, cette politique sera mise à jour au préalable et nous vous demanderons votre consentement lorsque la loi l’exige.",
      ],
    },
    {
      id: "finalidades",
      title: "Pourquoi nous utilisons les données et sur quelle base légale",
      body: [
        "Chaque usage repose sur une base légale prévue à l’article 7 de la LGPD :",
        {
          items: [
            { term: "Faire fonctionner le site en toute sécurité :", text: "afficher les pages, prévenir les abus et les attaques, corriger les erreurs. Bases légales : intérêt légitime (art. 7, IX) et respect d’une obligation légale (art. 7, II)." },
            { term: "Calculer l’itinéraire jusqu’à la maison :", text: "répondre à la recherche que vous avez vous-même faite sur la carte. Base légale : intérêt légitime, au bénéfice du visiteur lui-même (art. 7, IX)." },
            { term: "Répondre à votre message :", text: "répondre à vos questions, vous communiquer dates et conditions et préparer une proposition de séjour. Base légale : mesures précontractuelles prises à votre demande (art. 7, V)." },
            { term: "Formaliser et assurer le séjour :", text: "confirmer la réservation, accueillir les voyageurs et fournir les services convenus. Bases légales : exécution d’un contrat (art. 7, V) et respect d’une obligation légale ou réglementaire (art. 7, II)." },
            { term: "Conserver des registres et défendre nos droits :", text: "garder les documents fiscaux, les contrats et les journaux d’accès pendant les durées légales et les utiliser, si nécessaire, dans une procédure. Bases légales : respect d’une obligation légale (art. 7, II) et exercice régulier de droits (art. 7, VI)." },
          ],
        },
        "Nous n’utilisons pas vos données pour des décisions automatisées, du profilage ou de la publicité. Si nous souhaitons un jour vous envoyer des nouvelles, ce ne sera qu’avec votre consentement, que vous pourrez retirer à tout moment.",
      ],
    },
    {
      id: "compartilhamento",
      title: "Avec qui nous partageons",
      body: [
        "Nous ne vendons, ne louons et ne cédons aucune donnée personnelle. Elles ne passent par des tiers que lorsque c’est nécessaire aux finalités ci-dessus, et toujours dans la mesure minimale :",
        {
          items: [
            { term: "Hébergement du site :", text: "Vercel Inc., qui gère les serveurs et le réseau de diffusion du site et enregistre les données de navigation." },
            { term: "Carte de la localisation :", text: "OpenFreeMap, qui transmet les images de la carte directement à votre navigateur et reçoit donc votre adresse IP ; et Geoapify, qui calcule l’itinéraire à partir du point de départ saisi. Geoapify reçoit cette demande de notre serveur, et non de votre navigateur." },
            { term: "Canaux de contact :", text: "WhatsApp et Instagram, de Meta Platforms, et votre opérateur téléphonique, lorsque vous choisissez de nous joindre par ces moyens. L’usage de ces services est régi par leurs propres conditions et politiques." },
            { term: "Liens externes :", text: "Google Maps, Waze, Instagram et le profil de la maison sur Google ne reçoivent vos données que lorsque vous cliquez sur leurs liens et ouvrez ces services." },
            { term: "Autorités :", text: "les organismes publics et les tribunaux, en cas d’obligation légale ou de décision de justice, ou pour la défense des droits de Casa Praiamar." },
          ],
        },
      ],
    },
    {
      id: "transferencia",
      title: "Transferts internationaux",
      body: [
        "Certains de ces prestataires disposent de serveurs hors du Brésil, par exemple aux États-Unis et dans l’Union européenne. Dans ces cas, le transfert a lieu dans les conditions de l’article 33 de la LGPD, avec des prestataires qui offrent des garanties de protection des données compatibles avec la loi brésilienne.",
      ],
    },
    {
      id: "retencao",
      title: "Combien de temps nous conservons les données",
      body: [
        {
          items: [
            { term: "Journaux d’accès au site :", text: "pendant la durée prévue par la politique de l’hébergeur et, lorsque la loi l’exige, pendant au moins six mois, conformément au cadre civil brésilien de l’internet (Lei 12.965/2014, art. 15)." },
            { term: "Recherche d’itinéraire :", text: "elle n’est pas conservée par Casa Praiamar ; la demande sert uniquement à répondre à la recherche." },
            { term: "Échanges avec notre équipe :", text: "pendant le temps nécessaire pour traiter votre demande et suivre le séjour. Vous pouvez en demander la suppression à tout moment." },
            { term: "Données du séjour et documents fiscaux :", text: "pendant les durées exigées par la législation civile, fiscale et de protection des consommateurs." },
          ],
        },
        "À l’issue de ces durées, les données sont supprimées ou anonymisées, sauf lorsque la loi permet de les conserver (art. 16 de la LGPD).",
      ],
    },
    {
      id: "seguranca",
      title: "Comment nous protégeons les données",
      body: [
        "Le site n’est servi que par une connexion chiffrée (HTTPS). Les clés d’accès aux services externes sont conservées sur le serveur, hors de portée du navigateur, et l’accès aux canaux de contact est réservé à l’équipe responsable.",
        "Aucun système n’est totalement à l’abri des défaillances. En cas d’incident de sécurité susceptible d’entraîner un risque ou un préjudice important, nous en informerons les personnes concernées et l’Autorité nationale brésilienne de protection des données (ANPD), comme le prévoit l’article 48 de la LGPD.",
      ],
    },
    {
      id: "direitos",
      title: "Vos droits",
      body: [
        "La LGPD (art. 18) vous garantit, à tout moment et gratuitement :",
        {
          items: [
            "la confirmation que nous traitons vos données et l’accès à celles-ci ;",
            "la rectification des données incomplètes, inexactes ou obsolètes ;",
            "l’anonymisation, le blocage ou la suppression des données inutiles, excessives ou traitées en violation de la loi ;",
            "la portabilité de vos données vers un autre prestataire, sur demande expresse ;",
            "la suppression des données traitées avec votre consentement ;",
            "l’information sur les personnes avec qui nous partageons vos données ;",
            "l’information sur la possibilité de refuser votre consentement et ses conséquences ;",
            "le retrait de votre consentement ;",
            "l’opposition à un traitement effectué en violation de la loi ;",
            "le réexamen des décisions prises uniquement par des moyens automatisés (nous n’en utilisons pas, mais ce droit vous reste acquis) ;",
            "le dépôt d’une réclamation auprès de l’Autorité nationale de protection des données (ANPD).",
          ],
        },
        "Si vous résidez hors du Brésil, nous traitons aussi les demandes fondées sur les lois de protection des données de votre pays, comme le Règlement général sur la protection des données de l’Union européenne (RGPD), dans la mesure où elles s’appliquent.",
      ],
    },
    {
      id: "exercer",
      title: "Comment exercer vos droits",
      body: [
        "Envoyez votre demande par les canaux indiqués dans « Contact ». Pour vous protéger, nous pouvons vous demander des informations confirmant votre identité avant d’y donner suite.",
        "Nous répondons immédiatement, sous une forme simplifiée, chaque fois que c’est possible. Si vous demandez une déclaration complète, elle vous sera envoyée dans un délai de 15 jours, comme le prévoit l’article 19 de la LGPD. Si nous ne pouvons pas donner suite à votre demande, nous vous en expliquerons la raison.",
        "Vous pouvez également déposer une réclamation auprès de l’ANPD sur le site gov.br/anpd.",
      ],
    },
    {
      id: "menores",
      title: "Enfants et adolescents",
      body: [
        "Le site s’adresse aux adultes, et les demandes et réservations doivent être faites par des personnes majeures (18 ans et plus). Les données des enfants et adolescents séjournant avec leurs parents ou responsables ne seront traitées que lorsqu’elles sont nécessaires au séjour ou exigées par la loi, toujours dans leur intérêt supérieur, comme le prévoit l’article 14 de la LGPD.",
      ],
    },
    {
      id: "alteracoes",
      title: "Modifications de cette politique",
      body: [
        "Cette politique peut être mise à jour pour tenir compte de changements du site, des services ou de la loi. La date de la dernière mise à jour figure toujours en haut de cette page, et les modifications importantes seront signalées sur le site.",
      ],
    },
    {
      id: "contato",
      title: "Contact",
      body: [
        "Vos questions, demandes et réclamations sur la confidentialité et la protection des données peuvent être adressées à Casa Praiamar par les canaux ci-dessous, qui constituent aussi le canal de communication avec les personnes concernées prévu à l’article 41 de la LGPD.",
      ],
    },
  ],
  related: { label: "Conditions d’utilisation", href: "/termos-de-uso" },
};

export const frTermsPage: Content["termsPage"] = {
  metadata: {
    title: "Conditions d’utilisation | Casa Praiamar, Acaraú, Brésil",
    description: "Conditions d’utilisation du site de Casa Praiamar, sur la plage d’Arpoeiras à Acaraú (Ceará) : demandes de séjour, canaux officiels, propriété intellectuelle, responsabilités et droit applicable.",
    imageAlt: "Chaises longues sur la pelouse devant la façade de Casa Praiamar",
  },
  title: "Conditions d’utilisation",
  lead: "Les règles d’utilisation de ce site et des informations qui y sont publiées. En naviguant, vous déclarez avoir lu et accepté ces conditions.",
  summary: [
    "Le site présente Casa Praiamar et ne prend pas de réservations : chaque séjour se convient directement avec notre équipe.",
    "Dates, tarifs et conditions ne sont valables qu’une fois confirmés par écrit par notre équipe.",
    "Les textes, les photos et la marque appartiennent à Casa Praiamar et ne peuvent être utilisés sans autorisation.",
    "Vos droits de consommateur restent pleinement garantis.",
  ],
  sections: [
    {
      id: "aceitacao",
      title: "Acceptation des conditions",
      body: [
        "Les présentes Conditions d’utilisation régissent l’accès au site de Casa Praiamar et son utilisation, dans toutes ses langues. En accédant au site ou en l’utilisant, vous acceptez ces conditions ainsi que la Politique de confidentialité, qui en fait partie. Si vous ne les acceptez pas, veuillez ne pas utiliser le site.",
        "Le site est édité par Casa Praiamar, identifiée dans « Contact », en bas de cette page.",
      ],
    },
    {
      id: "site",
      title: "Ce qu’est le site",
      body: [
        "Le site présente Casa Praiamar, maison de plage pour séjours de groupe sur la plage d’Arpoeiras, à Acaraú (Ceará, Brésil). Il réunit des informations sur la maison, les suites, les espaces et la localisation, et propose des raccourcis pour échanger avec notre équipe.",
        "Le site n’est pas une plateforme de réservation : il n’affiche pas les disponibilités, ne calcule pas de prix, n’encaisse aucun paiement et ne confirme aucun séjour.",
      ],
    },
    {
      id: "estadia",
      title: "Demande et réservation de séjour",
      body: [
        {
          items: [
            "Les boutons de réservation ouvrent une conversation WhatsApp avec notre équipe. Envoyer un message constitue une demande et ne garantit ni dates ni conditions.",
            "Les disponibilités, les tarifs, les modes de paiement, le règlement de la maison, les horaires d’arrivée et de départ et les conditions d’annulation sont communiqués par notre équipe et ne sont valables qu’une fois confirmés par écrit, dans la conversation ou dans un contrat distinct.",
            "En cas de différence entre les informations du site et les conditions confirmées pour votre séjour, les conditions confirmées prévalent.",
            "La maison accueille au maximum 24 voyageurs, dans 6 suites.",
            "La nourriture, les boissons et les produits d’hygiène personnelle ne sont pas inclus dans le séjour.",
          ],
        },
      ],
    },
    {
      id: "canais",
      title: "Canaux officiels et prévention des fraudes",
      body: [
        "Casa Praiamar ne convient de séjours que par les canaux officiels indiqués sur ce site : le numéro de téléphone et WhatsApp, le profil Instagram et l’adresse casapraiamar.com.br.",
        "Méfiez-vous des offres faites depuis d’autres numéros, profils, annonces ou sites utilisant le nom de la maison. En cas de doute, vérifiez auprès de notre équipe par les canaux officiels avant tout paiement. Casa Praiamar n’est pas responsable des accords conclus en dehors de ces canaux.",
      ],
    },
    {
      id: "informacoes",
      title: "Informations, photos et fonctionnement du site",
      body: [
        "Nous veillons à ce que les informations soient exactes et à jour. Les photos sont celles de la maison elle-même et montrent les espaces tels qu’ils sont, mais la décoration, le mobilier, la végétation ainsi que l’état de la mer et la météo peuvent varier avec le temps et les saisons.",
        "Les distances, itinéraires et temps de trajet affichés sur la carte sont des estimations de services tiers et peuvent ne pas refléter l’état réel des routes.",
        "Le site peut être indisponible pour maintenance, en raison de défaillances techniques ou pour des motifs indépendants de notre volonté, et son contenu peut changer à tout moment.",
      ],
    },
    {
      id: "uso",
      title: "Utilisation autorisée et comportements interdits",
      body: [
        "Vous pouvez librement naviguer, lire et partager les liens du site, pour un usage personnel. Il est interdit de :",
        {
          items: [
            "utiliser le site à des fins illégales ou frauduleuses, ou portant atteinte aux droits de tiers ;",
            "tenter d’accéder aux zones réservées, aux serveurs ou aux clés de services du site, ou d’en perturber le fonctionnement, notamment par des logiciels malveillants, des attaques ou un excès de requêtes automatisées ;",
            "se faire passer pour Casa Praiamar ou son équipe, ou utiliser le nom, la marque ou les photos de la maison pour proposer un hébergement, vendre des forfaits ou encaisser des paiements ;",
            "copier, reproduire ou redistribuer le contenu du site à des fins commerciales, par exemple dans des annonces sur d’autres plateformes d’hébergement, sans autorisation écrite.",
          ],
        },
      ],
    },
    {
      id: "propriedade",
      title: "Propriété intellectuelle",
      body: [
        "Le nom et la marque Casa Praiamar, le logo, le symbole, les textes, les photographies, la conception graphique et l’organisation du site appartiennent à Casa Praiamar ou sont utilisés avec l’autorisation de leurs titulaires, et sont protégés par la législation brésilienne sur le droit d’auteur (Lei 9.610/1998) et sur la propriété industrielle (Lei 9.279/1996).",
        "Les présentes conditions ne vous transfèrent ni ne vous concèdent aucun de ces droits. Pour utiliser un contenu du site, demandez l’autorisation par les canaux indiqués dans « Contact ». Les courtes citations, avec mention de la source et lien vers la page d’origine, sont les bienvenues.",
        "Les noms et marques de tiers cités sur le site, comme WhatsApp, Instagram, Google Maps et Waze, appartiennent à leurs titulaires respectifs.",
      ],
    },
    {
      id: "terceiros",
      title: "Liens et services de tiers",
      body: [
        "Le site comporte des liens et des fonctionnalités de services tiers, comme WhatsApp, Instagram, Google Maps, Waze, le profil de la maison sur Google et la carte de la localisation. Ces services ont leurs propres conditions et politiques, et Casa Praiamar ne contrôle pas et n’est pas responsable de leur contenu, de leur disponibilité ni de leur traitement des données.",
      ],
    },
    {
      id: "responsabilidade",
      title: "Limitation de responsabilité",
      body: [
        "Dans la mesure permise par la loi, Casa Praiamar n’est pas responsable :",
        {
          items: [
            "des interruptions, lenteurs ou erreurs du site dues à des défaillances techniques, à la maintenance, aux fournisseurs d’accès à internet ou à des événements indépendants de notre volonté ;",
            "des dommages causés par des logiciels malveillants provenant de sites tiers consultés depuis le site ;",
            "des décisions prises uniquement sur la base des informations du site, sans la confirmation de notre équipe ;",
            "des offres, demandes de paiement ou contenus de personnes, profils ou sites qui utilisent abusivement le nom de Casa Praiamar.",
          ],
        },
        "Rien dans les présentes conditions ne limite les droits garantis aux consommateurs par le Code brésilien de défense du consommateur (Lei 8.078/1990), ni n’exclut la responsabilité de Casa Praiamar dans les cas où la loi ne permet pas de la limiter.",
      ],
    },
    {
      id: "privacidade",
      title: "Confidentialité",
      body: [
        "Le traitement des données personnelles sur le site et lors de nos échanges est décrit dans la Politique de confidentialité, qui fait partie des présentes conditions.",
      ],
    },
    {
      id: "alteracoes",
      title: "Modification des conditions",
      body: [
        "Nous pouvons mettre à jour ces conditions pour tenir compte de changements du site, des services ou de la loi. La version en vigueur est toujours celle publiée sur cette page, avec la date de la dernière mise à jour en haut. Continuer à utiliser le site après une modification vaut acceptation de la nouvelle version.",
        "Les séjours déjà confirmés restent soumis aux conditions convenues au moment de la confirmation.",
      ],
    },
    {
      id: "gerais",
      title: "Dispositions générales",
      body: [
        {
          items: [
            "Si une disposition des présentes conditions est jugée invalide, les autres restent en vigueur.",
            "Le fait de ne pas exiger l’application d’une disposition ne vaut pas renonciation à celle-ci.",
            "Ces conditions et la Politique de confidentialité sont disponibles en portugais, en anglais, en espagnol et en français. En cas de divergence entre les versions, la version portugaise prévaut.",
          ],
        },
      ],
    },
    {
      id: "lei",
      title: "Droit applicable et juridiction",
      body: [
        "Les présentes conditions sont régies par les lois de la République fédérative du Brésil, notamment le Code de défense du consommateur (Lei 8.078/1990), le cadre civil de l’internet (Lei 12.965/2014) et la loi générale sur la protection des données (Lei 13.709/2018).",
        "Avant toute action en justice, nous vous invitons à échanger avec notre équipe : la plupart des questions se règlent par une simple conversation. À défaut d’accord, les tribunaux du ressort d’Acaraú (Ceará, Brésil) seront compétents, sans préjudice du droit du consommateur de saisir les tribunaux de son domicile.",
      ],
    },
    {
      id: "contato",
      title: "Contact",
      body: [
        "Vos questions sur ces conditions peuvent être adressées à Casa Praiamar par les canaux ci-dessous.",
      ],
    },
  ],
  related: { label: "Politique de confidentialité", href: "/politica-de-privacidade" },
};
