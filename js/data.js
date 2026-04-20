/* ── Qualiopi — Données complètes du référentiel ── */

const QUALIOPI_DATA = {

  /* ════════════════════════════════════════════════════
     CRITÈRES
     ════════════════════════════════════════════════════ */
  criteria: [
    {
      id: 1,
      title: 'Conditions d\'information du public sur les prestations',
      description: 'Le premier critère exige que l\'organisme de formation diffuse une information complète, transparente et accessible sur ses prestations. Cela couvre les programmes, les prérequis, les objectifs, les modalités, les tarifs, les résultats et les délais d\'accès. Pour un organisme spécialisé dans les formations réglementaires DDA/IOBSP, cela implique de communiquer clairement sur les obligations réglementaires auxquelles répondent vos formations (renouvellement annuel DDA, habilitation IOBSP, etc.).',
      indicators: [1, 2, 3]
    },
    {
      id: 2,
      title: 'Identification précise des objectifs des prestations et leur adaptation',
      description: 'Ce critère porte sur l\'analyse des besoins du bénéficiaire, la définition d\'objectifs opérationnels mesurables, la construction de contenus adaptés et le positionnement à l\'entrée. Dans le contexte DDA/IOBSP, il s\'agit de vérifier que chaque formation répond à des obligations réglementaires précises (durée minimale, thématiques imposées par l\'ACPR) et que le parcours est adapté au niveau et au métier de chaque apprenant.',
      indicators: [4, 5, 6, 7, 8]
    },
    {
      id: 3,
      title: 'Adaptation aux publics bénéficiaires des prestations et des modalités d\'accueil, d\'accompagnement, de suivi et d\'évaluation',
      description: 'Ce critère vérifie que l\'organisme met en place un accompagnement effectif tout au long du parcours : information sur les conditions de déroulement, adaptation en cours de formation, évaluation de l\'atteinte des objectifs et prévention des abandons. Pour les formations DDA, cela inclut le suivi de la présence effective (émargement), l\'évaluation des acquis en fin de formation et la délivrance de l\'attestation réglementaire.',
      indicators: [9, 10, 11, 12, 13, 14, 15, 16]
    },
    {
      id: 4,
      title: 'Adéquation des moyens pédagogiques, techniques et d\'encadrement aux prestations',
      description: 'L\'organisme doit démontrer qu\'il dispose des moyens humains, techniques et pédagogiques adaptés à ses formations. Pour un OF en finance/assurance, cela implique des formateurs compétents sur les réglementations DDA/IOBSP, des supports pédagogiques à jour des évolutions réglementaires et des outils de formation (présentiel ou e-learning) adaptés.',
      indicators: [17, 18, 19, 20]
    },
    {
      id: 5,
      title: 'Qualification et développement des connaissances et compétences des personnels',
      description: 'Ce critère impose de s\'assurer que les formateurs et l\'équipe pédagogique sont compétents et maintiennent leurs compétences à jour. Dans le domaine DDA/IOBSP, où la réglementation évolue régulièrement (directives européennes, positions ACPR, évolutions AMF), la veille et la formation continue des formateurs sont essentielles.',
      indicators: [21, 22]
    },
    {
      id: 6,
      title: 'Inscription et investissement du prestataire dans son environnement professionnel',
      description: 'L\'organisme doit démontrer qu\'il réalise une veille active (légale, réglementaire, sur les métiers, pédagogique et technologique), qu\'il prend en compte les situations de handicap, et qu\'il gère correctement la sous-traitance. Pour un OF DDA/IOBSP, la veille réglementaire ACPR/AMF est particulièrement critique.',
      indicators: [23, 24, 25, 26, 27, 28, 29]
    },
    {
      id: 7,
      title: 'Recueil et prise en compte des appréciations et des réclamations',
      description: 'Le dernier critère porte sur l\'amélioration continue : recueil des retours des parties prenantes, traitement des réclamations et mise en œuvre d\'actions correctives. C\'est le mécanisme qui permet de faire vivre votre système qualité dans la durée.',
      indicators: [30, 31, 32]
    }
  ],

  /* ════════════════════════════════════════════════════
     INDICATEURS (32)
     ════════════════════════════════════════════════════ */
  indicators: {

    /* ── CRITÈRE 1 ── */
    1: {
      id: 1,
      criterionId: 1,
      intitule: 'Information du public',
      type: 'commun',
      officiel: 'Le prestataire diffuse une information accessible au public, détaillée et vérifiable sur les prestations proposées : prérequis, objectifs, durée, modalités et délais d\'accès, tarifs, contacts, méthodes mobilisées et modalités d\'évaluation, accessibilité aux personnes handicapées.',
      explication: 'Toutes les informations essentielles sur vos formations doivent être accessibles au public AVANT l\'inscription. Cela inclut votre site web, vos plaquettes, vos fiches programmes. L\'information doit être complète (aucun élément manquant), vérifiable (preuves tangibles) et à jour.',
      importance: 'Pour un OF spécialisé DDA/IOBSP, c\'est la première impression que vous donnez. Vos prospects sont des professionnels de la finance et de l\'assurance qui doivent justifier leurs heures de formation auprès de l\'ACPR. Une information claire et professionnelle renforce votre crédibilité et facilite le processus de validation par les employeurs et les OPCO.',
      auditeurVerifie: [
        'Existence d\'un site web ou support d\'information accessible au public',
        'Présence de TOUS les éléments requis : prérequis, objectifs, durée, modalités, délais d\'accès, tarifs, contacts',
        'Mention des méthodes pédagogiques et modalités d\'évaluation',
        'Information sur l\'accessibilité aux personnes en situation de handicap',
        'Cohérence entre l\'information diffusée et les prestations réellement délivrées',
        'Mise à jour régulière des informations'
      ],
      preuves: [
        { id: 'p1-1', label: 'Site web avec pages détaillées par formation (programme DDA, programme IOBSP, etc.)' },
        { id: 'p1-2', label: 'Fiches programmes complètes (prérequis, objectifs, durée, modalités, tarifs)' },
        { id: 'p1-3', label: 'CGV accessibles et à jour' },
        { id: 'p1-4', label: 'Mentions de l\'accessibilité handicap sur les supports' },
        { id: 'p1-5', label: 'Catalogue de formations avec délais d\'accès mentionnés' },
        { id: 'p1-6', label: 'Coordonnées de contact clairement visibles' }
      ],
      exemplesDDA: 'Pour une formation DDA de 15h de renouvellement annuel, votre fiche programme doit indiquer : la durée (15h minimum réglementaire), les prérequis (être professionnel de l\'assurance soumis à la DDA), les objectifs pédagogiques par thématique (ex : « Maîtriser les évolutions du devoir de conseil »), les modalités (présentiel/distanciel synchrone/e-learning), le tarif, les délais d\'inscription, et les méthodes d\'évaluation (QCM de validation).',
      erreurs: [
        'Oublier de mentionner les délais d\'accès — c\'est un élément souvent manquant et systématiquement vérifié par l\'auditeur.',
        'Ne pas mettre à jour les tarifs ou les programmes après une évolution réglementaire.',
        'Absence de mention de l\'accessibilité handicap, même si votre OF n\'a pas encore reçu de demande.'
      ],
      ressources: [
        { label: 'Guide de lecture Qualiopi — Indicateur 1', url: 'https://travail-emploi.gouv.fr/referentiel-national-qualite-guide-de-lecture-qualiopi' }
      ],
      quiz: [
        {
          difficulty: 'decouverte',
          question: 'Parmi ces éléments, lesquels DOIVENT figurer dans l\'information publique de votre formation DDA selon l\'indicateur 1 ?',
          options: ['Uniquement le programme et le tarif', 'Prérequis, objectifs, durée, modalités, délais d\'accès, tarifs, contacts, méthodes et évaluation', 'Le programme, le CV du formateur et le tarif', 'Le programme et les avis des anciens stagiaires'],
          correct: 1,
          explanation: 'L\'indicateur 1 exige une liste précise et exhaustive : prérequis, objectifs, durée, modalités et délais d\'accès, tarifs, contacts, méthodes mobilisées, modalités d\'évaluation, ET accessibilité handicap. Oublier un seul élément peut entraîner une non-conformité.'
        },
        {
          difficulty: 'decouverte',
          question: 'À quel moment l\'information sur vos formations doit-elle être accessible au public ?',
          options: ['Au moment de la signature du contrat', 'AVANT l\'inscription, de manière proactive', 'Uniquement si le prospect en fait la demande', 'Au début de la formation'],
          correct: 1,
          explanation: 'L\'information doit être « accessible au public » de manière proactive, avant toute inscription. L\'auditeur vérifie que n\'importe qui peut accéder à ces informations sans avoir à vous contacter.'
        },
        {
          difficulty: 'mise_en_situation',
          context: 'Un courtier en assurance consulte votre site web pour inscrire ses collaborateurs à votre formation DDA 15h. Il trouve le programme et le tarif, mais pas les délais d\'accès ni les modalités d\'évaluation.',
          question: 'Cette situation est-elle conforme à l\'indicateur 1 ?',
          options: ['Oui, le programme et le tarif sont les éléments essentiels', 'Non, il manque les délais d\'accès et les modalités d\'évaluation qui sont obligatoires', 'Oui, les autres éléments peuvent être communiqués à l\'inscription', 'Non, mais uniquement parce qu\'il manque les délais d\'accès'],
          correct: 1,
          explanation: 'Les deux éléments manquent et sont tous deux obligatoires. Les délais d\'accès sont l\'élément le plus souvent oublié par les OF, et les modalités d\'évaluation sont explicitement exigées par l\'indicateur 1. L\'auditeur vérifie la COMPLETUDE de l\'information.'
        },
        {
          difficulty: 'mise_en_situation',
          context: 'Vous venez de créer votre OF et votre site web est en construction. Un prospect vous contacte par téléphone pour avoir des informations sur votre formation IOBSP.',
          question: 'Comment répondre à l\'exigence d\'information publique sans site web ?',
          options: ['Vous ne pouvez pas être conforme sans site web', 'Vous envoyez par email une fiche programme complète avec TOUS les éléments requis', 'Vous donnez les informations oralement, c\'est suffisant', 'Vous attendez que le site soit prêt pour accepter des inscriptions'],
          correct: 1,
          explanation: 'L\'indicateur 1 parle d\'information « accessible au public », pas obligatoirement d\'un site web. Une fiche programme PDF complète envoyée par email, une plaquette imprimée ou tout autre support accessible fonctionne. L\'essentiel est que TOUS les éléments soient présents et vérifiables.'
        },
        {
          difficulty: 'piege',
          question: 'Vous affichez sur votre site « Formation DDA — nous contacter pour les tarifs ». Est-ce conforme ?',
          options: ['Oui, l\'essentiel est que le tarif soit communiqué avant inscription', 'Non, le tarif doit être affiché publiquement, pas communiqué sur demande', 'Oui, si vous répondez rapidement aux demandes', 'Cela dépend du nombre de formations proposées'],
          correct: 1,
          explanation: 'L\'information doit être « accessible au public » et « détaillée ». Renvoyer vers un contact pour obtenir le tarif n\'est pas considéré comme accessible. Le tarif doit figurer directement sur le support d\'information public. C\'est un piège classique en audit.'
        },
        {
          difficulty: 'piege',
          question: 'Votre fiche programme DDA mentionne l\'accessibilité handicap ainsi : « Nous accueillons tout public ». Est-ce suffisant ?',
          options: ['Oui, cela montre votre ouverture', 'Non, il faut mentionner le contact du référent handicap et les adaptations possibles', 'Oui, si votre salle est accessible PMR', 'Non, il faut une certification handicap'],
          correct: 1,
          explanation: '« Nous accueillons tout public » est trop vague. L\'auditeur attend une mention concrète : nom et contact du référent handicap, possibilité d\'adaptation. Exemple conforme : « Accessibilité : contactez notre référent handicap [nom] à [email] pour étudier les adaptations possibles. »'
        },
        {
          difficulty: 'expert',
          context: 'Votre OF propose 3 formations : DDA 15h présentiel, DDA 15h e-learning, et IOBSP niveau 1. Vous avez une fiche programme unique « Formations réglementaires » qui regroupe les 3.',
          question: 'Cette approche est-elle conforme à l\'indicateur 1 ?',
          options: ['Oui, c\'est plus simple pour le prospect', 'Non, chaque formation doit avoir sa propre fiche avec ses propres prérequis, modalités et tarifs', 'Oui, si les 3 formations ont les mêmes objectifs', 'Cela dépend du volume de stagiaires'],
          correct: 1,
          explanation: 'L\'information doit être « adaptée » à chaque prestation. Une formation DDA présentiel et une DDA e-learning ont des modalités, des durées de séquences et des conditions de déroulement différentes. L\'IOBSP a des prérequis et objectifs totalement différents. Chaque formation = sa fiche programme dédiée.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Créer une fiche programme par formation</strong> — Pour chaque formation (DDA 15h, IOBSP niveau 1, etc.), rédigez un document contenant TOUS les éléments obligatoires : intitulé, objectifs opérationnels, prérequis, public visé, durée, modalités (présentiel/distanciel), méthodes pédagogiques, modalités d\'évaluation, tarif, délais d\'accès, contact.',
          '<strong>Publier sur votre site web</strong> — Créez une page par formation avec ces informations. Ajoutez une page « Accessibilité » mentionnant votre référent handicap et les adaptations possibles.',
          '<strong>Rédiger vos CGV</strong> — Conditions d\'inscription, de paiement, d\'annulation, de report. Rendez-les accessibles sur le site.',
          '<strong>Définir vos délais d\'accès</strong> — Indiquez clairement : « Inscription possible jusqu\'à X jours avant le début de la session » ou « Délai d\'accès moyen : X semaines ». C\'est l\'élément le plus souvent oublié.',
          '<strong>Mentionner l\'accessibilité handicap</strong> — Ajoutez sur chaque fiche programme et sur votre site : « Accessibilité : contactez notre référent handicap [votre nom] à [email] pour étudier les adaptations possibles. »'
        ],
        comment: '<p>Le plus simple : partez d\'un <strong>modèle de fiche programme</strong>. Créez un document Word ou Google Doc avec tous les champs obligatoires préremplis, et dupliquez-le pour chaque formation. Ça vous force à ne rien oublier.</p><p style="margin-top:8px;">Pour le site web, une simple page par formation suffit. Pas besoin d\'un site complexe — un site vitrine bien structuré avec les bonnes informations est parfait.</p><p style="margin-top:8px;">Pour les CGV, vous pouvez trouver des modèles en ligne (Digiforma, SmartOF en proposent), adaptez-les à votre contexte.</p>',
        verification: [
          'Prenez chaque fiche programme et cochez : prérequis ?, objectifs ?, durée ?, modalités ?, tarif ?, délais d\'accès ?, contact ?, méthodes ?, évaluation ?, accessibilité handicap ? Si un seul manque, complétez.',
          'Ouvrez votre site web en navigation privée (comme un prospect) : trouvez-vous facilement TOUTES ces informations sans avoir à vous contacter ?',
          'Vérifiez la cohérence : ce qui est écrit dans la fiche programme correspond-il exactement à ce que vous faites réellement en formation ?',
          'Vérifiez les dates : vos tarifs et programmes sont-ils à jour de la dernière évolution réglementaire ?'
        ]
      }
    },

    2: {
      id: 2,
      criterionId: 1,
      intitule: 'Indicateurs de résultats',
      type: 'commun',
      officiel: 'Le prestataire diffuse des indicateurs de résultats adaptés à la nature des prestations mises en œuvre et des publics accueillis.',
      explication: 'Vous devez publier des indicateurs chiffrés sur les résultats de vos formations : taux de satisfaction, taux de réussite aux évaluations, nombre de stagiaires formés, taux d\'abandon, etc. Ces indicateurs doivent être actualisés et adaptés à chaque type de prestation.',
      importance: 'Dans le secteur DDA/IOBSP, les employeurs et les OPCO veulent voir des résultats concrets. Des indicateurs de résultats solides (ex : « 98% de taux de réussite au QCM DDA ») renforcent votre positionnement commercial et démontrent la qualité de vos formations à l\'ACPR en cas de contrôle des obligations de formation.',
      auditeurVerifie: [
        'Publication effective des indicateurs de résultats',
        'Indicateurs adaptés à la nature des prestations (formation DDA vs IOBSP vs autres)',
        'Actualisation régulière des données (au moins annuelle)',
        'Accessibilité de ces indicateurs au public',
        'Cohérence des indicateurs avec les prestations réellement délivrées'
      ],
      preuves: [
        { id: 'p2-1', label: 'Page « Nos résultats » sur le site web avec indicateurs chiffrés' },
        { id: 'p2-2', label: 'Taux de satisfaction par formation publiés et à jour' },
        { id: 'p2-3', label: 'Taux de réussite aux évaluations (QCM DDA, etc.)' },
        { id: 'p2-4', label: 'Nombre de stagiaires formés (annuel)' },
        { id: 'p2-5', label: 'Taux d\'abandon ou d\'interruption' },
        { id: 'p2-6', label: 'Date de mise à jour visible sur les indicateurs' }
      ],
      exemplesDDA: 'Publiez sur votre site : « En 2025, nous avons formé 320 professionnels de l\'assurance en DDA, avec un taux de satisfaction de 4.7/5, un taux de réussite au QCM final de 97%, et un taux d\'abandon de 1%. » Pour l\'IOBSP : indicateurs similaires. En audit initial, si vous n\'avez pas encore d\'historique, vous pouvez présenter les indicateurs prévus et la méthodologie de collecte.',
      erreurs: [
        'Ne pas mettre à jour les indicateurs — des chiffres datant de 2 ans sont un signal d\'alerte pour l\'auditeur.',
        'Publier uniquement le taux de satisfaction sans autres indicateurs (réussite, volume, abandon).',
        'En audit initial : ne pas avoir préparé de méthodologie de collecte des indicateurs pour les futures sessions.'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'decouverte',
          question: 'Quels types d\'indicateurs de résultats devez-vous publier selon l\'indicateur 2 ?',
          options: ['Uniquement le taux de satisfaction', 'Des indicateurs variés et adaptés : satisfaction, réussite, volume, abandon', 'Uniquement le nombre de stagiaires formés', 'Les indicateurs imposés par votre OPCO'],
          correct: 1,
          explanation: 'L\'indicateur 2 demande des indicateurs « adaptés à la nature des prestations ». L\'auditeur s\'attend à voir plusieurs types d\'indicateurs : au minimum satisfaction, taux de réussite aux évaluations, volume de stagiaires et taux d\'abandon.'
        },
        {
          difficulty: 'mise_en_situation',
          context: 'Vous préparez votre audit initial Qualiopi. Vous n\'avez réalisé que 3 sessions de formation DDA avec un total de 18 stagiaires. Votre taux de satisfaction est de 4.6/5 et votre taux de réussite au QCM de 95%.',
          question: 'Comment présenter vos indicateurs de résultats ?',
          options: ['Vous ne publiez rien car l\'échantillon est trop faible', 'Vous publiez vos résultats (même sur un petit volume) ET votre méthodologie de collecte', 'Vous inventez des chiffres plus représentatifs', 'Vous attendez d\'avoir 100 stagiaires avant de publier'],
          correct: 1,
          explanation: 'En audit initial, l\'auditeur sait que vous avez peu d\'historique. Il vérifie que le PROCESSUS est en place : vous collectez, vous publiez ce que vous avez, et vous avez une méthodologie claire pour la suite. 18 stagiaires avec des résultats réels valent mieux que rien.'
        },
        {
          difficulty: 'piege',
          question: 'Vos indicateurs de résultats sont publiés sur votre site mais datent de 18 mois. Est-ce acceptable ?',
          options: ['Oui, une mise à jour tous les 2 ans suffit', 'Non, les indicateurs doivent être actualisés régulièrement, au minimum chaque année', 'Oui, si les résultats sont toujours bons', 'Cela dépend du volume d\'activité'],
          correct: 1,
          explanation: 'Des indicateurs datés de 18 mois signalent un manque de suivi. L\'auditeur vérifie la date de mise à jour. La bonne pratique est d\'actualiser après chaque session ou au minimum annuellement. La date de mise à jour doit être visible.'
        },
        {
          difficulty: 'expert',
          context: 'Vous proposez 2 formations très différentes : DDA 15h (assurance) et IOBSP niveau 1 (banque). Vous publiez un taux de satisfaction global de 4.5/5 pour l\'ensemble.',
          question: 'Est-ce conforme à l\'indicateur 2 ?',
          options: ['Oui, un indicateur global suffit', 'Non, les indicateurs doivent être adaptés à chaque type de prestation', 'Oui, si vous précisez le nombre total de stagiaires', 'Cela dépend du certificateur Qualiopi'],
          correct: 1,
          explanation: 'L\'indicateur 2 exige des résultats « adaptés à la nature des prestations ». Un taux global masque les différences entre formations. L\'auditeur attend des indicateurs par type de formation : satisfaction DDA, satisfaction IOBSP, taux de réussite DDA, etc.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Définir vos indicateurs</strong> — Choisissez au minimum 4 indicateurs : taux de satisfaction globale, taux de réussite au QCM final, nombre de stagiaires formés, taux d\'abandon/interruption.',
          '<strong>Mettre en place la collecte</strong> — Créez un questionnaire de satisfaction (Google Forms, Typeform, ou votre LMS). Prévoyez la collecte automatique des scores QCM.',
          '<strong>Créer un tableau de suivi</strong> — Un simple tableur avec une ligne par session : date, nombre de stagiaires, taux de satisfaction moyen, taux de réussite QCM, abandons.',
          '<strong>Publier les résultats</strong> — Créez une page « Nos résultats » sur votre site avec les chiffres actualisés et la date de mise à jour bien visible.',
          '<strong>Actualiser au minimum chaque année</strong> — Mettez à jour après chaque session ou au minimum annuellement. L\'auditeur vérifie la fraîcheur des données.'
        ],
        comment: '<p>En audit initial, vous n\'aurez peut-être que quelques sessions. Ce n\'est pas un problème. Présentez les résultats que vous avez + votre processus de collecte. L\'auditeur veut voir que le mécanisme est en place.</p><p style="margin-top:8px;">Votre outil de gestion (SmartOF) peut automatiser une partie de la collecte. Mais gardez un tableur de synthèse en parallèle pour avoir une vue consolidée et indépendante de l\'outil.</p>',
        verification: [
          'Allez sur votre site web : les indicateurs de résultats sont-ils visibles et à jour ?',
          'Avez-vous au moins 4 types d\'indicateurs (satisfaction, réussite, volume, abandon) ?',
          'La date de dernière mise à jour est-elle affichée ?',
          'Pour chaque indicateur, pouvez-vous retrouver les données sources (questionnaires, scores QCM) ?'
        ]
      }
    },

    3: {
      id: 3,
      criterionId: 1,
      intitule: 'Taux d\'obtention des certifications',
      type: 'certifiant',
      officiel: 'Lorsque le prestataire met en œuvre des prestations conduisant à une certification professionnelle, il informe sur les taux d\'obtention des certifications préparées, les possibilités de valider un ou des blocs de compétences, ainsi que sur les équivalences, passerelles, suites de parcours et les débouchés.',
      explication: 'Cet indicateur s\'applique uniquement si vous proposez des formations certifiantes (inscrites au RNCP ou au RS). Vous devez alors publier les taux de réussite aux certifications, les possibilités de validation partielle et les débouchés professionnels.',
      importance: 'Si vos formations DDA ou IOBSP conduisent à une certification enregistrée (et pas seulement à une attestation de formation), vous devez publier ces informations. Attention : la formation DDA de renouvellement annuel n\'est généralement pas une certification au sens RNCP/RS. En revanche, certaines habilitations IOBSP peuvent l\'être.',
      auditeurVerifie: [
        'Publication des taux d\'obtention de la certification',
        'Information sur les blocs de compétences',
        'Information sur les équivalences et passerelles',
        'Information sur les suites de parcours et débouchés'
      ],
      preuves: [
        { id: 'p3-1', label: 'Taux de réussite à la certification publiés' },
        { id: 'p3-2', label: 'Information sur les blocs de compétences sur les fiches programmes' },
        { id: 'p3-3', label: 'Description des équivalences, passerelles et suites de parcours' },
        { id: 'p3-4', label: 'Information sur les débouchés professionnels' }
      ],
      exemplesDDA: 'Si vous proposez une formation IOBSP de niveau 1 inscrite au RS, vous devez afficher sur votre site : le taux d\'obtention de la certification (ex : 94%), les blocs de compétences validables individuellement, les passerelles vers d\'autres niveaux IOBSP, et les métiers accessibles (courtier en crédit, mandataire, etc.).',
      erreurs: [
        'Confondre « attestation de formation DDA » et « certification » au sens Qualiopi — la DDA annuelle n\'est généralement pas certifiante.',
        'Oublier de mentionner les suites de parcours et les débouchés.'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'piege',
          question: 'Votre formation DDA de 15h délivre une attestation de formation obligatoire. Devez-vous publier un « taux d\'obtention de certification » ?',
          options: ['Oui, l\'attestation est une certification', 'Non, une attestation de formation n\'est pas une certification au sens RNCP/RS', 'Oui, car la formation est obligatoire', 'Cela dépend de l\'OPCO'],
          correct: 1,
          explanation: 'C\'est un piège fréquent. L\'attestation de formation DDA est un document réglementaire mais N\'EST PAS une certification au sens Qualiopi (RNCP ou RS). L\'indicateur 3 ne s\'applique que si votre formation conduit à une certification inscrite au RNCP ou au RS.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Déterminer si vos formations sont certifiantes</strong> — Vérifiez si vos formations DDA ou IOBSP conduisent à une certification inscrite au RNCP ou au RS. La formation DDA de renouvellement annuel (15h) n\'est PAS certifiante au sens Qualiopi. Certaines habilitations IOBSP peuvent l\'être.',
          '<strong>Si oui : publier les taux d\'obtention</strong> — Affichez sur votre site le taux de réussite à la certification, les blocs de compétences, les passerelles et les débouchés.',
          '<strong>Si non : désactiver cet indicateur</strong> — Dans l\'outil, allez dans Paramètres et laissez « Formations certifiantes » désactivé. Cet indicateur ne s\'applique pas à vous.'
        ],
        comment: '<p>Attention à la confusion fréquente : <strong>une attestation de formation n\'est pas une certification</strong>. Votre formation DDA délivre une attestation (obligatoire), mais ce n\'est pas une certification au sens RNCP/RS.</p><p style="margin-top:8px;">Si vous souhaitez un jour proposer des formations certifiantes, il faudra soit devenir certificateur, soit passer une convention avec un certificateur existant.</p>',
        verification: [
          'Pour chaque formation que vous proposez, répondez : conduit-elle à une certification inscrite au RNCP ou au RS ? Si la réponse est non pour toutes, cet indicateur ne vous concerne pas.',
          'Si oui : avez-vous le tableau des taux d\'obtention publié et à jour ?'
        ]
      }
    },

    /* ── CRITÈRE 2 ── */
    4: {
      id: 4,
      criterionId: 2,
      intitule: 'Analyse du besoin',
      type: 'commun',
      officiel: 'Le prestataire analyse le besoin du bénéficiaire en lien avec l\'entreprise et/ou le financeur concerné(s).',
      explication: 'Avant toute inscription, vous devez analyser le besoin spécifique du bénéficiaire et, le cas échéant, de son employeur ou financeur. Cette analyse doit être formalisée et tracée. Elle permet d\'orienter le stagiaire vers la formation adaptée à sa situation.',
      importance: 'En DDA/IOBSP, l\'analyse du besoin est cruciale car les obligations de formation varient selon le statut du professionnel (courtier, mandataire, agent général, salarié), son ancienneté et les thématiques déjà couvertes dans l\'année. Un courtier en assurance n\'a pas les mêmes besoins qu\'un mandataire d\'intermédiaire.',
      auditeurVerifie: [
        'Existence d\'un processus formalisé d\'analyse des besoins',
        'Prise en compte du besoin du bénéficiaire ET de l\'entreprise/financeur',
        'Traçabilité de l\'analyse (document écrit, échange email, questionnaire)',
        'Adéquation entre le besoin identifié et la formation proposée'
      ],
      preuves: [
        { id: 'p4-1', label: 'Questionnaire de recueil des besoins (avant inscription)' },
        { id: 'p4-2', label: 'Échanges tracés avec l\'entreprise ou le financeur (emails, CR d\'entretien)' },
        { id: 'p4-3', label: 'Fiche d\'analyse des besoins complétée par stagiaire' },
        { id: 'p4-4', label: 'Processus documenté d\'analyse des besoins dans le système qualité' }
      ],
      exemplesDDA: 'Avant d\'inscrire un professionnel à votre formation DDA, envoyez un questionnaire : Quel est votre statut (courtier, agent, mandataire) ? Quelles formations DDA avez-vous suivies cette année ? Quelles thématiques souhaitez-vous approfondir ? Avez-vous des besoins spécifiques (accessibilité, horaires) ? Tracez la réponse et archivez-la dans le dossier du stagiaire.',
      erreurs: [
        'Inscrire des stagiaires sans aucune analyse préalable — même un simple questionnaire en ligne suffit, mais il faut qu\'il existe.',
        'Ne pas tracer l\'analyse : un échange téléphonique non documenté ne vaut rien en audit.',
        'Ne pas impliquer l\'entreprise commanditaire quand c\'est elle qui finance.'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'decouverte',
          question: 'Avec qui devez-vous analyser le besoin selon l\'indicateur 4 ?',
          options: ['Uniquement avec le stagiaire', 'Avec le bénéficiaire ET l\'entreprise/financeur concerné', 'Uniquement avec l\'OPCO', 'Avec le formateur'],
          correct: 1,
          explanation: 'L\'indicateur 4 précise explicitement « en lien avec l\'entreprise et/ou le financeur ». L\'analyse du besoin est tripartite : le stagiaire, son employeur et/ou le financeur (OPCO).'
        },
        {
          difficulty: 'mise_en_situation',
          context: 'Le DRH d\'un cabinet de courtage vous appelle : « Je veux inscrire mes 15 collaborateurs à votre formation DDA. Envoyez-moi le devis. » Il est pressé et ne veut pas perdre de temps.',
          question: 'Que faites-vous ?',
          options: ['Vous envoyez le devis immédiatement pour ne pas le perdre', 'Vous envoyez le devis AVEC un questionnaire de recueil des besoins et proposez un échange rapide', 'Vous refusez tant que le questionnaire n\'est pas rempli', 'Vous envoyez le devis et faites l\'analyse des besoins après l\'inscription'],
          correct: 1,
          explanation: 'L\'approche pragmatique : envoyez le devis (il est pressé) mais joignez le questionnaire de besoins et proposez un appel de 10 minutes pour bien comprendre les attentes. L\'analyse du besoin ne doit pas bloquer le commercial, mais elle doit avoir lieu AVANT la formation, pas après.',
          learnMore: 'Astuce : intégrez le questionnaire de besoin dans votre processus d\'inscription (envoi automatique avec la confirmation). Comme ça, ce n\'est pas un frein commercial mais une étape naturelle.'
        },
        {
          difficulty: 'piege',
          question: 'Vous avez un questionnaire de recueil des besoins, mais vous ne l\'envoyez que quand l\'entreprise commande plus de 5 stagiaires. Pour les individuels, vous jugez que c\'est inutile. Est-ce conforme ?',
          options: ['Oui, les individuels connaissent leurs besoins', 'Non, l\'analyse du besoin est requise pour CHAQUE bénéficiaire', 'Oui, si l\'individuel est un professionnel expérimenté', 'Cela dépend du type de formation'],
          correct: 1,
          explanation: 'L\'indicateur 4 s\'applique à TOUS les bénéficiaires, sans exception. Un courtier individuel qui s\'inscrit lui-même a aussi un besoin spécifique (quelles thématiques ? quel niveau ? quelles formations déjà suivies cette année ?). Le questionnaire peut être léger mais il doit exister.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Créer un questionnaire de recueil des besoins</strong> — Document envoyé systématiquement avant inscription. Questions : statut ORIAS, ancienneté, formations DDA déjà suivies cette année, thématiques à approfondir, besoins spécifiques (handicap, horaires).',
          '<strong>Formaliser le processus</strong> — Documenter dans une procédure écrite : qui envoie le questionnaire, quand, comment les réponses sont analysées et transmises au formateur.',
          '<strong>Tracer les échanges avec l\'entreprise</strong> — Quand c\'est une commande entreprise, garder les emails/CR d\'entretien où vous avez discuté des besoins.',
          '<strong>Archiver dans le dossier stagiaire</strong> — Chaque stagiaire a un dossier (physique ou numérique) avec son questionnaire de besoin complété.'
        ],
        comment: '<p>Créez un Google Form ou un formulaire sur votre LMS. 5-6 questions suffisent. L\'important est qu\'il soit envoyé AVANT l\'inscription et que les réponses soient archivées. Si c\'est une commande entreprise, un simple échange email où vous demandez « quels sont les besoins de vos collaborateurs ? » et la réponse suffisent — mais il faut les garder.</p>',
        verification: [
          'Pour vos 3 dernières inscriptions, pouvez-vous retrouver le questionnaire de besoin complété ?',
          'Votre procédure d\'analyse des besoins est-elle écrite et à jour ?',
          'Quand une entreprise commande, avez-vous tracé l\'échange sur les besoins ?'
        ]
      }
    },

    5: {
      id: 5,
      criterionId: 2,
      intitule: 'Objectifs de la prestation',
      type: 'commun',
      officiel: 'Le prestataire définit les objectifs opérationnels et évaluables de la prestation.',
      explication: 'Chaque formation doit avoir des objectifs opérationnels (ce que le stagiaire sera capable de FAIRE après la formation) et ces objectifs doivent être évaluables (on peut vérifier qu\'ils sont atteints). Les objectifs doivent être distincts du contenu : « Connaître la réglementation DDA » est un contenu, « Être capable d\'appliquer le devoir de conseil conforme à la DDA » est un objectif opérationnel.',
      importance: 'Des objectifs bien formulés sont la colonne vertébrale de votre formation. Pour la DDA, ils doivent couvrir les compétences réglementaires exigées par l\'ACPR. Pour l\'IOBSP, ils doivent correspondre aux niveaux d\'habilitation visés.',
      auditeurVerifie: [
        'Objectifs formulés de manière opérationnelle (verbes d\'action)',
        'Objectifs évaluables (on peut mesurer leur atteinte)',
        'Cohérence des objectifs avec l\'analyse du besoin (indicateur 4)',
        'Objectifs distincts du simple contenu ou du programme'
      ],
      preuves: [
        { id: 'p5-1', label: 'Fiches programmes avec objectifs opérationnels (verbes d\'action : être capable de...)' },
        { id: 'p5-2', label: 'Cohérence documentée entre analyse du besoin et objectifs' },
        { id: 'p5-3', label: 'Objectifs de la convention ou du contrat de formation' },
        { id: 'p5-4', label: 'Grille d\'évaluation correspondant aux objectifs' }
      ],
      exemplesDDA: 'Pour une formation DDA de 15h, formulez vos objectifs ainsi : « À l\'issue de la formation, le stagiaire sera capable de : 1) Identifier les évolutions réglementaires DDA de l\'année en cours, 2) Appliquer le devoir de conseil renforcé dans la vente de produits d\'assurance, 3) Mettre en œuvre les procédures de lutte contre le blanchiment applicables, 4) Adapter son discours commercial au cadre réglementaire. »',
      erreurs: [
        'Confondre objectifs et programme/contenu (« Module 1 : la réglementation DDA » n\'est pas un objectif).',
        'Formuler des objectifs non évaluables (« Sensibiliser aux enjeux » — comment évalue-t-on la sensibilisation ?).',
        'Copier-coller les mêmes objectifs pour toutes les formations sans les adapter.'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'decouverte',
          question: 'Laquelle de ces formulations est un objectif pédagogique opérationnel ?',
          options: ['Comprendre la réglementation DDA', 'Module 3 : le devoir de conseil', 'Être capable d\'appliquer le devoir de conseil lors d\'un entretien de vente', 'Sensibiliser aux enjeux de la conformité'],
          correct: 2,
          explanation: '« Être capable d\'appliquer... lors d\'un entretien de vente » est opérationnel (verbe d\'action concret) ET évaluable (on peut vérifier en mise en situation). « Comprendre » et « sensibiliser » ne sont pas évaluables. « Module 3 : le devoir de conseil » est un contenu, pas un objectif.'
        },
        {
          difficulty: 'piege',
          question: 'Votre programme DDA liste 6 objectifs. Votre QCM final contient 20 questions mais ne couvre que 4 des 6 objectifs. Est-ce un problème ?',
          options: ['Non, 20 questions c\'est largement suffisant', 'Oui, chaque objectif doit être évalué par au moins une question', 'Non, si les 2 objectifs non évalués sont secondaires', 'Cela dépend du taux de réussite global'],
          correct: 1,
          explanation: 'Si un objectif n\'est évalué par aucune question, comment pouvez-vous affirmer qu\'il est « atteint » ? L\'auditeur vérifie la cohérence objectifs/évaluation. Chaque objectif listé doit pouvoir être évalué. Sinon, retirez-le ou ajoutez des questions.'
        },
        {
          difficulty: 'mise_en_situation',
          context: 'Vous rédigez les objectifs de votre nouvelle formation IOBSP niveau 2. Votre premier objectif est : « Maîtriser le cadre réglementaire de l\'intermédiation bancaire. »',
          question: 'Cet objectif est-il conforme à l\'indicateur 5 ?',
          options: ['Oui, « maîtriser » est un verbe d\'action', 'Non, « maîtriser » est trop vague — reformulez avec un verbe opérationnel évaluable', 'Oui, si vous ajoutez une évaluation', 'Cela dépend du niveau de la formation'],
          correct: 1,
          explanation: '« Maîtriser » est un verbe fourre-tout impossible à évaluer objectivement. Comment vérifiez-vous qu\'un stagiaire « maîtrise » ? Reformulez : « Être capable d\'identifier les obligations réglementaires applicables à son activité d\'IOBSP et de les appliquer dans un cas pratique de montage de dossier de crédit. »'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Reformuler tous vos objectifs avec des verbes d\'action</strong> — Remplacez « connaître », « comprendre », « sensibiliser » par « être capable de + verbe d\'action » : identifier, appliquer, mettre en œuvre, analyser, évaluer.',
          '<strong>Vérifier que chaque objectif est évaluable</strong> — Pour chaque objectif, demandez-vous : « Comment je vérifie en fin de formation que le stagiaire sait faire ça ? » Si vous ne pouvez pas répondre, l\'objectif est mal formulé.',
          '<strong>Aligner objectifs et évaluation</strong> — Chaque question de votre QCM final doit être rattachée à un objectif. Si un objectif n\'a aucune question qui l\'évalue, c\'est un problème.'
        ],
        comment: '<p>Utilisez la taxonomie de Bloom pour formuler vos objectifs. Les verbes les plus utiles pour des formations réglementaires DDA/IOBSP : identifier (les obligations), appliquer (les procédures), analyser (une situation de vente), évaluer (la conformité d\'une pratique). Évitez absolument « sensibiliser » et « comprendre » qui ne sont pas évaluables.</p>',
        verification: [
          'Relisez chaque objectif de vos fiches programmes : contient-il un verbe d\'action concret ?',
          'Pour chaque objectif, avez-vous au moins une question d\'évaluation correspondante dans votre QCM ?',
          'Vos objectifs sont-ils différents de votre programme/contenu ? (objectif ≠ contenu)'
        ]
      }
    },

    6: {
      id: 6,
      criterionId: 2,
      intitule: 'Contenus et modalités de la prestation',
      type: 'commun',
      officiel: 'Le prestataire établit les contenus et les modalités de mise en œuvre de la prestation, adaptés aux objectifs définis et aux publics bénéficiaires.',
      explication: 'Les contenus pédagogiques et les modalités (présentiel, distanciel, mixte, durée des modules, méthodes) doivent être formalisés, adaptés aux objectifs définis à l\'indicateur 5 et cohérents avec les publics identifiés.',
      importance: 'Pour la DDA, les contenus doivent couvrir les thématiques imposées par la réglementation (environnement juridique, techniques de l\'assurance, lutte anti-blanchiment, etc.) avec une durée conforme aux exigences (15h minimum/an). Les modalités doivent être adaptées aux contraintes des professionnels (sessions courtes, e-learning flexible, etc.).',
      auditeurVerifie: [
        'Programmes détaillés avec contenus séquencés',
        'Modalités clairement définies (présentiel, distanciel, durée, rythme)',
        'Adéquation contenus/objectifs',
        'Adaptation aux publics cibles',
        'Méthodes pédagogiques décrites'
      ],
      preuves: [
        { id: 'p6-1', label: 'Programmes détaillés et séquencés par module/journée' },
        { id: 'p6-2', label: 'Description des méthodes pédagogiques utilisées' },
        { id: 'p6-3', label: 'Déroulé pédagogique (timing, activités, supports)' },
        { id: 'p6-4', label: 'Scénario pédagogique pour les formations e-learning' },
        { id: 'p6-5', label: 'Convention ou contrat de formation mentionnant les modalités' }
      ],
      exemplesDDA: 'Pour votre formation DDA 15h en blended : « Jour 1 (7h présentiel) : Matinée — Évolutions réglementaires 2025 (3h, exposé interactif + cas pratiques) / Après-midi — Devoir de conseil renforcé (4h, mises en situation). Module e-learning (8h, à compléter sous 2 semaines) : 4 modules thématiques avec QCM intermédiaires. » Chaque séquence est rattachée à un objectif.',
      erreurs: [
        'Programmes vagues sans séquençage (juste une liste de thèmes sans durée ni méthodes).',
        'Pas de distinction entre les modalités présentiel et distanciel dans le déroulé.',
        'Contenus identiques pour des publics différents (courtiers vs salariés) sans adaptation.'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'mise_en_situation',
          context: 'Votre formation DDA 15h se fait en blended : 7h présentiel + 8h e-learning. Vous avez un programme détaillé pour la journée présentiel mais pour le e-learning, votre programme indique juste « 4 modules en ligne — 8h ».',
          question: 'Est-ce suffisant ?',
          options: ['Oui, le e-learning est auto-guidé', 'Non, chaque module e-learning doit avoir son propre déroulé : objectif, durée, activités, évaluation', 'Oui, si la plateforme guide le stagiaire', 'Cela dépend de la plateforme utilisée'],
          correct: 1,
          explanation: 'L\'indicateur 6 exige des contenus et modalités détaillés pour TOUTES les modalités. Pour le e-learning : chaque module doit avoir son objectif, sa durée estimée, ses activités (vidéo, quiz, lecture) et ses critères de validation. « 4 modules — 8h » est beaucoup trop vague.'
        },
        {
          difficulty: 'decouverte',
          question: 'Votre déroulé pédagogique DDA prévoit 7h de contenu pour une journée de 7h. Est-ce une bonne pratique ?',
          options: ['Oui, il faut utiliser tout le temps disponible', 'Non, il faut garder des marges d\'adaptation (30-45 min) pour s\'ajuster au groupe', 'Oui, si le contenu est bien structuré', 'Cela dépend du nombre de stagiaires'],
          correct: 1,
          explanation: 'Un déroulé trop serré ne laisse aucune place à l\'adaptation (indicateur 10). Si le groupe a des questions approfondies sur un sujet, vous êtes coincé. La bonne pratique : programmez 6h-6h15 de contenu pour 7h effectives, avec des séquences « bonus » ou des approfondissements possibles.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Rédiger un déroulé pédagogique détaillé</strong> — Pour chaque formation, un document interne avec le timing heure par heure : 9h-10h30 Séquence 1 « Évolutions réglementaires » (méthode : exposé interactif + quiz), 10h30-10h45 Pause, etc.',
          '<strong>Décrire les méthodes pédagogiques</strong> — Pour chaque séquence, indiquez la méthode : exposé, cas pratique, mise en situation, QCM intermédiaire, travail en sous-groupe, vidéo commentée.',
          '<strong>Si e-learning : créer un scénario pédagogique</strong> — Document décrivant chaque module en ligne : objectif du module, durée estimée, activités (vidéo, lecture, quiz), critère de validation.',
          '<strong>Formaliser dans la convention de formation</strong> — Les modalités (présentiel/distanciel, durée, rythme) doivent figurer dans la convention signée.'
        ],
        comment: '<p>Le déroulé pédagogique est votre outil de travail quotidien. C\'est ce document que le formateur suit pendant la session. C\'est aussi ce que l\'auditeur vous demandera de montrer. Faites-en un document vivant que vous mettez à jour après chaque session en notant ce qui a bien marché ou pas. Un simple tableau Word/Excel suffit : colonne horaire, colonne contenu, colonne méthode, colonne support utilisé.</p>',
        verification: [
          'Avez-vous un déroulé pédagogique pour CHAQUE formation, pas seulement un programme ?',
          'Chaque séquence a-t-elle une méthode pédagogique identifiée (pas juste « cours ») ?',
          'Pour le e-learning : avez-vous un scénario pédagogique par module ?',
          'La convention de formation mentionne-t-elle bien les modalités (présentiel, distanciel, durée) ?'
        ]
      }
    },

    7: {
      id: 7,
      criterionId: 2,
      intitule: 'Contenus et exigences de la certification visée',
      type: 'certifiant',
      officiel: 'Lorsque le prestataire met en œuvre des prestations conduisant à une certification professionnelle, il s\'assure de l\'adéquation du ou des contenus de la prestation aux exigences de la certification visée.',
      explication: 'Pour les formations certifiantes, les contenus doivent être alignés sur le référentiel de la certification visée. Chaque bloc de compétences du référentiel doit être couvert par le programme.',
      importance: 'Applicable uniquement si vos formations conduisent à une certification RNCP ou RS. Pour une habilitation IOBSP certifiante, vous devez démontrer que votre programme couvre intégralement le référentiel de la certification.',
      auditeurVerifie: [
        'Adéquation entre le contenu de la formation et le référentiel de certification',
        'Couverture de tous les blocs de compétences',
        'Cohérence des modalités d\'évaluation avec les exigences de la certification'
      ],
      preuves: [
        { id: 'p7-1', label: 'Tableau de correspondance programme/référentiel de certification' },
        { id: 'p7-2', label: 'Référentiel de la certification visée (fiche RNCP ou RS)' },
        { id: 'p7-3', label: 'Modalités d\'évaluation alignées sur le référentiel' }
      ],
      exemplesDDA: 'Si votre formation IOBSP niveau 1 est inscrite au RS, préparez un tableau de correspondance : chaque bloc de compétences du RS en colonne, vos modules de formation en ligne, avec indication de la couverture. Vérifiez que vos évaluations correspondent aux modalités prévues par le certificateur.',
      erreurs: [
        'Ne pas avoir le référentiel de certification à disposition lors de l\'audit.',
        'Programme qui ne couvre pas tous les blocs de compétences du référentiel.'
      ],
      ressources: [],
      quiz: [

      ],
      miseEnApplication: {
        actions: [
          '<strong>Récupérer le référentiel de certification</strong> — Téléchargez la fiche RNCP ou RS de la certification visée sur le site France Compétences.',
          '<strong>Créer un tableau de correspondance</strong> — En ligne : les blocs de compétences du référentiel. En colonne : vos modules de formation. Cochez les correspondances.',
          '<strong>Vérifier la couverture complète</strong> — Chaque bloc du référentiel doit être couvert par au moins un module. Chaque modalité d\'évaluation doit correspondre à ce que prévoit le certificateur.'
        ],
        comment: '<p>Cet indicateur ne s\'applique que si vous proposez des formations conduisant à une certification RNCP ou RS. Si vos formations DDA sont uniquement des formations obligatoires avec attestation (pas de certification RNCP/RS), cet indicateur ne s\'applique pas. Activez-le dans les paramètres uniquement si nécessaire.</p>',
        verification: [
          'Avez-vous le référentiel de certification à disposition ?',
          'Votre tableau de correspondance couvre-t-il 100% des blocs de compétences ?',
          'Vos évaluations sont-elles conformes aux modalités prévues par le certificateur ?'
        ]
      }
    },

    8: {
      id: 8,
      criterionId: 2,
      intitule: 'Positionnement à l\'entrée',
      type: 'commun',
      officiel: 'Le prestataire détermine les procédures de positionnement et d\'évaluation des acquis à l\'entrée de la prestation.',
      explication: 'Avant le démarrage de la formation, vous devez positionner chaque bénéficiaire : évaluer son niveau initial, ses acquis préalables et vérifier que les prérequis sont remplis. Ce positionnement permet d\'adapter le parcours si nécessaire.',
      importance: 'En DDA/IOBSP, le positionnement permet de vérifier que le stagiaire a bien le statut requis (professionnel de l\'assurance soumis à la DDA) et d\'identifier son niveau de connaissance pour éventuellement adapter le parcours (débutant vs expérimenté, thématiques déjà couvertes).',
      auditeurVerifie: [
        'Existence d\'une procédure de positionnement formalisée',
        'Mise en œuvre effective du positionnement avant la formation',
        'Vérification des prérequis',
        'Utilisation des résultats pour adapter le parcours si pertinent'
      ],
      preuves: [
        { id: 'p8-1', label: 'Questionnaire de positionnement (auto-évaluation ou test)' },
        { id: 'p8-2', label: 'Grille de vérification des prérequis' },
        { id: 'p8-3', label: 'Procédure documentée de positionnement' },
        { id: 'p8-4', label: 'Exemples de positionnements complétés avec adaptation du parcours' }
      ],
      exemplesDDA: 'Envoyez avant la formation un questionnaire en ligne : « Depuis combien d\'années exercez-vous dans l\'assurance ? Quel est votre statut ORIAS ? Quelles formations DDA avez-vous suivies cette année ? Évaluez votre connaissance de la LCB-FT (1 à 5). » En fonction des réponses, orientez vers le parcours adapté (ex : module LCB-FT renforcé si score faible).',
      erreurs: [
        'Pas de positionnement du tout — inscrire directement sans évaluer le niveau.',
        'Positionnement existant mais jamais utilisé pour adapter le parcours.',
        'Prérequis mentionnés dans le programme mais jamais vérifiés en pratique.'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'mise_en_situation',
          context: 'Vous envoyez un questionnaire de positionnement avant chaque formation DDA. Un courtier expérimenté (20 ans de métier) vous renvoie le questionnaire en disant « je connais tout, pas besoin de positionnement ».',
          question: 'Comment réagissez-vous ?',
          options: ['Vous le dispensez de positionnement vu son expérience', 'Vous maintenez le positionnement — il sert aussi à adapter le parcours à son profil', 'Vous annulez son inscription', 'Vous lui envoyez un test plus difficile'],
          correct: 1,
          explanation: 'Le positionnement est systématique, sans exception. Pour un profil expérimenté, il permet au formateur de savoir qu\'il a un expert dans le groupe et d\'adapter ses cas pratiques. Le positionnement ne sert pas qu\'à vérifier un niveau minimum, il sert à ADAPTER.',
          learnMore: 'Présentez le positionnement non pas comme un « test » mais comme un « outil d\'adaptation ». « Pour adapter au mieux la formation à votre profil, merci de compléter ce questionnaire. » Ça passe beaucoup mieux auprès des profils expérimentés.'
        },
        {
          difficulty: 'expert',
          context: 'Votre formation DDA s\'adresse à des professionnels déjà en exercice (obligation de formation continue). Le prérequis est « être professionnel de l\'assurance inscrit à l\'ORIAS ».',
          question: 'Comment vérifiez-vous concrètement ce prérequis ?',
          options: ['Vous faites confiance à la déclaration du stagiaire', 'Vous demandez le numéro ORIAS et le vérifiez sur le registre public orias.fr', 'Vous demandez une copie de la carte professionnelle', 'Vous ne vérifiez pas, c\'est la responsabilité de l\'employeur'],
          correct: 1,
          explanation: 'Le registre ORIAS est public et gratuit (orias.fr). Vérifier le numéro ORIAS prend 30 secondes et constitue une preuve concrète que le prérequis est rempli. L\'auditeur valorise les vérifications objectives plutôt que les simples déclarations.',
          learnMore: 'Intégrez la demande du numéro ORIAS dans votre formulaire d\'inscription. C\'est à la fois une vérification de prérequis (indicateur 8) et une information utile pour l\'attestation de formation.'
        },
        {
          difficulty: 'expert',
          context: 'Un stagiaire s\'inscrit à votre formation DDA. Son positionnement révèle qu\'il a déjà suivi 12h de formation DDA cette année avec un autre OF, sur les thématiques « environnement réglementaire » et « lutte anti-blanchiment ».',
          question: 'Que faites-vous de cette information ?',
          options: ['Rien, votre formation couvre toutes les thématiques', 'Vous adaptez son parcours pour éviter les doublons et compléter les 3h restantes sur d\'autres thématiques', 'Vous refusez l\'inscription car il a presque atteint ses 15h', 'Vous lui demandez de fournir les attestations des formations précédentes'],
          correct: 1,
          explanation: 'Le positionnement sert exactement à ça : identifier les acquis existants et adapter. Si le stagiaire a déjà couvert certaines thématiques, vous pouvez proposer un parcours complémentaire ciblé. C\'est la preuve que votre positionnement a une utilité concrète — pas juste un formulaire pour la forme.',
          learnMore: 'Demander les attestations des formations précédentes (option D) est une BONNE PRATIQUE complémentaire, mais l\'action prioritaire est l\'adaptation du parcours.'
        },
        {
          difficulty: 'piege',
          question: 'Votre questionnaire de positionnement demande au stagiaire de s\'auto-évaluer de 1 à 5 sur chaque thématique DDA. Un stagiaire se met 5/5 partout. Comment interprétez-vous ?',
          options: ['Il est expert, pas besoin d\'adaptation', 'Vous croisez avec d\'autres données (ancienneté, formations suivies) car l\'auto-évaluation seule n\'est pas fiable', 'Vous lui proposez de passer directement l\'évaluation finale', 'Vous contestez son auto-évaluation'],
          correct: 1,
          explanation: 'L\'auto-évaluation est un outil utile mais subjectif. Un bon positionnement croise plusieurs sources : l\'auto-évaluation, des questions objectives (mini-QCM), et des éléments factuels (ancienneté, formations suivies). Cela rend votre positionnement plus robuste face à l\'auditeur.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Créer un questionnaire de positionnement</strong> — Différent du questionnaire de besoin (indicateur 4). Celui-ci évalue le NIVEAU du stagiaire. Exemples : auto-évaluation sur les thématiques (1 à 5), mini-QCM de 5 questions, questions ouvertes sur les pratiques.',
          '<strong>Vérifier les prérequis</strong> — Pour la DDA : le stagiaire est-il bien un professionnel de l\'assurance inscrit à l\'ORIAS ? Pour l\'IOBSP : a-t-il le bon niveau d\'habilitation ? Intégrez ces vérifications dans votre processus d\'inscription.',
          '<strong>Utiliser les résultats</strong> — Si un stagiaire a un niveau faible sur la LCB-FT et fort sur le devoir de conseil, adaptez si possible (module complémentaire, attention particulière du formateur).',
          '<strong>Documenter la procédure</strong> — Écrivez : « Le positionnement est réalisé par [questionnaire en ligne / entretien téléphonique] avant chaque session. Les résultats sont transmis au formateur. »'
        ],
        comment: '<p>Le positionnement peut être très simple. Un formulaire en ligne de 5-10 minutes suffit. L\'essentiel est qu\'il existe, qu\'il soit systématiquement envoyé AVANT la formation, et que les résultats soient utilisés (au minimum transmis au formateur pour qu\'il connaisse le niveau du groupe). Si tous vos stagiaires ont le même profil (ex : courtiers expérimentés), le positionnement reste obligatoire mais peut être léger.</p>',
        verification: [
          'Pour vos 3 derniers stagiaires, retrouvez-vous leur questionnaire de positionnement complété ?',
          'Les prérequis sont-ils effectivement vérifiés (pas juste déclaratifs) ?',
          'Le formateur reçoit-il les résultats du positionnement AVANT la session ?'
        ]
      }
    },

    /* ── CRITÈRE 3 ── */
    9: {
      id: 9,
      criterionId: 3,
      intitule: 'Conditions de déroulement de la prestation',
      type: 'commun',
      officiel: 'Le prestataire informe les publics bénéficiaires des conditions de déroulement de la prestation.',
      explication: 'Les bénéficiaires doivent être informés des conditions concrètes de déroulement : lieu, horaires, règlement intérieur, moyens techniques requis (pour le distanciel), personne de contact, modalités d\'émargement, etc.',
      importance: 'Pour des formations DDA souvent réalisées sur une journée ou en e-learning, l\'information sur les conditions de déroulement est essentielle : les stagiaires doivent savoir exactement comment accéder à la formation, quel matériel est nécessaire, et quelles sont les règles.',
      auditeurVerifie: [
        'Communication effective des conditions de déroulement AVANT le début',
        'Convocation ou livret d\'accueil envoyé aux stagiaires',
        'Règlement intérieur communiqué',
        'Informations pratiques : lieu/lien de connexion, horaires, matériel requis'
      ],
      preuves: [
        { id: 'p9-1', label: 'Convocation envoyée aux stagiaires avec informations pratiques' },
        { id: 'p9-2', label: 'Livret d\'accueil ou email de bienvenue détaillé' },
        { id: 'p9-3', label: 'Règlement intérieur communiqué et signé' },
        { id: 'p9-4', label: 'Guide technique pour l\'accès à la plateforme e-learning' }
      ],
      exemplesDDA: 'Envoyez une convocation 10 jours avant : « Votre formation DDA — [Date] — [Lieu ou lien de connexion] — Horaires : 9h-17h — Merci de vous munir d\'un ordinateur avec webcam. Ci-joint : le programme, le règlement intérieur, le guide de connexion à notre plateforme. Contact : [nom + tel]. »',
      erreurs: [
        'Pas de convocation formelle — les stagiaires arrivent sans avoir reçu d\'information préalable.',
        'Règlement intérieur non communiqué ou non signé.',
        'Pour le e-learning : pas de guide de connexion, les stagiaires se retrouvent bloqués.'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'decouverte',
          question: 'À quel moment devez-vous informer les stagiaires des conditions de déroulement ?',
          options: ['Le jour de la formation', 'AVANT le début de la prestation', 'Uniquement si le stagiaire le demande', 'Lors de la signature du contrat uniquement'],
          correct: 1,
          explanation: 'L\'indicateur 9 exige une information AVANT le début. Le stagiaire doit pouvoir se préparer : prévoir son déplacement, installer les outils pour le distanciel, organiser son planning.'
        },
        {
          difficulty: 'mise_en_situation',
          context: 'Vous préparez la convocation pour votre prochaine session DDA présentiel. Vous envoyez un email avec la date, l\'heure et l\'adresse.',
          question: 'Votre convocation est-elle complète selon l\'indicateur 9 ?',
          options: ['Oui, les informations essentielles sont là', 'Non, il manque : le programme, le règlement intérieur, le contact en cas de question, les modalités d\'émargement', 'Oui, les détails seront donnés le jour J', 'Non, il manque uniquement le programme'],
          correct: 1,
          explanation: 'La convocation doit être COMPLÈTE : date, lieu, horaires, programme de la journée, règlement intérieur, modalités d\'émargement, matériel à prévoir, personne de contact. L\'objectif est que le stagiaire ait TOUTES les informations pour venir préparé.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Créer un modèle de convocation</strong> — Email type envoyé à chaque stagiaire avant la formation : date, horaires, lieu/lien de connexion, matériel à prévoir, programme joint, contact en cas de question.',
          '<strong>Rédiger un livret d\'accueil</strong> — Document simple (1-2 pages) : présentation de l\'OF, règlement intérieur, déroulement de la journée, modalités d\'émargement, qui contacter en cas de problème.',
          '<strong>Pour le e-learning : préparer un guide de connexion</strong> — Captures d\'écran de la plateforme, identifiants, procédure de connexion, hotline technique.',
          '<strong>Faire signer le règlement intérieur</strong> — Au début de chaque session (présentiel) ou en ligne (case à cocher avant de démarrer le e-learning).'
        ],
        comment: '<p>Automatisez l\'envoi de la convocation dans votre outil de gestion (SmartOF). Créez un modèle d\'email avec toutes les informations et les pièces jointes (programme, règlement intérieur, guide de connexion). L\'envoi doit être systématique, idéalement 7 à 10 jours avant la formation. Gardez une copie de chaque envoi.</p>',
        verification: [
          'Vos 3 derniers stagiaires ont-ils reçu une convocation avec toutes les informations pratiques ?',
          'Le règlement intérieur est-il communiqué ET signé ?',
          'Pour le e-learning : le guide de connexion est-il envoyé et à jour ?'
        ]
      }
    },

    10: {
      id: 10,
      criterionId: 3,
      intitule: 'Adaptation de la prestation',
      type: 'commun',
      officiel: 'Le prestataire met en œuvre et adapte la prestation, l\'accompagnement et le suivi aux publics bénéficiaires.',
      explication: 'La formation doit pouvoir être adaptée en cours de route en fonction des besoins qui émergent. Le formateur doit ajuster son approche, son rythme, ses exemples en fonction du groupe. L\'accompagnement et le suivi doivent être effectifs pendant toute la durée de la formation.',
      importance: 'Dans les formations DDA/IOBSP, les groupes sont souvent hétérogènes (courtiers expérimentés mélangés avec des débutants). Le formateur doit adapter son discours et ses cas pratiques. En e-learning, le suivi de la progression et la relance des stagiaires en retard sont essentiels.',
      auditeurVerifie: [
        'Capacité effective d\'adaptation en cours de formation',
        'Suivi de la progression des stagiaires',
        'Accompagnement individualisé si nécessaire',
        'Traces de l\'adaptation réalisée'
      ],
      preuves: [
        { id: 'p10-1', label: 'CR de formation mentionnant les adaptations réalisées' },
        { id: 'p10-2', label: 'Suivi de progression e-learning avec relances' },
        { id: 'p10-3', label: 'Échanges tracés avec les stagiaires (questions, accompagnement)' },
        { id: 'p10-4', label: 'Évaluations intermédiaires permettant l\'ajustement' }
      ],
      exemplesDDA: 'En présentiel DDA : le formateur note dans son CR que le groupe avait des questions approfondies sur la LCB-FT, il a donc rallongé cette séquence et raccourci la partie sur la fiscalité déjà bien maîtrisée. En e-learning : votre plateforme montre que 3 stagiaires n\'ont pas terminé le module 2 après 5 jours → vous leur envoyez un email de relance personnalisé.',
      erreurs: [
        'Formation 100% figée sans aucune marge d\'adaptation possible.',
        'En e-learning : aucun suivi de progression ni relance.',
        'Pas de trace des adaptations réalisées.'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'mise_en_situation',
          context: 'Vous animez une formation DDA présentiel de 7h. À la pause du matin, vous constatez que le groupe est très hétérogène : 3 courtiers expérimentés qui s\'ennuient et 5 nouveaux qui sont perdus.',
          question: 'Que faites-vous pour respecter l\'indicateur 10 (adaptation) ?',
          options: ['Vous continuez normalement, le programme est prévu ainsi', 'Vous adaptez : scindez un exercice en sous-groupes par niveau, ajustez le rythme, notez l\'adaptation dans votre CR', 'Vous demandez aux expérimentés de partir plus tôt', 'Vous proposez aux débutants de revenir une autre fois'],
          correct: 1,
          explanation: 'L\'indicateur 10 attend exactement ça : adapter en temps réel et le documenter. Scinder en sous-groupes, proposer des cas pratiques de niveaux différents, ajuster le rythme — tout est bon. L\'essentiel est de TRACER l\'adaptation dans votre compte-rendu de session.',
          learnMore: 'C\'est aussi la preuve que votre positionnement (indicateur 8) aurait pu être plus fin : si vous aviez identifié les niveaux en amont, vous auriez pu constituer des groupes homogènes ou adapter le déroulé dès le départ.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Prévoir des marges d\'adaptation dans le déroulé</strong> — Ne programmez pas 7h de contenu pour 7h de formation. Gardez 30-45 min de marge pour adapter au groupe.',
          '<strong>Faire remplir un CR de session au formateur</strong> — Après chaque session, le formateur note : ce qui a été adapté et pourquoi (ex : « groupe demandeur sur LCB-FT, rallongé de 30 min, réduit la partie fiscalité »).',
          '<strong>En e-learning : mettre en place un suivi de progression</strong> — Votre plateforme doit montrer qui a fait quoi. Définissez des alertes (ex : stagiaire n\'a pas commencé après 5 jours → relance).',
          '<strong>Tracer les relances</strong> — Gardez les emails de relance envoyés aux stagiaires en retard.'
        ],
        comment: '<p>L\'adaptation n\'est pas de tout changer à chaque session. C\'est la capacité à ajuster quand c\'est nécessaire, et à le documenter. Un simple formulaire post-session pour le formateur (« Qu\'avez-vous adapté ? Pourquoi ? ») suffit. En e-learning, le suivi de progression est automatique dans la plupart des LMS — configurez juste les alertes.</p>',
        verification: [
          'Avez-vous des CR de session montrant des adaptations concrètes ?',
          'En e-learning : pouvez-vous montrer des exemples de relances envoyées à des stagiaires en retard ?',
          'Votre déroulé pédagogique prévoit-il des marges d\'adaptation ?'
        ]
      }
    },

    11: {
      id: 11,
      criterionId: 3,
      intitule: 'Atteinte des objectifs',
      type: 'commun',
      officiel: 'Le prestataire évalue l\'atteinte par les publics bénéficiaires des objectifs de la prestation.',
      explication: 'À la fin de la formation, vous devez évaluer si les objectifs pédagogiques définis à l\'indicateur 5 ont été atteints. L\'évaluation doit être formalisée et tracée. Les résultats doivent être communiqués au bénéficiaire.',
      importance: 'En DDA/IOBSP, l\'évaluation finale est souvent un QCM réglementaire. C\'est cette évaluation qui permet de valider que le stagiaire a bien acquis les compétences et de délivrer l\'attestation de formation réglementaire. L\'attestation est la preuve que le professionnel a rempli son obligation.',
      auditeurVerifie: [
        'Existence d\'une évaluation formelle en fin de formation',
        'Cohérence entre l\'évaluation et les objectifs définis',
        'Communication des résultats aux bénéficiaires',
        'Traçabilité des résultats (archivage)'
      ],
      preuves: [
        { id: 'p11-1', label: 'QCM d\'évaluation finale avec barème' },
        { id: 'p11-2', label: 'Résultats individuels archivés' },
        { id: 'p11-3', label: 'Attestation de formation délivrée avec mention des objectifs atteints' },
        { id: 'p11-4', label: 'Grille d\'évaluation cohérente avec les objectifs du programme' }
      ],
      exemplesDDA: 'QCM final de 20 questions couvrant les objectifs de la formation DDA. Seuil de validation : 70%. Le stagiaire reçoit ses résultats détaillés et son attestation de formation mentionnant la durée, les thématiques et le résultat. En cas d\'échec, proposez un rattrapage ou une session complémentaire.',
      erreurs: [
        'Pas d\'évaluation formelle — distribuer les attestations sans vérifier les acquis.',
        'QCM sans lien avec les objectifs pédagogiques.',
        'Résultats non communiqués aux stagiaires.',
        'Attestation sans mention des objectifs atteints.'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'mise_en_situation',
          context: 'Un stagiaire termine votre QCM final DDA avec un score de 55% (seuil de validation : 70%). Il vous dit qu\'il a besoin de son attestation pour son employeur cette semaine.',
          question: 'Que faites-vous ?',
          options: ['Vous délivrez l\'attestation quand même vu l\'urgence', 'Vous informez du résultat, proposez un rattrapage rapide, et ne délivrez l\'attestation qu\'après validation', 'Vous baissez le seuil à 50% exceptionnellement', 'Vous lui donnez les bonnes réponses et lui refaites passer le QCM'],
          correct: 1,
          explanation: 'Délivrer une attestation sans validation est une faute professionnelle ET une non-conformité Qualiopi. L\'indicateur 11 exige que l\'atteinte des objectifs soit évaluée. Proposez un rattrapage (refaire le QCM après révision, session complémentaire). Communiquez avec l\'employeur si nécessaire sur le délai.',
          learnMore: 'Prévoyez dans vos CGV et votre règlement intérieur le cas d\'échec au QCM et les modalités de rattrapage. Ça évite les situations de pression le jour J.'
        },
        {
          difficulty: 'decouverte',
          question: 'Votre QCM final DDA comporte 20 questions. Combien d\'objectifs pédagogiques minimum doivent être couverts par ces questions ?',
          options: ['Au moins 5', 'TOUS les objectifs listés dans le programme', 'Au moins la moitié des objectifs', 'Il n\'y a pas de règle'],
          correct: 1,
          explanation: 'L\'indicateur 11 exige que l\'atteinte des objectifs soit évaluée. Si votre programme liste 6 objectifs, vos 20 questions doivent couvrir les 6 objectifs. Un objectif non évalué = un objectif dont on ne peut pas prouver l\'atteinte.'
        },
        {
          difficulty: 'decouverte',
          question: 'Quel document devez-vous obligatoirement délivrer après une formation DDA ?',
          options: ['Un diplôme', 'Une attestation de formation mentionnant durée, thématiques et résultat de l\'évaluation', 'Un certificat de compétences', 'Un relevé de notes'],
          correct: 1,
          explanation: 'L\'attestation de formation est le document obligatoire en DDA. Elle doit mentionner : identité du stagiaire, intitulé de la formation, dates, durée effective, objectifs, résultat de l\'évaluation. C\'est cette attestation que le professionnel présente en cas de contrôle ACPR.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Créer un QCM final aligné sur les objectifs</strong> — Chaque question doit évaluer un objectif pédagogique. Créez un tableau de correspondance objectif/questions.',
          '<strong>Définir un seuil de validation</strong> — Ex : 70% de bonnes réponses. Documentez ce seuil et ce qui se passe en cas d\'échec (rattrapage, session complémentaire).',
          '<strong>Archiver les résultats individuels</strong> — Pour chaque stagiaire : score au QCM, détail des réponses, date.',
          '<strong>Créer un modèle d\'attestation conforme</strong> — L\'attestation doit mentionner : nom du stagiaire, intitulé de la formation, dates, durée, objectifs atteints, résultat de l\'évaluation. C\'est un document réglementaire pour la DDA.'
        ],
        comment: '<p>Votre QCM DDA est à la fois votre outil d\'évaluation Qualiopi ET le justificatif réglementaire pour l\'ACPR. Utilisez un outil en ligne (Google Forms, votre LMS) qui archive automatiquement les résultats. L\'attestation de formation est OBLIGATOIRE en DDA — elle prouve que le professionnel a rempli son obligation de formation. Préparez un modèle Word que vous personnalisez pour chaque stagiaire.</p>',
        verification: [
          'Chaque objectif pédagogique est-il évalué par au moins une question du QCM ?',
          'Votre seuil de validation est-il documenté ?',
          'Pour vos 3 derniers stagiaires, retrouvez-vous leur score QCM et leur attestation ?',
          'Votre attestation contient-elle tous les éléments obligatoires ?'
        ]
      }
    },

    12: {
      id: 12,
      criterionId: 3,
      intitule: 'Engagement des bénéficiaires et prévention des ruptures',
      type: 'commun',
      officiel: 'Le prestataire décrit et met en œuvre les mesures pour favoriser l\'engagement des bénéficiaires et prévenir les ruptures de parcours.',
      explication: 'Vous devez avoir des dispositifs concrets pour favoriser l\'assiduité, maintenir la motivation et prévenir les abandons. Cela inclut le suivi des présences, les relances en cas d\'absence, et les solutions en cas de difficulté.',
      importance: 'En DDA, l\'assiduité est réglementaire : les heures de formation doivent être effectivement réalisées. Un stagiaire qui abandonne en cours de formation n\'aura pas son attestation et ne remplira pas son obligation réglementaire. Le suivi des présences (émargement) est critique.',
      auditeurVerifie: [
        'Dispositifs de suivi de l\'assiduité en place',
        'Mesures de prévention des abandons',
        'Actions correctives en cas de décrochage',
        'Traçabilité des mesures mises en œuvre'
      ],
      preuves: [
        { id: 'p12-1', label: 'Feuilles d\'émargement (présentiel) ou logs de connexion (e-learning)' },
        { id: 'p12-2', label: 'Procédure de relance en cas d\'absence ou de retard' },
        { id: 'p12-3', label: 'Exemples de relances effectuées (emails, appels)' },
        { id: 'p12-4', label: 'Dispositif d\'accompagnement en cas de difficulté documenté' }
      ],
      exemplesDDA: 'Émargement numérique matin et après-midi en présentiel. Pour le e-learning : la plateforme trace le temps passé par module. Alerte automatique si un stagiaire n\'a pas terminé 50% du parcours à mi-période. Email de relance personnalisé J+3 et J+7. Si difficulté technique, hotline disponible.',
      erreurs: [
        'Pas d\'émargement ou logs de connexion — impossible de prouver les heures effectives.',
        'Aucune procédure de relance — les abandons ne sont pas détectés.',
        'En e-learning : aucun dispositif anti-décrochage (le stagiaire peut ne jamais se connecter sans que personne ne le remarque).'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'piege',
          context: 'Votre formation DDA e-learning de 8h est hébergée sur votre LMS. Le stagiaire peut la suivre à son rythme sur 3 semaines.',
          question: 'Concernant le suivi, votre LMS enregistre automatiquement le temps passé. Est-ce suffisant pour l\'indicateur 12 (engagement) ?',
          options: ['Oui, le tracking automatique suffit', 'Non, il faut aussi un dispositif de relance active en cas de retard ou de non-connexion', 'Oui, si le temps minimum est paramétré', 'Non, il faut un émargement en plus du tracking'],
          correct: 1,
          explanation: 'Le tracking automatique est nécessaire mais pas suffisant. L\'indicateur 12 exige des « mesures pour favoriser l\'engagement et prévenir les ruptures ». Concrètement : des alertes automatiques si un stagiaire ne s\'est pas connecté après X jours, des emails de relance, un contact téléphonique si pas de réponse. Le PROCESSUS de relance doit être documenté.'
        },
        {
          difficulty: 'expert',
          context: 'Vous réalisez des formations DDA en e-learning asynchrone. Un stagiaire a terminé les 8h de modules en 2h30 (il a accéléré les vidéos et cliqué rapidement sur les quiz).',
          question: 'Ce temps de 2h30 est-il recevable comme « heures de formation DDA » au regard de l\'obligation réglementaire ?',
          options: ['Oui, il a terminé tous les modules', 'Non, la DDA impose un temps effectif de formation — le temps réel doit correspondre à la durée prévue', 'Oui, s\'il a réussi le QCM final', 'Cela dépend de l\'ACPR'],
          correct: 1,
          explanation: 'L\'obligation DDA est de 15h de formation EFFECTIVE par an. 2h30 pour un programme de 8h n\'est pas du temps effectif. Votre plateforme doit empêcher l\'accélération (durée minimale par module, temps incompressible sur les vidéos). L\'ACPR peut considérer que l\'obligation n\'est pas remplie, et l\'auditeur Qualiopi peut relever une non-conformité sur l\'émargement/le suivi (indicateur 12).',
          learnMore: 'Configurez votre LMS : temps minimum par module, vidéos non accélérables, questions intermédiaires obligatoires avant de passer au module suivant. C\'est une obligation réglementaire DDA, pas juste Qualiopi.'
        },
        {
          difficulty: 'piege',
          question: 'Pour vos formations présentiel, vous utilisez un émargement numérique matin et après-midi. Un stagiaire est présent le matin mais absent l\'après-midi sans prévenir. Que devez-vous tracer ?',
          options: ['Juste l\'émargement du matin, rien de plus', 'L\'émargement du matin, l\'absence de l\'après-midi, votre tentative de contact et la suite donnée', 'L\'émargement du matin et une note « parti l\'après-midi »', 'Rien, le stagiaire gère sa présence'],
          correct: 1,
          explanation: 'L\'indicateur 12 (prévention des ruptures) et l\'indicateur 9 (conditions de déroulement) imposent un suivi actif. Vous devez : noter l\'absence, tenter de contacter le stagiaire, informer l\'entreprise le cas échéant, et proposer une solution (session de rattrapage). Tout doit être tracé.'
        },
        {
          difficulty: 'mise_en_situation',
          context: 'Votre formation DDA e-learning dure 3 semaines. Après 10 jours, vous constatez que 4 stagiaires sur 12 n\'ont pas encore commencé.',
          question: 'Que faites-vous concrètement ?',
          options: ['Vous attendez la fin des 3 semaines', 'Email de relance J+10, appel téléphonique J+14 si pas de connexion, information de l\'employeur J+18', 'Vous prolongez le délai d\'accès', 'Vous envoyez un email groupé de rappel'],
          correct: 1,
          explanation: 'La relance doit être progressive et personnalisée (pas un email groupé impersonnel). Documentez chaque étape : email de relance avec date, appel avec note du résultat, information de l\'employeur. C\'est exactement ce que l\'auditeur veut voir comme preuve d\'engagement actif.'
        },
        {
          difficulty: 'expert',
          question: 'Vous êtes en audit de surveillance (18 mois après l\'initial). L\'auditeur vous demande les émargements de vos 5 dernières sessions. Pour une session, le stagiaire a signé le matin mais vous avez oublié l\'émargement de l\'après-midi. Quel est le risque ?',
          options: ['Aucun, une session sur 5 est acceptable', 'Non-conformité mineure sur l\'indicateur 12, car vous ne pouvez pas prouver la durée effective', 'Non-conformité majeure entraînant le retrait de Qualiopi', 'L\'auditeur vous demandera juste de corriger pour la prochaine fois'],
          correct: 1,
          explanation: 'Un émargement incomplet = vous ne pouvez pas prouver la durée effective de formation. C\'est une non-conformité (généralement mineure si c\'est isolé) sur le suivi des bénéficiaires. L\'auditeur vous demandera une action corrective. Si c\'est systématique, ça peut devenir majeur.'
        },
        {
          difficulty: 'piege',
          context: 'Un stagiaire vous envoie un email à la fin d\'une formation DDA : « Formation intéressante, merci ! Par contre le QCM était trop facile, on n\'apprend pas grand-chose avec des questions aussi simples. »',
          question: 'Comment traitez-vous ce retour ?',
          options: ['C\'est un compliment, pas besoin d\'action', 'Vous l\'enregistrez comme un retour d\'appréciation (indicateur 30) et vous évaluez si votre QCM est effectivement trop simple', 'Vous répondez que le QCM est conforme à la réglementation', 'Vous ignorez car le stagiaire a quand même validé'],
          correct: 1,
          explanation: 'Ce retour est précieux. Il touche à la qualité de votre évaluation (indicateur 11) et à l\'amélioration continue (indicateur 32). Si votre QCM est trop simple, il ne permet pas de vérifier réellement l\'atteinte des objectifs. Enregistrez le retour, analysez la pertinence de votre QCM, et améliorez si nécessaire.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Mettre en place l\'émargement</strong> — En présentiel : feuille d\'émargement matin et après-midi (modèle avec nom, signature, horaires). En e-learning : logs de connexion avec temps passé par module.',
          '<strong>Définir une procédure de relance</strong> — Écrire clairement : « Si un stagiaire est absent/en retard sans prévenir → appel à J+1. Si un stagiaire e-learning n\'a pas commencé après 5 jours → email de relance. Si pas de réponse → appel téléphonique. »',
          '<strong>Tracer les relances</strong> — Gardez tous les emails et notes d\'appels de relance.',
          '<strong>Prévoir un dispositif en cas de difficulté</strong> — « En cas de difficulté technique : contacter [email/tel]. En cas de difficulté pédagogique : échange avec le formateur. »'
        ],
        comment: '<p>L\'émargement est NON NÉGOCIABLE en DDA. Sans émargement, vous ne pouvez pas prouver les heures de formation effectives, et l\'attestation de formation n\'a aucune valeur. Utilisez l\'émargement numérique de SmartOF ou un outil dédié. Pour le e-learning, votre LMS doit logger les temps de connexion — vérifiez que cette fonctionnalité est activée.</p>',
        verification: [
          'Pouvez-vous prouver les heures effectives de chaque stagiaire (émargement ou logs) ?',
          'Avez-vous une procédure de relance écrite ?',
          'Pouvez-vous montrer des exemples concrets de relances effectuées ?'
        ]
      }
    },

    13: {
      id: 13,
      criterionId: 3,
      intitule: 'Coordination des apprentis',
      type: 'cfa',
      officiel: 'Pour les formations en alternance, le prestataire, en lien avec l\'entreprise, anticipe avec l\'apprenant les missions confiées, à court, moyen et long terme, et met en place un processus de coordination entre les acteurs.',
      explication: 'Indicateur spécifique aux CFA/alternance. Non applicable aux organismes de formation classiques.',
      importance: 'Non applicable à votre situation (OF non-CFA).',
      auditeurVerifie: ['Coordination entre CFA et entreprise', 'Missions de l\'apprenti anticipées', 'Processus de suivi formalisé'],
      preuves: [{ id: 'p13-1', label: 'Non applicable — indicateur CFA uniquement' }],
      exemplesDDA: 'Non applicable à un OF spécialisé DDA/IOBSP (sauf si vous devenez CFA).',
      erreurs: ['Se préparer inutilement à cet indicateur si vous n\'êtes pas CFA.'],
      ressources: [],
      quiz: [

      ],
      miseEnApplication: {
        actions: [
          'Non applicable à votre organisme (indicateur CFA). Aucune action requise.'
        ],
        comment: '<p>Cet indicateur concerne uniquement les Centres de Formation d\'Apprentis (CFA). En tant qu\'OF spécialisé DDA/IOBSP, vous n\'êtes pas concerné.</p>',
        verification: [
          'Vérifiez simplement que vous n\'êtes pas CFA. Si c\'est le cas, cet indicateur ne s\'applique pas.'
        ]
      }
    },

    14: {
      id: 14,
      criterionId: 3,
      intitule: 'Exercice de la citoyenneté',
      type: 'cfa',
      officiel: 'Le prestataire met en œuvre un accompagnement socio-professionnel, éducatif et relatif à l\'exercice de la citoyenneté.',
      explication: 'Indicateur spécifique aux CFA. Non applicable aux organismes de formation classiques.',
      importance: 'Non applicable à votre situation (OF non-CFA).',
      auditeurVerifie: ['Accompagnement socio-professionnel', 'Actions citoyenneté'],
      preuves: [{ id: 'p14-1', label: 'Non applicable — indicateur CFA uniquement' }],
      exemplesDDA: 'Non applicable.',
      erreurs: [],
      ressources: [],
      quiz: [

      ],
      miseEnApplication: {
        actions: [
          'Non applicable à votre organisme (indicateur CFA). Aucune action requise.'
        ],
        comment: '<p>Cet indicateur concerne uniquement les Centres de Formation d\'Apprentis (CFA). En tant qu\'OF spécialisé DDA/IOBSP, vous n\'êtes pas concerné.</p>',
        verification: [
          'Vérifiez simplement que vous n\'êtes pas CFA. Si c\'est le cas, cet indicateur ne s\'applique pas.'
        ]
      }
    },

    15: {
      id: 15,
      criterionId: 3,
      intitule: 'Droits et devoirs de l\'apprenti',
      type: 'cfa',
      officiel: 'Le prestataire informe les apprentis de leurs droits et devoirs en tant qu\'apprentis et salariés.',
      explication: 'Indicateur spécifique aux CFA. Non applicable aux organismes de formation classiques.',
      importance: 'Non applicable à votre situation (OF non-CFA).',
      auditeurVerifie: ['Information sur les droits et devoirs'],
      preuves: [{ id: 'p15-1', label: 'Non applicable — indicateur CFA uniquement' }],
      exemplesDDA: 'Non applicable.',
      erreurs: [],
      ressources: [],
      quiz: [

      ],
      miseEnApplication: {
        actions: [
          'Non applicable à votre organisme (indicateur CFA). Aucune action requise.'
        ],
        comment: '<p>Cet indicateur concerne uniquement les Centres de Formation d\'Apprentis (CFA). En tant qu\'OF spécialisé DDA/IOBSP, vous n\'êtes pas concerné.</p>',
        verification: [
          'Vérifiez simplement que vous n\'êtes pas CFA. Si c\'est le cas, cet indicateur ne s\'applique pas.'
        ]
      }
    },

    16: {
      id: 16,
      criterionId: 3,
      intitule: 'Présentation aux épreuves de certification',
      type: 'certifiant',
      officiel: 'Lorsque le prestataire met en œuvre des prestations conduisant à une certification professionnelle, il s\'assure que les conditions de présentation des bénéficiaires à la certification respectent les exigences formelles de l\'autorité de certification.',
      explication: 'Pour les formations certifiantes, vous devez vous assurer que les stagiaires sont présentés à l\'examen dans les conditions prévues par le certificateur.',
      importance: 'Applicable uniquement si vos formations conduisent à une certification inscrite au RNCP ou RS.',
      auditeurVerifie: [
        'Conditions de présentation respectées',
        'Inscription des candidats conforme aux exigences',
        'Accompagnement à la certification'
      ],
      preuves: [
        { id: 'p16-1', label: 'Convention avec le certificateur' },
        { id: 'p16-2', label: 'Procédure d\'inscription aux épreuves' },
        { id: 'p16-3', label: 'Suivi des présentations et résultats' }
      ],
      exemplesDDA: 'Si votre formation IOBSP est certifiante, vérifiez que chaque candidat est inscrit dans les délais du certificateur, que les conditions de passage (lieu, durée, surveillance) sont conformes et tracées.',
      erreurs: [
        'Ne pas respecter les délais d\'inscription du certificateur.',
        'Conditions de passage non conformes au règlement de la certification.'
      ],
      ressources: [],
      quiz: [

      ],
      miseEnApplication: {
        actions: [
          '<strong>Vérifier si cet indicateur s\'applique</strong> — Uniquement si vos formations conduisent à une certification RNCP ou RS. La formation DDA annuelle avec attestation n\'est PAS concernée.',
          '<strong>Si applicable : conventionner avec le certificateur</strong> — Respecter ses procédures d\'inscription aux épreuves.'
        ],
        comment: '<p>Comme les indicateurs 3 et 7, cet indicateur ne s\'applique que si vous proposez des formations certifiantes. Pour la grande majorité des OF DDA/IOBSP, ce n\'est pas le cas.</p>',
        verification: [
          'Avez-vous des formations certifiantes (RNCP/RS) ? Si non, cet indicateur ne s\'applique pas.'
        ]
      }
    },

    /* ── CRITÈRE 4 ── */
    17: {
      id: 17,
      criterionId: 4,
      intitule: 'Moyens humains et techniques',
      type: 'commun',
      officiel: 'Le prestataire met en adéquation les moyens humains et techniques dédiés aux prestations avec celles qu\'il met en œuvre.',
      explication: 'Vos moyens (formateurs, locaux, équipements, plateforme e-learning) doivent être proportionnés et adaptés aux formations que vous délivrez. L\'auditeur vérifie que vous avez les ressources nécessaires pour assurer la qualité de vos prestations.',
      importance: 'Pour un OF DDA/IOBSP, cela signifie : des formateurs experts en réglementation assurance/banque, une plateforme e-learning fonctionnelle si vous proposez du distanciel, des salles équipées pour le présentiel, et un outil de gestion administrative fiable.',
      auditeurVerifie: [
        'Adéquation des formateurs (compétences, disponibilité)',
        'Moyens techniques adaptés (salles, plateforme, outils)',
        'Proportionnalité entre les moyens et le volume d\'activité',
        'Maintenance et mise à jour des outils'
      ],
      preuves: [
        { id: 'p17-1', label: 'Organigramme ou liste des formateurs avec leurs compétences' },
        { id: 'p17-2', label: 'Description des moyens techniques (salles, plateforme e-learning)' },
        { id: 'p17-3', label: 'Contrats ou conventions avec les formateurs' },
        { id: 'p17-4', label: 'Captures d\'écran de la plateforme e-learning si applicable' },
        { id: 'p17-5', label: 'Planning des salles ou des sessions montrant la capacité' }
      ],
      exemplesDDA: 'Préparez un document listant : « 2 formateurs DDA certifiés (CV joints), 1 plateforme e-learning LMS [nom], 1 salle de formation équipée vidéoprojecteur et tableau blanc (capacité 15 personnes), 1 outil d\'émargement numérique [nom]. » Démontrez que ces moyens sont suffisants pour votre volume de formation.',
      erreurs: [
        'Formateur non qualifié dans le domaine réglementaire (pas d\'expérience assurance/banque).',
        'Plateforme e-learning instable ou inadaptée.',
        'Pas de preuve de la disponibilité des moyens (pas de planning, pas de contrat formateur).'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'decouverte',
          question: 'L\'indicateur 17 exige l\'adéquation des moyens. Si vous êtes le seul formateur de votre OF, est-ce un problème ?',
          options: ['Oui, il faut au minimum 2 formateurs', 'Non, un seul formateur suffit si ses compétences sont adaptées et documentées', 'Oui, pour la continuité d\'activité', 'Cela dépend du volume de stagiaires'],
          correct: 1,
          explanation: 'L\'indicateur 17 vérifie l\'ADÉQUATION, pas la quantité. Un seul formateur expert DDA/IOBSP est conforme si ses compétences sont documentées (CV, expérience) et adaptées aux formations délivrées. Par contre, si votre volume augmente et qu\'un seul formateur ne suffit plus, il faudra s\'adapter.'
        },
        {
          difficulty: 'mise_en_situation',
          context: 'Vous utilisez une plateforme e-learning gratuite pour vos formations DDA en ligne. Elle fonctionne mais n\'a pas de fonctionnalité d\'émargement et ne bloque pas l\'accélération des vidéos.',
          question: 'Cette plateforme est-elle adaptée selon l\'indicateur 17 ?',
          options: ['Oui, elle fonctionne et c\'est gratuit', 'Non, elle ne permet pas de répondre aux exigences de suivi (émargement) et de temps effectif (DDA)', 'Oui, si vous complétez avec un émargement papier', 'Cela dépend du nombre de stagiaires'],
          correct: 1,
          explanation: 'L\'indicateur 17 exige des moyens ADAPTÉS aux prestations. Pour une formation DDA e-learning, la plateforme doit permettre : le suivi du temps effectif (obligation DDA), l\'émargement (indicateur 12), le blocage de l\'accélération, et le tracking de la progression. Une plateforme qui ne le fait pas n\'est pas adaptée.',
          learnMore: 'Explorez des LMS comme Moodle, Digiforma, ou 360Learning qui ont ces fonctionnalités nativement. L\'investissement se justifie par la conformité réglementaire DDA + Qualiopi.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Lister vos formateurs</strong> — Créez un document avec pour chacun : nom, expertise, CV synthétique, statut (salarié, freelance, portage), formations qu\'il peut délivrer.',
          '<strong>Décrire vos moyens techniques</strong> — Un document listant : votre plateforme e-learning (nom, fonctionnalités), vos salles de formation (localisation, capacité, équipement), vos outils de gestion (SmartOF, etc.).',
          '<strong>Archiver les contrats formateurs</strong> — Contrat de travail ou contrat de prestation pour chaque formateur.',
          '<strong>Documenter la maintenance</strong> — Pour votre plateforme e-learning : qui la maintient, quelle est la fréquence des mises à jour, quel est le processus si un problème technique survient.'
        ],
        comment: '<p>Préparez un dossier « Moyens » avec tout regroupé. L\'auditeur vous demandera : « Montrez-moi vos formateurs et leurs qualifications, montrez-moi vos outils. » Vous devez pouvoir répondre en 2 minutes. Même si vous n\'avez qu\'un formateur (vous-même) et un LMS, documentez-le.</p>',
        verification: [
          'Pouvez-vous lister instantanément tous vos formateurs avec leurs compétences ?',
          'Avez-vous un contrat ou une convention pour chaque formateur (y compris les externes) ?',
          'Pouvez-vous montrer votre plateforme e-learning en fonctionnement ?',
          'Vos moyens sont-ils proportionnés à votre volume d\'activité ?'
        ]
      }
    },

    18: {
      id: 18,
      criterionId: 4,
      intitule: 'Coordination des intervenants',
      type: 'commun',
      officiel: 'Le prestataire mobilise et coordonne les différents intervenants internes et/ou externes (pédagogiques, administratifs, logistiques, commerciaux…).',
      explication: 'Si plusieurs personnes interviennent dans le processus de formation (commercial, administratif, formateur, responsable pédagogique), leur coordination doit être organisée et tracée. Chacun doit connaître son rôle et les informations circulent entre eux.',
      importance: 'Même dans un petit OF, plusieurs rôles existent : la personne qui vend et inscrit, celle qui forme, celle qui gère l\'administratif. La coordination assure que le formateur connaît le profil des stagiaires, que l\'administratif a les bons documents, etc.',
      auditeurVerifie: [
        'Processus de coordination documenté',
        'Communication effective entre les intervenants',
        'Partage d\'information sur les stagiaires entre les acteurs',
        'Réunions ou outils de coordination'
      ],
      preuves: [
        { id: 'p18-1', label: 'Description des rôles et responsabilités de chaque intervenant' },
        { id: 'p18-2', label: 'Processus de transmission d\'information (inscription → formation → suivi)' },
        { id: 'p18-3', label: 'CR de réunions de coordination ou échanges tracés' },
        { id: 'p18-4', label: 'Outil partagé (CRM, tableau de suivi) utilisé par l\'équipe' }
      ],
      exemplesDDA: 'Documentez votre processus : « 1) Le commercial recueille le besoin et inscrit le stagiaire dans SmartOF. 2) Le responsable pédagogique vérifie le positionnement et transmet le profil au formateur. 3) Le formateur adapte ses cas pratiques. 4) L\'administratif envoie la convocation et prépare l\'attestation. » Tracez les échanges dans votre outil.',
      erreurs: [
        'Aucune coordination formalisée — chacun travaille en silo.',
        'Le formateur ne connaît pas le profil des stagiaires avant la session.',
        'Les informations administratives (convention, émargement) ne sont pas transmises au formateur.'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'piege',
          question: 'Vous êtes le seul intervenant de votre OF : commercial, formateur, administratif. L\'auditeur vous demande votre « organigramme ». Que répondez-vous ?',
          options: ['« Il n\'y a pas d\'organigramme, je fais tout »', 'Vous montrez un document décrivant vos différents rôles et le processus de coordination, même si c\'est la même personne', 'Vous dites que l\'organigramme n\'est pas requis pour un OF individuel', 'Vous promettez de recruter bientôt'],
          correct: 1,
          explanation: 'L\'indicateur 18 (coordination) s\'applique même si vous êtes seul. L\'auditeur ne vous demande pas d\'avoir 10 salariés, il vérifie que vous avez PENSÉ l\'organisation. Un document simple : « Rôle commercial : [votre nom] — Rôle formateur : [votre nom] — Rôle administratif : [votre nom]. Processus : ... » Ça montre que vous avez structuré votre activité.'
        },
        {
          difficulty: 'piege',
          question: 'Vous faites appel à un formateur externe pour certaines sessions DDA. Selon l\'indicateur 18, devez-vous le coordonner différemment d\'un formateur interne ?',
          options: ['Non, la coordination est la même', 'Oui, vous devez en plus vérifier qu\'il utilise vos supports validés et transmet les émargements', 'Non, s\'il est compétent il gère seul', 'Oui, vous devez le superviser en direct'],
          correct: 1,
          explanation: 'Un formateur externe intervient en votre nom. L\'indicateur 18 impose la coordination entre TOUS les acteurs. Concrètement : briefing avant la session, transmission des profils stagiaires, utilisation de vos supports validés (pas les siens), retour des émargements et du CR de session. Tout doit être prévu dans votre contrat de sous-traitance (indicateur 27).'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Cartographier vos rôles</strong> — Qui fait quoi dans votre OF : commercial, administratif, pédagogique, formateur. Même si c\'est la même personne pour plusieurs rôles, documentez-le.',
          '<strong>Décrire le processus de transmission</strong> — Comment l\'information circule de l\'inscription à la formation : « Le commercial inscrit dans SmartOF → le responsable pédagogique vérifie le positionnement → le formateur reçoit la fiche groupe → l\'administratif envoie la convocation. »',
          '<strong>Si vous travaillez seul</strong> — Documentez quand même votre organisation. L\'auditeur vérifie que le processus est pensé, pas qu\'il y a 10 personnes.'
        ],
        comment: '<p>Dans un petit OF, c\'est souvent la même personne qui fait tout. Ce n\'est pas un problème. L\'important est de documenter le processus, même si c\'est vous qui portez toutes les casquettes. Ça vous aidera aussi à identifier quand il faudra déléguer en grandissant.</p>',
        verification: [
          'Avez-vous un organigramme ou une description des rôles, même simple ?',
          'Le processus de transmission d\'information (de l\'inscription à la formation) est-il documenté ?',
          'Le formateur a-t-il accès aux informations sur les stagiaires AVANT la session ?'
        ]
      }
    },

    19: {
      id: 19,
      criterionId: 4,
      intitule: 'Ressources pédagogiques',
      type: 'commun',
      officiel: 'Le prestataire met à disposition du bénéficiaire des ressources pédagogiques et permet à celui-ci de se les approprier.',
      explication: 'Les supports et ressources pédagogiques (présentations, fiches, vidéos, documents de référence) doivent être fournis aux stagiaires et être adaptés pour qu\'ils puissent les utiliser après la formation.',
      importance: 'En DDA/IOBSP, les supports doivent être à jour de la réglementation en vigueur. Les stagiaires doivent pouvoir s\'y référer après la formation dans leur pratique quotidienne. Des supports obsolètes sont un risque réglementaire pour vos stagiaires.',
      auditeurVerifie: [
        'Mise à disposition effective des ressources',
        'Qualité et pertinence des supports',
        'Actualisation des contenus',
        'Appropriation par les bénéficiaires (accès post-formation)'
      ],
      preuves: [
        { id: 'p19-1', label: 'Supports de formation (présentations, fiches, cas pratiques)' },
        { id: 'p19-2', label: 'Accès post-formation aux ressources (espace stagiaire, email)' },
        { id: 'p19-3', label: 'Processus de mise à jour des supports documenté' },
        { id: 'p19-4', label: 'Bibliographie ou ressources complémentaires fournies' }
      ],
      exemplesDDA: 'Fournissez à chaque stagiaire DDA : le support de formation (PDF), une fiche synthèse des points réglementaires clés, les textes de référence (directive DDA, positions ACPR), et un accès à votre espace en ligne pendant 3 mois après la formation. Mentionnez la date de mise à jour sur chaque support.',
      erreurs: [
        'Supports datés de 2 ans alors que la réglementation a évolué.',
        'Supports distribués uniquement en séance, pas d\'accès post-formation.',
        'Supports génériques non adaptés au domaine (présentation trop théorique sans lien avec l\'assurance).'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'mise_en_situation',
          context: 'Vos supports de formation DDA datent de septembre 2025. En janvier 2026, l\'ACPR publie une nouvelle recommandation sur le devoir de conseil digital. Votre prochaine session est dans 2 semaines.',
          question: 'Que faites-vous de vos supports ?',
          options: ['Rien, une mise à jour annuelle suffit', 'Vous mettez à jour les supports pour intégrer la nouvelle recommandation AVANT la session', 'Vous mentionnez la recommandation oralement sans modifier les supports', 'Vous reportez la session le temps de refaire les supports'],
          correct: 1,
          explanation: 'L\'indicateur 19 exige des ressources pédagogiques à jour. Pour une formation réglementaire DDA, une nouvelle recommandation ACPR doit être intégrée avant la prochaine session. Pas besoin de tout refaire — ajoutez un encart « Mise à jour janvier 2026 » avec la nouvelle recommandation. L\'essentiel est que les stagiaires repartent avec l\'information à jour.'
        },
        {
          difficulty: 'expert',
          context: 'L\'auditeur vous demande de montrer vos ressources pédagogiques DDA. Vous lui présentez votre diaporama de 80 slides utilisé en formation. Il vous demande ensuite : « Et qu\'est-ce que le stagiaire reçoit ? »',
          question: 'Quelle est la bonne réponse ?',
          options: ['« Il reçoit le diaporama en PDF après la formation »', 'Le stagiaire reçoit un kit complet : le support PDF, des fiches synthèse, les textes réglementaires clés, et un accès à l\'espace en ligne pendant X mois', 'Le stagiaire prend des notes pendant la formation', 'Le stagiaire reçoit le diaporama et l\'attestation'],
          correct: 1,
          explanation: 'L\'indicateur 19 dit « met à disposition... et permet de se les APPROPRIER ». Un PDF de 80 slides n\'est pas un outil d\'appropriation. L\'auditeur attend : des supports utilisables après la formation, des fiches synthèse exploitables au quotidien, un accès prolongé aux ressources. Le but est que le stagiaire puisse s\'y référer dans sa pratique.',
          learnMore: 'Les fiches synthèse d\'1-2 pages par thématique ont plus de valeur d\'usage que 80 slides. Préparez des mémos pratiques que vos stagiaires accrocheront à côté de leur poste de travail.'
        },
        {
          difficulty: 'decouverte',
          question: 'Vos supports de formation portent-ils une date de mise à jour ?',
          options: ['Ce n\'est pas nécessaire', 'Oui, chaque support doit être daté et versionné pour prouver son actualisation', 'Seulement si demandé par l\'auditeur', 'Seulement pour les supports e-learning'],
          correct: 1,
          explanation: 'Dater et versionner vos supports est une bonne pratique essentielle. L\'auditeur vérifie que vos ressources sont à jour. Sans date, il ne peut pas savoir si votre support DDA intègre les dernières évolutions réglementaires. Mentionnez systématiquement « Version X.Y — Mise à jour : [date] » sur chaque document.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Créer un kit stagiaire par formation</strong> — Ce que le stagiaire reçoit : support de formation (PDF/imprimé), fiches synthèse, textes réglementaires de référence, bibliographie.',
          '<strong>Donner un accès post-formation</strong> — Espace en ligne ou envoi par email des ressources après la formation. Définissez la durée d\'accès (ex : 3 mois, 1 an).',
          '<strong>Dater et versionner chaque support</strong> — Inscrivez sur chaque document : « Version X — Mise à jour : [date] ». C\'est critique pour les supports DDA/IOBSP qui doivent refléter la réglementation en vigueur.',
          '<strong>Planifier les mises à jour</strong> — Après chaque évolution réglementaire (position ACPR, nouvelle directive), mettez à jour vos supports AVANT la prochaine session.'
        ],
        comment: '<p>Vos supports DDA sont la matière première de votre valeur. Un support obsolète est une faute professionnelle dans votre domaine — vos stagiaires pourraient appliquer des pratiques non conformes. Créez un processus de veille (indicateur 24) qui alimente la mise à jour de vos supports. Un simple calendrier « Vérification des supports » chaque trimestre suffit.</p>',
        verification: [
          'Chaque support porte-t-il une date de mise à jour et un numéro de version ?',
          'Le dernier texte réglementaire impactant est-il bien intégré dans vos supports ?',
          'Les stagiaires ont-ils accès aux ressources après la formation ?',
          'Avez-vous un processus de mise à jour planifié ?'
        ]
      }
    },

    20: {
      id: 20,
      criterionId: 4,
      intitule: 'Personnels dédiés (CFA)',
      type: 'cfa',
      officiel: 'Le prestataire dispose d\'un personnel dédié à l\'appui à la mobilité nationale et internationale, à l\'accompagnement social et professionnel de l\'apprenti.',
      explication: 'Indicateur spécifique aux CFA. Non applicable aux organismes de formation classiques.',
      importance: 'Non applicable à votre situation (OF non-CFA).',
      auditeurVerifie: ['Personnel dédié à la mobilité et l\'accompagnement'],
      preuves: [{ id: 'p20-1', label: 'Non applicable — indicateur CFA uniquement' }],
      exemplesDDA: 'Non applicable.',
      erreurs: [],
      ressources: [],
      quiz: [

      ],
      miseEnApplication: {
        actions: [
          'Non applicable à votre organisme (indicateur CFA). Aucune action requise.'
        ],
        comment: '<p>Cet indicateur concerne uniquement les Centres de Formation d\'Apprentis (CFA). En tant qu\'OF spécialisé DDA/IOBSP, vous n\'êtes pas concerné.</p>',
        verification: [
          'Vérifiez simplement que vous n\'êtes pas CFA. Si c\'est le cas, cet indicateur ne s\'applique pas.'
        ]
      }
    },

    /* ── CRITÈRE 5 ── */
    21: {
      id: 21,
      criterionId: 5,
      intitule: 'Compétences des intervenants',
      type: 'commun',
      officiel: 'Le prestataire détermine, mobilise et évalue les compétences des différents intervenants internes et/ou externes, adaptées aux prestations.',
      explication: 'Chaque formateur et intervenant doit avoir des compétences attestées et adaptées aux formations qu\'il délivre. Vous devez pouvoir justifier de leur qualification et évaluer régulièrement leurs compétences.',
      importance: 'En DDA/IOBSP, les formateurs doivent avoir une expertise réelle en réglementation assurance/banque. L\'ACPR peut vérifier la qualité des formations. Un formateur sans expérience du secteur ne peut pas délivrer une formation DDA crédible et conforme.',
      auditeurVerifie: [
        'CV et qualifications des formateurs',
        'Adéquation des compétences avec les formations délivrées',
        'Processus de sélection et d\'évaluation des formateurs',
        'Pour les externes : critères de sélection documentés'
      ],
      preuves: [
        { id: 'p21-1', label: 'CV des formateurs avec expérience sectorielle' },
        { id: 'p21-2', label: 'Attestations de compétences ou certifications des formateurs' },
        { id: 'p21-3', label: 'Processus de sélection des formateurs documenté' },
        { id: 'p21-4', label: 'Évaluations des formateurs par les stagiaires' },
        { id: 'p21-5', label: 'Grille de compétences requises par type de formation' }
      ],
      exemplesDDA: 'Chaque formateur DDA doit avoir : une expérience significative dans le secteur de l\'assurance (minimum 5 ans recommandé), une connaissance à jour de la réglementation, et idéalement une formation de formateur. Archivez leur CV, leur attestation de compétences et les évaluations par les stagiaires.',
      erreurs: [
        'Formateur sans expérience du secteur assurance qui délivre une formation DDA.',
        'Pas de CV ni de justificatif de compétences archivé.',
        'Aucune évaluation des formateurs par les stagiaires.'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'decouverte',
          question: 'Pour prouver les compétences de vos formateurs DDA, quel document minimum devez-vous avoir ?',
          options: ['Une simple déclaration verbale', 'Un CV à jour montrant l\'expérience dans le secteur assurance + les qualifications', 'Un diplôme de formateur', 'Une habilitation ACPR'],
          correct: 1,
          explanation: 'L\'indicateur 21 exige de « déterminer et évaluer les compétences ». Le CV est le document de base montrant l\'expérience sectorielle. Y ajouter les attestations de formation continue, les évaluations stagiaires et la preuve d\'une veille active renforce le dossier.'
        },
        {
          difficulty: 'mise_en_situation',
          context: 'Vous cherchez un formateur externe pour vos sessions IOBSP. Un candidat a 15 ans d\'expérience en assurance mais aucune en banque/crédit. Il est motivé et disponible.',
          question: 'Que décidez-vous selon l\'indicateur 21 ?',
          options: ['Vous le recrutez vu son expérience en assurance', 'Vous ne le retenez pas — l\'IOBSP est un domaine bancaire, son profil n\'est pas adapté', 'Vous le recrutez et il se formera en faisant', 'Vous le testez avec une session d\'essai'],
          correct: 1,
          explanation: 'L\'indicateur 21 exige l\'ADEQUATION des compétences avec les prestations. L\'assurance et la banque/crédit sont des réglementations différentes (DDA vs IOBSP). Un expert assurance n\'est pas automatiquement compétent en intermédiation bancaire. L\'auditeur vérifiera la pertinence du profil par rapport à la formation délivrée.'
        },
        {
          difficulty: 'mise_en_situation',
          context: 'Les évaluations de satisfaction de vos 3 dernières sessions DDA montrent que votre formateur externe reçoit systématiquement 3.2/5 alors que votre moyenne est à 4.5/5.',
          question: 'Que faites-vous ?',
          options: ['Rien, 3.2 reste acceptable', 'Vous analysez les retours détaillés, faites un point avec le formateur, et décidez de le recadrer ou de le remplacer', 'Vous arrêtez immédiatement sa collaboration', 'Vous moyennez ses résultats avec les vôtres pour que ça passe'],
          correct: 1,
          explanation: 'L\'indicateur 21 impose d\'ÉVALUER les compétences des intervenants. Un écart significatif et récurrent (3.2 vs 4.5) signale un problème. La bonne pratique : analyser (sur quels critères est-il mal noté ?), échanger avec le formateur (plan de progression), et décider (accompagnement, recadrage, ou remplacement). Tout doit être tracé.'
        },
        {
          difficulty: 'piege',
          question: 'Votre formateur DDA a 20 ans d\'expérience dans l\'assurance. A-t-il besoin d\'une « attestation de compétences » pour intervenir ?',
          options: ['Non, 20 ans d\'expérience suffisent', 'Pas obligatoirement une attestation formelle, mais vous devez documenter ses compétences (CV, expérience, évaluations)', 'Oui, il lui faut un diplôme de formateur', 'Oui, il lui faut une habilitation ACPR'],
          correct: 1,
          explanation: 'Il n\'existe pas d\'obligation d\'attestation formelle pour être formateur. Mais l\'indicateur 21 exige de « déterminer les compétences ». Concrètement : son CV à jour, ses expériences pertinentes, ses formations récentes, et les évaluations des stagiaires constituent le dossier de compétences. C\'est ce dossier que l\'auditeur vérifiera.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Constituer un dossier par formateur</strong> — CV à jour, diplômes, attestations de compétences, expérience professionnelle dans le secteur assurance/banque.',
          '<strong>Définir vos critères de sélection</strong> — Écrivez : « Pour intervenir sur nos formations DDA, un formateur doit avoir : minimum X ans d\'expérience dans le secteur assurance, une connaissance à jour de la réglementation, une expérience de formation. »',
          '<strong>Évaluer régulièrement</strong> — Analysez les retours des stagiaires sur chaque formateur. Faites un point annuel avec chaque formateur sur ses résultats.',
          '<strong>Mettre à jour les dossiers</strong> — Chaque année, demandez aux formateurs leur CV à jour et leurs nouvelles certifications/formations.'
        ],
        comment: '<p>L\'auditeur va vous demander : « Montrez-moi les qualifications de vos formateurs. Comment les avez-vous sélectionnés ? Comment les évaluez-vous ? » Vous devez avoir un dossier formateur consultable immédiatement. Si vous êtes le seul formateur, faites quand même l\'exercice : votre CV, vos qualifications, vos formations récentes, les évaluations de vos stagiaires.</p>',
        verification: [
          'Pour chaque formateur, avez-vous un dossier complet (CV, qualifications, expérience sectorielle) ?',
          'Vos critères de sélection sont-ils écrits ?',
          'Analysez-vous les évaluations stagiaires par formateur ?'
        ]
      }
    },

    22: {
      id: 22,
      criterionId: 5,
      intitule: 'Développement des compétences des intervenants',
      type: 'commun',
      officiel: 'Le prestataire entretient et développe les compétences de ses salariés, adaptées aux prestations qu\'il délivre.',
      explication: 'Vos formateurs et votre équipe doivent bénéficier eux-mêmes de formation continue et de développement de compétences. Vous devez avoir un plan de développement des compétences pour votre équipe.',
      importance: 'En DDA/IOBSP, la réglementation évolue constamment (nouvelles directives, positions ACPR, évolutions législatives). Vos formateurs doivent se former eux-mêmes régulièrement pour rester à jour. C\'est aussi une question de crédibilité auprès de vos clients.',
      auditeurVerifie: [
        'Plan de développement des compétences de l\'équipe',
        'Actions de formation continue réalisées',
        'Veille professionnelle des formateurs',
        'Adaptation des compétences aux évolutions du secteur'
      ],
      preuves: [
        { id: 'p22-1', label: 'Plan de formation interne annuel' },
        { id: 'p22-2', label: 'Attestations de formations suivies par les formateurs' },
        { id: 'p22-3', label: 'Participation à des conférences/événements professionnels' },
        { id: 'p22-4', label: 'Abonnements à des revues ou veilles spécialisées' },
        { id: 'p22-5', label: 'Entretiens professionnels des formateurs salariés' }
      ],
      exemplesDDA: 'Plan de formation de vos formateurs DDA : « Chaque formateur participe à au moins 2 journées de veille réglementaire par an, est abonné à la newsletter ACPR et à la Revue Banque, et assiste au congrès annuel [nom]. » Tracez les formations suivies et les heures de veille.',
      erreurs: [
        'Aucun plan de développement des compétences pour l\'équipe.',
        'Formateurs qui ne se forment jamais alors que la réglementation évolue.',
        'Pas de trace des formations suivies par les formateurs.'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'piege',
          question: 'Vous êtes le fondateur et seul formateur de votre OF. L\'indicateur 22 impose de « développer les compétences des personnels ». Devez-vous aussi vous former vous-même ?',
          options: ['Non, c\'est pour les salariés uniquement', 'Oui, vous devez suivre des formations et réaliser une veille, même en tant que dirigeant-formateur', 'Non, votre expérience suffit', 'Seulement si l\'auditeur le demande'],
          correct: 1,
          explanation: 'L\'indicateur 22 s\'applique à TOUS les personnels, y compris le dirigeant. En tant que formateur DDA/IOBSP, vous devez maintenir vos compétences : formations continues, veille réglementaire ACPR, participation à des événements sectoriels. L\'auditeur vous demandera : « Comment maintenez-vous VOS compétences à jour ? »'
        },
        {
          difficulty: 'expert',
          context: 'L\'auditeur vous demande votre « plan de développement des compétences ». Vous êtes seul et vous n\'avez pas formalisé ce document.',
          question: 'Comment réagissez-vous ?',
          options: ['Vous dites que ce n\'est pas applicable à un indépendant', 'Vous expliquez vos actions de veille et formation continue et vous engagez à formaliser un plan', 'Vous montrez les factures de vos abonnements', 'Vous dites que votre expérience de 20 ans vaut un plan'],
          correct: 1,
          explanation: 'L\'auditeur attend un PLAN, même simple : « En 2026 : participation à 2 journées de veille réglementaire, suivi de la newsletter ACPR, lecture mensuelle de l\'Argus de l\'Assurance, 1 formation pédagogique. » Si vous ne l\'avez pas formalisé, expliquez ce que vous faites concrètement et engagez-vous à le formaliser. L\'auditeur notera probablement un écart mineur.',
          learnMore: 'Rédigez un plan de 10 lignes : 3-4 actions prévues, avec fréquence et source. Ça prend 15 minutes et ça couvre l\'indicateur 22.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Rédiger un plan de formation interne</strong> — Même simple : « En 2026, chaque formateur suivra au moins X heures de formation/veille. Thématiques prioritaires : [évolutions réglementaires DDA, nouvelles pratiques pédagogiques]. »',
          '<strong>Tracer les actions de formation</strong> — Archivez : attestations de formations suivies, inscriptions à des webinaires/conférences, abonnements professionnels.',
          '<strong>Planifier la veille réglementaire</strong> — Abonnement newsletter ACPR, participation aux événements du secteur, lecture des positions réglementaires.'
        ],
        comment: '<p>Vous formez des professionnels sur la réglementation. Si vous-même ne vous formez pas, votre crédibilité est nulle. Un plan de formation interne peut être très simple : 2-3 lignes par formateur avec les actions prévues et réalisées. L\'important est de montrer que vous y pensez et que vous agissez.</p>',
        verification: [
          'Avez-vous un plan de formation pour votre équipe (même si c\'est juste vous) ?',
          'Pouvez-vous prouver les formations/veilles suivies cette année (attestations, factures, inscriptions) ?',
          'Vos formateurs sont-ils à jour des dernières évolutions réglementaires ?'
        ]
      }
    },

    /* ── CRITÈRE 6 ── */
    23: {
      id: 23,
      criterionId: 6,
      intitule: 'Veille légale et réglementaire',
      type: 'commun',
      officiel: 'Le prestataire réalise une veille légale et réglementaire sur le champ de la formation professionnelle et en exploite les enseignements.',
      explication: 'Vous devez mener une veille sur l\'évolution de la réglementation de la formation professionnelle (pas seulement de votre domaine d\'expertise, mais aussi des règles de la formation elle-même : financement, certification, obligations des OF). Les résultats de cette veille doivent être exploités concrètement.',
      importance: 'Double veille nécessaire : 1) la réglementation de la formation professionnelle (loi Avenir Pro, évolutions Qualiopi, OPCO) et 2) votre domaine métier (DDA, IOBSP, LCB-FT). Les deux sont attendues, mais l\'indicateur 23 porte spécifiquement sur la formation professionnelle.',
      auditeurVerifie: [
        'Processus de veille formalisé et documenté',
        'Sources de veille identifiées',
        'Exploitation concrète de la veille (adaptations réalisées)',
        'Régularité de la veille'
      ],
      preuves: [
        { id: 'p23-1', label: 'Processus de veille documenté (sources, fréquence, responsable)' },
        { id: 'p23-2', label: 'Tableau de veille avec les évolutions identifiées et actions prises' },
        { id: 'p23-3', label: 'Abonnements aux newsletters Centre Inffo, DGEFP, France Compétences' },
        { id: 'p23-4', label: 'CR d\'exploitation de la veille (changements apportés suite à une évolution)' }
      ],
      exemplesDDA: 'Tableau de veille : « Mars 2026 — Nouvelle version du guide de lecture Qualiopi V10 → mise à jour de nos procédures internes. Janvier 2026 — Évolution des critères de prise en charge OPCO Atlas → adaptation de nos tarifs et modalités. » Montrez les actions concrètes issues de votre veille.',
      erreurs: [
        'Pas de veille formalisée — « on se tient informé » ne suffit pas.',
        'Veille uniquement sur le domaine métier, pas sur la formation professionnelle.',
        'Veille réalisée mais pas exploitée (pas d\'action concrète en découlant).'
      ],
      ressources: [
        { label: 'Centre Inffo — Actualités formation', url: 'https://www.centre-inffo.fr' },
        { label: 'France Compétences — Actualités', url: 'https://www.francecompetences.fr' }
      ],
      quiz: [
        {
          difficulty: 'piege',
          question: 'L\'indicateur 23 porte sur la veille « légale et réglementaire ». Sur quel domaine exactement ?',
          options: ['Sur votre domaine d\'expertise (DDA, IOBSP)', 'Sur le champ de la formation professionnelle (loi, financement, Qualiopi)', 'Sur les deux en même temps', 'Sur la législation du travail'],
          correct: 1,
          explanation: 'Piège classique : l\'indicateur 23 porte spécifiquement sur « le champ de la FORMATION PROFESSIONNELLE ». La veille DDA/IOBSP, c\'est l\'indicateur 24 (veille métier). Les deux sont nécessaires mais ils sont distincts. En audit, si vous confondez les deux, l\'auditeur le relèvera.'
        },
        {
          difficulty: 'decouverte',
          question: 'Quelles sont les sources incontournables pour la veille formation professionnelle (indicateur 23) ?',
          options: ['ACPR et AMF', 'Centre Inffo, France Compétences, DGEFP', 'Argus de l\'Assurance, Revue Banque', 'Les newsletters des OPCO uniquement'],
          correct: 1,
          explanation: 'Centre Inffo est LA référence pour l\'actualité de la formation professionnelle. France Compétences régule le secteur (Qualiopi, RNCP, CPF). La DGEFP est la direction ministérielle compétente. Ces trois sources couvrent l\'essentiel de la veille formation pro.'
        },
        {
          difficulty: 'mise_en_situation',
          context: 'Vous faites votre veille réglementaire chaque mois. En février, vous identifiez que les critères de prise en charge de l\'OPCO Atlas ont changé pour les formations DDA.',
          question: 'Que devez-vous faire pour être conforme à l\'indicateur 23 ?',
          options: ['Noter l\'information dans votre tableau de veille', 'Noter l\'information ET documenter l\'action prise en conséquence (adaptation tarifaire, modification des conditions)', 'Transmettre l\'information à vos stagiaires', 'Rien, c\'est une information commerciale, pas réglementaire'],
          correct: 1,
          explanation: 'L\'indicateur 23 exige de « réaliser une veille ET d\'en exploiter les enseignements ». La veille sans action = une collecte passive qui ne vaut rien en audit. Pour chaque évolution identifiée, notez : date, source, impact, action prise. Même si l\'action est « RAS, pas d\'impact », documentez-le.'
        },
        {
          difficulty: 'expert',
          context: 'L\'auditeur vous demande votre tableau de veille. Il contient 3 entrées sur les 12 derniers mois, toutes liées à la réglementation DDA.',
          question: 'Quel problème l\'auditeur va-t-il relever ?',
          options: ['3 entrées c\'est suffisant', 'Le tableau ne contient que de la veille métier (indicateur 24), pas de veille formation professionnelle (indicateur 23)', 'Le tableau devrait contenir au moins 12 entrées', 'Le tableau devrait être validé par un supérieur'],
          correct: 1,
          explanation: 'L\'auditeur va voir que vos 3 entrées portent sur la DDA = veille métier (indicateur 24). Il n\'y a rien sur la formation professionnelle (indicateur 23). Vous avez un trou. Il manque : évolutions Qualiopi, changements OPCO, réforme CPF, modifications de la réglementation des OF. Les deux veilles sont distinctes et les deux sont exigées.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>S\'abonner aux sources clés</strong> — Newsletter Centre Inffo (formation professionnelle), newsletter France Compétences, newsletter DGEFP. Ce sont les 3 sources incontournables pour la veille « formation pro ».',
          '<strong>Créer un tableau de veille</strong> — Tableur avec colonnes : date, source, évolution identifiée, impact pour votre OF, action prise. Remplissez-le au fil de l\'eau.',
          '<strong>Exploiter concrètement</strong> — Chaque entrée du tableau doit aboutir à une action (même « RAS, pas d\'impact ») pour montrer que vous analysez et ne vous contentez pas de collecter.'
        ],
        comment: '<p>Attention — l\'indicateur 23 porte sur la veille « formation professionnelle » (réglementation des OF, Qualiopi, financement, OPCO). La veille sur votre métier (DDA, IOBSP, ACPR) c\'est l\'indicateur 24. Vous avez besoin des deux, mais ne les confondez pas. Réservez 1h par mois pour mettre à jour votre tableau de veille.</p>',
        verification: [
          'Êtes-vous abonné aux newsletters Centre Inffo et France Compétences ?',
          'Votre tableau de veille est-il renseigné avec des entrées récentes (moins de 3 mois) ?',
          'Pour chaque évolution identifiée, avez-vous noté l\'action prise ?'
        ]
      }
    },

    24: {
      id: 24,
      criterionId: 6,
      intitule: 'Veille sur les évolutions des compétences, des métiers et des emplois',
      type: 'commun',
      officiel: 'Le prestataire réalise une veille sur les évolutions des compétences, des métiers et des emplois dans ses secteurs d\'intervention et en exploite les enseignements.',
      explication: 'Vous devez surveiller les évolutions des métiers et compétences dans votre secteur d\'intervention pour adapter vos formations. C\'est la veille « métier » qui complète la veille « formation pro » de l\'indicateur 23.',
      importance: 'C\'est ici que se situe votre veille DDA/IOBSP : évolutions réglementaires ACPR/AMF, nouvelles directives européennes, évolutions des métiers de l\'assurance et de la banque, nouveaux produits, digitalisation du secteur, etc.',
      auditeurVerifie: [
        'Veille sur les métiers et compétences du secteur d\'intervention',
        'Sources professionnelles identifiées',
        'Exploitation de la veille dans l\'évolution de l\'offre de formation',
        'Adaptation des contenus en fonction des évolutions identifiées'
      ],
      preuves: [
        { id: 'p24-1', label: 'Veille ACPR/AMF documentée et tracée' },
        { id: 'p24-2', label: 'Abonnements aux publications sectorielles (Argus de l\'Assurance, Revue Banque)' },
        { id: 'p24-3', label: 'Participation à des événements professionnels du secteur' },
        { id: 'p24-4', label: 'Mise à jour des formations suite aux évolutions identifiées' },
        { id: 'p24-5', label: 'Échanges avec des professionnels du secteur (réseau, partenaires)' }
      ],
      exemplesDDA: 'Veille DDA/IOBSP : « Suivi des positions ACPR (newsletter ACPR, Journal Officiel), abonnement Argus de l\'Assurance, participation au salon Assurances 2026. Février 2026 : nouvelle position ACPR sur le devoir de conseil digital → ajout d\'un module « conseil digital » dans notre formation DDA. »',
      erreurs: [
        'Pas de veille sectorielle — les formations ne sont jamais mises à jour.',
        'Veille uniquement passive (lire des articles) sans exploitation concrète.',
        'Confondre indicateur 23 (veille formation pro) et 24 (veille métier) — les deux sont nécessaires.'
      ],
      ressources: [
        { label: 'ACPR — Publications', url: 'https://acpr.banque-france.fr' }
      ],
      quiz: [

      ],
      miseEnApplication: {
        actions: [
          '<strong>S\'abonner aux sources sectorielles</strong> — Newsletter ACPR, Argus de l\'Assurance, Revue Banque, site ORIAS. Ce sont vos sources métier.',
          '<strong>Suivre les positions ACPR</strong> — Chaque nouvelle position ou recommandation de l\'ACPR peut impacter vos formations. Intégrez-les dans votre tableau de veille.',
          '<strong>Participer au réseau professionnel</strong> — Événements du secteur assurance/banque, groupes LinkedIn professionnels, échanges avec des courtiers/mandataires.',
          '<strong>Mettre à jour vos formations en conséquence</strong> — Chaque évolution métier identifiée doit se traduire par une mise à jour de vos contenus si pertinent.'
        ],
        comment: '<p>C\'est votre cœur de compétence. Vous formez des professionnels sur la réglementation — vous DEVEZ être à la pointe. Chaque position ACPR, chaque évolution du code des assurances, chaque nouvelle directive européenne doit être dans votre radar. Documentez votre veille et montrez comment elle alimente vos formations.</p>',
        verification: [
          'Êtes-vous abonné aux publications de l\'ACPR ?',
          'Pouvez-vous citer les 2-3 dernières évolutions réglementaires majeures dans votre secteur ?',
          'Ces évolutions sont-elles intégrées dans vos supports de formation ?'
        ]
      }
    },

    25: {
      id: 25,
      criterionId: 6,
      intitule: 'Veille sur les innovations pédagogiques et technologiques',
      type: 'commun',
      officiel: 'Le prestataire réalise une veille sur les innovations pédagogiques et technologiques permettant une évolution de ses prestations et en exploite les enseignements.',
      explication: 'Vous devez vous tenir informé des innovations pédagogiques (nouvelles méthodes, gamification, classes inversées, etc.) et technologiques (IA, réalité virtuelle, nouveaux LMS, outils collaboratifs) et les intégrer quand c\'est pertinent.',
      importance: 'Le secteur de la formation évolue rapidement. Pour un OF DDA/IOBSP, cela peut être : e-learning adaptatif, micro-learning sur mobile, utilisation de l\'IA pour personnaliser les parcours, outils de simulation pour les cas pratiques.',
      auditeurVerifie: [
        'Veille pédagogique et technologique documentée',
        'Sources identifiées (salons, publications, formations)',
        'Exploitation concrète (innovations testées ou adoptées)',
        'Évolution effective des pratiques pédagogiques'
      ],
      preuves: [
        { id: 'p25-1', label: 'Tableau de veille pédagogique et technologique' },
        { id: 'p25-2', label: 'Participation à des événements EdTech ou formation de formateurs' },
        { id: 'p25-3', label: 'Innovations intégrées dans les formations (exemples concrets)' },
        { id: 'p25-4', label: 'Tests ou pilotes de nouveaux outils documentés' }
      ],
      exemplesDDA: 'Veille pédagogique : « Participation au salon Learning Technologies 2026, test d\'un module de micro-learning DDA sur mobile (résultats : +15% de complétion). Intégration de cas pratiques interactifs sur notre LMS en remplacement des QCM classiques. Veille sur l\'utilisation de l\'IA générative pour la création de mises en situation personnalisées. »',
      erreurs: [
        'Aucune veille pédagogique — les méthodes de formation n\'évoluent jamais.',
        'Veille réalisée mais jamais mise en pratique.',
        'Se contenter de la même plateforme et des mêmes méthodes depuis des années sans questionner leur efficacité.'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'piege',
          question: 'L\'indicateur 25 demande une veille « pédagogique et technologique ». Votre OF utilise le même format de formation depuis 3 ans (présentiel classique avec diaporama). L\'auditeur risque-t-il de relever un problème ?',
          options: ['Non, si les stagiaires sont satisfaits', 'Oui, l\'absence d\'évolution suggère l\'absence de veille — même si vous gardez le même format, documentez que c\'est un choix éclairé', 'Non, on n\'est pas obligé d\'innover', 'Oui, il faut obligatoirement du e-learning'],
          correct: 1,
          explanation: 'L\'indicateur 25 ne vous oblige pas à tout changer chaque année. Mais il exige une VEILLE. Si vous gardez le présentiel classique, documentez POURQUOI : « Veille effectuée sur les outils de micro-learning et les plateformes interactives. Conclusion : le présentiel reste le format le plus adapté à notre public senior de courtiers. Test prévu en S2 2026 d\'un outil de quiz interactif. »'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Identifier 2-3 sources de veille pédagogique</strong> — Blogs EdTech, salon Learning Technologies, webinaires sur l\'ingénierie pédagogique.',
          '<strong>Tester au moins 1 innovation par an</strong> — Un nouvel outil, une nouvelle méthode, un nouveau format. Documentez le test et le résultat.',
          '<strong>Évaluer votre plateforme e-learning</strong> — Est-elle encore adaptée ? Y a-t-il mieux ? Faites le point annuellement.'
        ],
        comment: '<p>Pas besoin d\'être à la pointe de l\'innovation pédagogique. L\'auditeur veut voir que vous vous intéressez aux évolutions et que vous ne restez pas figé. Tester un outil de quiz interactif, passer d\'un QCM papier à un QCM en ligne, ajouter une vidéo dans votre module e-learning — ce sont des innovations concrètes et simples à documenter.</p>',
        verification: [
          'Pouvez-vous citer une innovation pédagogique ou technologique que vous avez testée ou adoptée récemment ?',
          'Avez-vous un point de veille pédagogique dans votre tableau de veille ?'
        ]
      }
    },

    26: {
      id: 26,
      criterionId: 6,
      intitule: 'Prise en compte du handicap',
      type: 'commun',
      officiel: 'Le prestataire mobilise les expertises, outils et réseaux nécessaires pour accueillir, accompagner/orienter ou former les publics en situation de handicap.',
      explication: 'Vous devez être en capacité d\'accueillir et d\'accompagner les personnes en situation de handicap, ou à défaut, de les orienter vers des structures adaptées. Cela implique de nommer un référent handicap, de connaître les ressources disponibles et d\'adapter vos formations.',
      importance: 'C\'est un indicateur renforcé en 2024. Même si votre public DDA/IOBSP est majoritairement en poste, vous devez pouvoir accueillir toute personne en situation de handicap. L\'auditeur est particulièrement attentif à cet indicateur.',
      auditeurVerifie: [
        'Nomination d\'un référent handicap',
        'Connaissance des acteurs et réseaux handicap (Agefiph, MDPH, Cap Emploi)',
        'Adaptations possibles documentées',
        'Communication sur l\'accessibilité',
        'Capacité effective d\'adaptation'
      ],
      preuves: [
        { id: 'p26-1', label: 'Référent handicap nommé (nom, coordonnées, fiche de poste)' },
        { id: 'p26-2', label: 'Liste des partenaires et ressources handicap (Agefiph, MDPH, Cap Emploi)' },
        { id: 'p26-3', label: 'Procédure d\'accueil des PSH documentée' },
        { id: 'p26-4', label: 'Mention de l\'accessibilité sur les supports de communication' },
        { id: 'p26-5', label: 'Adaptations possibles listées (temps supplémentaire, supports adaptés, accessibilité des locaux)' },
        { id: 'p26-6', label: 'Questionnaire d\'inscription intégrant la question du handicap' }
      ],
      exemplesDDA: 'Nommez un référent handicap (peut être le dirigeant dans un petit OF). Documentez : « Accessibilité de nos locaux : PMR oui/non. Adaptations possibles : temps supplémentaire pour les évaluations, supports en gros caractères, sous-titrage des vidéos. Partenaires : Agefiph [contact], MDPH du département, Cap Emploi. En cas de besoin non couvert, orientation vers [structure spécialisée]. » Ajoutez la question handicap dans votre questionnaire d\'inscription.',
      erreurs: [
        'Pas de référent handicap nommé — c\'est quasi systématiquement une non-conformité.',
        'Pas de connaissance des acteurs handicap (Agefiph, etc.).',
        'Aucune mention de l\'accessibilité dans les supports de communication.',
        'Répondre « on n\'a jamais eu de demande » — l\'auditeur attend une démarche proactive, pas réactive.'
      ],
      ressources: [
        { label: 'Agefiph — Ressource handicap formation', url: 'https://www.agefiph.fr' },
        { label: 'Ressource Handicap Formation', url: 'https://www.ressource-handicap-formation.fr' }
      ],
      quiz: [
        {
          difficulty: 'mise_en_situation',
          context: 'Un stagiaire vous contacte avant l\'inscription : « Je suis malentendant. Votre formation DDA est-elle accessible ? » Vous n\'avez jamais eu cette situation.',
          question: 'Que faites-vous ?',
          options: ['Vous refusez poliment car vous n\'êtes pas équipé', 'Vous prenez son contact, identifiez son besoin précis, puis cherchez une adaptation (sous-titrage, boucle magnétique, interprète) ou l\'orientez', 'Vous l\'inscrivez normalement sans adaptation', 'Vous lui demandez de trouver un OF spécialisé'],
          correct: 1,
          explanation: 'L\'indicateur 26 exige de « mobiliser les expertises et réseaux nécessaires ». Étape 1 : comprendre le besoin précis (quel degré de surdité, quel type d\'aide). Étape 2 : chercher une solution (sous-titrage des vidéos, boucle magnétique en salle, interprète LSF). Étape 3 : si impossible, orienter vers un OF adapté ou vers Agefiph/RHF pour trouver une solution. L\'essentiel : ne JAMAIS refuser sans chercher.',
          learnMore: 'Contactez Ressource Handicap Formation (réseau national) : ils peuvent vous accompagner GRATUITEMENT pour trouver des solutions d\'adaptation. C\'est exactement leur rôle.'
        },
        {
          difficulty: 'piege',
          question: 'Vous n\'avez jamais reçu de personne handicapée en formation. L\'auditeur vous demande ce que vous avez fait sur l\'indicateur 26. Que répondez-vous ?',
          options: ['« Ça ne nous est jamais arrivé, donc ce n\'est pas applicable »', 'Vous montrez votre démarche proactive : référent nommé, partenaires identifiés, question dans le formulaire, mention sur le site', 'Vous dites que vous êtes prêt à vous adapter si ça arrive', 'Vous dites que vos locaux ne sont pas PMR'],
          correct: 1,
          explanation: 'Répondre « ça ne nous est jamais arrivé » est la PIRE réponse en audit. L\'indicateur 26 exige une démarche PROACTIVE, pas réactive. L\'auditeur veut voir que vous avez préparé l\'accueil AVANT qu\'on vous le demande : référent nommé, partenaires connus, formulaire adapté, mention sur les supports.'
        },
        {
          difficulty: 'decouverte',
          question: 'Qui peut être référent handicap dans votre OF ?',
          options: ['Uniquement un professionnel du handicap certifié', 'N\'importe quel membre de l\'équipe, y compris le dirigeant', 'Uniquement le responsable pédagogique', 'Il faut obligatoirement un référent externe'],
          correct: 1,
          explanation: 'Dans un petit OF, le dirigeant peut tout à fait être le référent handicap. Il n\'y a pas de qualification requise. L\'important est que la personne soit identifiée, joignable, et qu\'elle connaisse les acteurs vers qui orienter (Agefiph, RHF, MDPH).'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Nommer un référent handicap</strong> — C\'est vous (dans un petit OF). Formalisez-le : « Le référent handicap est [votre nom], joignable à [email/tel]. »',
          '<strong>Constituer une liste de partenaires</strong> — Agefiph (financement d\'adaptations), Ressource Handicap Formation (réseau d\'appui), MDPH de votre département, Cap Emploi.',
          '<strong>Ajouter la question handicap dans vos formulaires</strong> — Dans le questionnaire d\'inscription : « Avez-vous des besoins spécifiques liés à une situation de handicap ? Si oui, contactez notre référent. »',
          '<strong>Mentionner l\'accessibilité sur tous vos supports</strong> — Site web, fiches programmes, CGV : « Notre organisme est sensibilisé à l\'accueil des PSH. Contactez notre référent handicap pour étudier les adaptations possibles. »',
          '<strong>Documenter les adaptations possibles</strong> — Listez ce que vous pouvez faire : temps supplémentaire aux évaluations, supports en gros caractères, sous-titrage vidéo, salle PMR si applicable. Et ce que vous ne pouvez pas faire (orientation vers un autre OF).'
        ],
        comment: '<p>Vous n\'avez PAS besoin d\'être expert du handicap ni d\'avoir des équipements spécialisés. Vous avez besoin d\'avoir RÉFLÉCHI au sujet et de savoir réagir. L\'auditeur est très attentif à cet indicateur. La question clé qu\'il posera : « Si une personne en situation de handicap vous contacte, que faites-vous ? » Vous devez avoir une réponse concrète, pas « ça ne nous est jamais arrivé ».</p>',
        verification: [
          'Avez-vous un référent handicap nommé et ses coordonnées sont-elles publiées ?',
          'Connaissez-vous au moins 2 organismes vers lesquels orienter (Agefiph, RHF) ?',
          'La question handicap figure-t-elle dans votre formulaire d\'inscription ?',
          'Votre site web mentionne-t-il l\'accessibilité ?'
        ]
      }
    },

    27: {
      id: 27,
      criterionId: 6,
      intitule: 'Sous-traitance et portage salarial',
      type: 'commun',
      officiel: 'Lorsque le prestataire fait appel à la sous-traitance ou au portage salarial, il s\'assure du respect de la conformité et de la cohérence des interventions.',
      explication: 'Si vous faites appel à des formateurs externes (sous-traitants, portage salarial, vacation), vous devez vous assurer qu\'ils respectent les mêmes exigences qualité que vos formateurs internes. Leur sélection, leur suivi et leur évaluation doivent être formalisés.',
      importance: 'Si vous utilisez des formateurs freelance pour vos formations DDA/IOBSP, cet indicateur est critique. Vous restez responsable de la qualité de la prestation même si elle est délivrée par un sous-traitant.',
      auditeurVerifie: [
        'Critères de sélection des sous-traitants',
        'Vérification de leurs compétences et qualifications',
        'Contractualisation formelle',
        'Suivi et évaluation des prestations sous-traitées',
        'Cohérence avec vos propres exigences qualité'
      ],
      preuves: [
        { id: 'p27-1', label: 'Contrats de sous-traitance avec cahier des charges' },
        { id: 'p27-2', label: 'CV et qualifications des formateurs externes vérifiés' },
        { id: 'p27-3', label: 'Critères de sélection documentés' },
        { id: 'p27-4', label: 'Évaluations des sous-traitants (retours stagiaires)' },
        { id: 'p27-5', label: 'Charte qualité signée par les sous-traitants' }
      ],
      exemplesDDA: 'Pour un formateur DDA externe : « Critères de sélection : minimum 7 ans d\'expérience en assurance, certification formateur, connaissance réglementaire à jour. Contrat de sous-traitance incluant : respect du programme validé, utilisation de nos supports, transmission des émargements, participation à l\'évaluation. Évaluation : analyse des retours stagiaires après chaque session. »',
      erreurs: [
        'Formateur externe sans contrat formel.',
        'Pas de vérification des compétences du sous-traitant.',
        'Sous-traitant qui utilise ses propres supports non validés par l\'OF.',
        'Pas d\'évaluation des prestations sous-traitées.'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'mise_en_situation',
          context: 'Vous envisagez de faire appel à un formateur freelance pour vos sessions DDA quand vous êtes débordé. Il est expert en assurance et disponible.',
          question: 'Quels documents devez-vous lui demander avant de le contractualiser ?',
          options: ['Juste un devis et une facture', 'CV, attestation d\'expérience, vérification ORIAS si applicable, et signature d\'un contrat de sous-traitance avec cahier des charges', 'Un extrait Kbis uniquement', 'Rien de spécial, vous le connaissez bien'],
          correct: 1,
          explanation: 'L\'indicateur 27 exige : des critères de sélection documentés, la vérification des compétences, et un contrat. Concrètement : CV + expérience sectorielle vérifiée, contrat de sous-traitance précisant vos exigences (programme, supports, émargements, évaluation), et une évaluation après chaque session.'
        },
        {
          difficulty: 'expert',
          context: 'Votre formateur externe DDA utilise ses propres slides au lieu de vos supports officiels. Les stagiaires sont satisfaits (4.8/5).',
          question: 'Y a-t-il un problème selon Qualiopi ?',
          options: ['Non, les résultats sont excellents', 'Oui, vous devez contrôler les contenus délivrés — le sous-traitant doit utiliser vos supports validés ou des supports approuvés par vous', 'Non, si les objectifs sont atteints', 'Oui, mais uniquement si les slides sont obsolètes'],
          correct: 1,
          explanation: 'L\'indicateur 27 exige le « respect de la conformité et de la cohérence des interventions ». Si votre sous-traitant utilise ses propres supports, vous ne contrôlez plus ce qui est enseigné. Les contenus pourraient diverger de votre programme validé. Soit il utilise vos supports, soit vous validez les siens formellement. La satisfaction ne dispense pas du contrôle qualité.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Rédiger un contrat de sous-traitance type</strong> — Incluant : respect de votre programme, utilisation de vos supports, transmission des émargements et évaluations, clause qualité.',
          '<strong>Vérifier les compétences</strong> — Avant de contractualiser, exigez CV, attestation d\'expérience dans le secteur, références.',
          '<strong>Évaluer après chaque intervention</strong> — Analysez les retours stagiaires spécifiquement pour ce formateur externe.',
          '<strong>Constituer un dossier par sous-traitant</strong> — Contrat, CV, vérifications effectuées, évaluations.'
        ],
        comment: '<p>Cet indicateur ne s\'applique que si vous faites appel à des formateurs externes (freelance, portage salarial). Si vous faites tout vous-même, désactivez-le dans les paramètres. Si vous utilisez des externes, l\'essentiel est de montrer que vous ne les prenez pas « au hasard » : vous les sélectionnez, vous les encadrez, vous les évaluez.</p>',
        verification: [
          'Chaque formateur externe a-t-il un contrat de sous-traitance signé ?',
          'Avez-vous vérifié et archivé leurs compétences (CV, expérience sectorielle) ?',
          'Analysez-vous les évaluations stagiaires par formateur ?'
        ]
      }
    },

    28: {
      id: 28,
      criterionId: 6,
      intitule: 'Formation en situation de travail (AFEST) et alternance',
      type: 'cfa',
      officiel: 'Lorsque les prestations dispensées au bénéficiaire comprennent des périodes de formation en situation de travail, le prestataire mobilise son réseau de partenaires socio-économiques pour co-construire l\'ingénierie de formation.',
      explication: 'Indicateur spécifique à l\'AFEST et l\'alternance. Non applicable pour un OF classique sans alternance.',
      importance: 'Non applicable à votre situation sauf si vous développez des formations en situation de travail.',
      auditeurVerifie: ['Réseau de partenaires mobilisé', 'Co-construction de l\'ingénierie'],
      preuves: [{ id: 'p28-1', label: 'Non applicable — indicateur AFEST/alternance' }],
      exemplesDDA: 'Non applicable pour des formations DDA/IOBSP classiques.',
      erreurs: [],
      ressources: [],
      quiz: [

      ],
      miseEnApplication: {
        actions: [
          'Non applicable à votre organisme (indicateur CFA). Aucune action requise.'
        ],
        comment: '<p>Cet indicateur concerne uniquement les Centres de Formation d\'Apprentis (CFA). En tant qu\'OF spécialisé DDA/IOBSP, vous n\'êtes pas concerné.</p>',
        verification: [
          'Vérifiez simplement que vous n\'êtes pas CFA. Si c\'est le cas, cet indicateur ne s\'applique pas.'
        ]
      }
    },

    29: {
      id: 29,
      criterionId: 6,
      intitule: 'Insertion professionnelle et poursuite d\'études',
      type: 'cfa',
      officiel: 'Le prestataire développe des actions qui concourent à l\'insertion professionnelle ou la poursuite d\'études par la voie de l\'apprentissage.',
      explication: 'Indicateur spécifique aux CFA. Non applicable aux organismes de formation classiques.',
      importance: 'Non applicable à votre situation (OF non-CFA).',
      auditeurVerifie: ['Actions d\'insertion professionnelle'],
      preuves: [{ id: 'p29-1', label: 'Non applicable — indicateur CFA uniquement' }],
      exemplesDDA: 'Non applicable.',
      erreurs: [],
      ressources: [],
      quiz: [

      ],
      miseEnApplication: {
        actions: [
          'Non applicable à votre organisme (indicateur CFA). Aucune action requise.'
        ],
        comment: '<p>Cet indicateur concerne uniquement les Centres de Formation d\'Apprentis (CFA). En tant qu\'OF spécialisé DDA/IOBSP, vous n\'êtes pas concerné.</p>',
        verification: [
          'Vérifiez simplement que vous n\'êtes pas CFA. Si c\'est le cas, cet indicateur ne s\'applique pas.'
        ]
      }
    },

    /* ── CRITÈRE 7 ── */
    30: {
      id: 30,
      criterionId: 7,
      intitule: 'Recueil des appréciations',
      type: 'commun',
      officiel: 'Le prestataire recueille les appréciations des parties prenantes : bénéficiaires, financeurs, équipes pédagogiques et entreprises concernées.',
      explication: 'Vous devez recueillir systématiquement les retours de TOUTES les parties prenantes : les stagiaires bien sûr, mais aussi les entreprises commanditaires, les financeurs (OPCO) et votre équipe pédagogique. Le recueil doit être formalisé et régulier.',
      importance: 'Les retours des stagiaires DDA sont aussi importants que ceux des entreprises qui les envoient en formation. Un employeur qui juge que la formation n\'a pas amélioré les pratiques de ses collaborateurs ne reviendra pas. L\'amélioration continue repose sur ces retours.',
      auditeurVerifie: [
        'Recueil systématique après chaque formation',
        'Parties prenantes multiples (pas seulement les stagiaires)',
        'Outil de recueil formalisé (questionnaire)',
        'Traitement et analyse des retours',
        'Actions d\'amélioration issues des retours'
      ],
      preuves: [
        { id: 'p30-1', label: 'Questionnaire de satisfaction stagiaires (à chaud et/ou à froid)' },
        { id: 'p30-2', label: 'Questionnaire de satisfaction entreprises/commanditaires' },
        { id: 'p30-3', label: 'Retours des formateurs (debriefing post-session)' },
        { id: 'p30-4', label: 'Synthèse des évaluations avec analyse et actions' },
        { id: 'p30-5', label: 'Historique des taux de satisfaction' }
      ],
      exemplesDDA: 'Après chaque session DDA : 1) Questionnaire à chaud (fin de formation) : satisfaction globale, qualité du formateur, pertinence du contenu, conditions matérielles. 2) Questionnaire à froid (J+30) : application en situation de travail. 3) Questionnaire entreprise (J+60) : impact sur les pratiques. 4) Debriefing formateur : points à améliorer. Analysez les résultats trimestriellement.',
      erreurs: [
        'Seul le questionnaire stagiaire à chaud est réalisé — il manque les autres parties prenantes.',
        'Les questionnaires sont collectés mais jamais analysés ni exploités.',
        'Pas de recueil à froid (impact sur le terrain).'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'decouverte',
          question: 'Quelles parties prenantes devez-vous consulter pour le recueil des appréciations (indicateur 30) ?',
          options: ['Uniquement les stagiaires', 'Bénéficiaires, financeurs, équipes pédagogiques et entreprises', 'Uniquement les stagiaires et leur employeur', 'Uniquement les OPCO'],
          correct: 1,
          explanation: 'L\'indicateur 30 mentionne explicitement QUATRE types de parties prenantes : bénéficiaires (stagiaires), financeurs (OPCO), équipes pédagogiques (formateurs) et entreprises (employeurs). Ne recueillir que la satisfaction stagiaire est insuffisant.'
        },
        {
          difficulty: 'mise_en_situation',
          context: 'Après chaque formation DDA, vous envoyez un questionnaire de satisfaction à chaud (fin de formation). C\'est votre seul dispositif de recueil.',
          question: 'Qu\'est-ce qui manque ?',
          options: ['Rien, c\'est le minimum requis', 'Un questionnaire à froid (J+30), un retour entreprise, et un debriefing formateur', 'Un questionnaire de satisfaction envoyé à l\'OPCO', 'Un entretien individuel avec chaque stagiaire'],
          correct: 1,
          explanation: 'Le questionnaire à chaud est un bon début mais ne couvre qu\'une partie prenante à un instant T. Il manque : le recueil à froid (le stagiaire applique-t-il les acquis ?), le retour entreprise (l\'impact est-il visible ?), et le debriefing formateur (quels ajustements ?). Ces 4 dispositifs forment un système de recueil complet.'
        },
        {
          difficulty: 'piege',
          question: 'Vos questionnaires de satisfaction sont collectés après chaque session mais vous ne les analysez qu\'une fois par an. Est-ce suffisant ?',
          options: ['Oui, une analyse annuelle est conforme', 'Non, l\'analyse doit être plus fréquente (trimestrielle recommandé) pour détecter les problèmes rapidement', 'Oui, si votre taux de satisfaction est bon', 'Cela dépend du volume de sessions'],
          correct: 1,
          explanation: 'Si un problème apparaît en janvier et que vous ne l\'analysez qu\'en décembre, vous avez eu 11 mois de sessions avec un problème non traité. L\'indicateur 32 attend une boucle d\'amélioration réactive. Analysez au minimum chaque trimestre — idéalement après chaque session.'
        },
        {
          difficulty: 'expert',
          context: 'En analysant vos données, vous remarquez que votre taux de satisfaction à froid (J+30) est significativement plus bas que votre satisfaction à chaud (4.7 à chaud vs 3.5 à froid).',
          question: 'Qu\'est-ce que cela signifie et que faites-vous ?',
          options: ['C\'est normal, la satisfaction baisse avec le temps', 'Cela signifie que les acquis ne sont pas transférables en situation de travail — il faut revoir votre ingénierie pédagogique', 'L\'évaluation à froid n\'est pas fiable', 'Il faut simplifier le questionnaire à froid'],
          correct: 1,
          explanation: 'Un écart significatif entre satisfaction à chaud et à froid est un signal d\'alarme : les stagiaires apprécient la formation SUR LE MOMENT mais ne parviennent pas à appliquer les acquis AU TRAVAIL. C\'est un problème d\'ingénierie pédagogique : peut-être trop théorique, pas assez de cas pratiques réalistes, pas de support d\'aide post-formation. C\'est exactement le type d\'analyse qui alimente l\'indicateur 32.',
          learnMore: 'Solutions possibles : ajouter des mises en situation réalistes, fournir des fiches outils utilisables au poste de travail, proposer une session de suivi à J+30 pour ancrer les acquis.'
        },
        {
          difficulty: 'mise_en_situation',
          context: 'Un employeur vous appelle pour se plaindre : « Mon collaborateur a suivi votre formation DDA il y a un mois et il ne sait toujours pas appliquer le devoir de conseil correctement. »',
          question: 'Comment catégorisez-vous et traitez-vous cette situation ?',
          options: ['Ce n\'est pas une réclamation, c\'est un retour d\'appréciation', 'C\'est une réclamation à enregistrer dans votre registre, à analyser et à traiter avec une action corrective', 'Vous renvoyez vers le stagiaire', 'Vous proposez une remise commerciale'],
          correct: 1,
          explanation: 'Cet appel exprime un MÉCONTENTEMENT sur le résultat de la prestation = c\'est une réclamation (indicateur 31). Enregistrez-la, analysez (le programme couvre-t-il suffisamment le devoir de conseil ? Le QCM est-il assez discriminant ? Le transfert en situation de travail est-il accompagné ?), et proposez une action (session de rattrapage, support complémentaire). Informez l\'employeur de votre démarche.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Créer un questionnaire de satisfaction à chaud</strong> — Envoyé en fin de formation. Questions : satisfaction globale (/5), qualité du formateur, pertinence du contenu, conditions matérielles, points à améliorer (question ouverte).',
          '<strong>Créer un questionnaire à froid (J+30)</strong> — Envoyé 1 mois après : « Avez-vous pu appliquer les acquis ? Les contenus étaient-ils adaptés à votre pratique ? »',
          '<strong>Recueillir les retours entreprise</strong> — Pour les commandes entreprise, envoyez un questionnaire au responsable formation : « La formation a-t-elle répondu aux besoins de vos collaborateurs ? »',
          '<strong>Faire un debriefing formateur</strong> — Après chaque session, le formateur note : ce qui a bien marché, ce qui doit être amélioré.',
          '<strong>Analyser trimestriellement</strong> — Compilez les résultats dans un tableau de synthèse. Identifiez les tendances (baisse de satisfaction, thématique mal notée).'
        ],
        comment: '<p>La satisfaction à chaud est la plus facile — envoyez un Google Form ou utilisez l\'outil intégré à votre LMS en fin de session. Le questionnaire à froid et le retour entreprise sont souvent oubliés mais très valorisés par l\'auditeur. Automatisez les envois (email automatique J+30 via votre outil de gestion). Le debriefing formateur peut être un simple formulaire de 5 questions à remplir en 5 minutes après chaque session.</p>',
        verification: [
          'Avez-vous un questionnaire de satisfaction envoyé systématiquement en fin de formation ?',
          'Avez-vous un dispositif de recueil à froid (J+30 ou plus) ?',
          'Recueillez-vous les retours des entreprises commanditaires ?',
          'Analysez-vous les résultats au moins trimestriellement ?'
        ]
      }
    },

    31: {
      id: 31,
      criterionId: 7,
      intitule: 'Traitement des difficultés, réclamations et aléas',
      type: 'commun',
      officiel: 'Le prestataire met en œuvre des modalités de traitement des difficultés rencontrées par les parties prenantes, des réclamations exprimées par celles-ci, des aléas survenus en cours de prestation.',
      explication: 'Vous devez avoir un processus formel pour traiter les réclamations, les difficultés signalées et les incidents. Ce processus doit être connu, accessible et aboutir à des actions correctives tracées.',
      importance: 'Un stagiaire DDA insatisfait, un problème technique sur votre plateforme e-learning, un formateur absent au dernier moment : ces situations doivent être gérées de manière professionnelle et documentée. C\'est aussi un enjeu commercial et réputationnel.',
      auditeurVerifie: [
        'Processus de traitement des réclamations formalisé',
        'Accessibilité du dispositif (les parties prenantes savent comment réclamer)',
        'Traçabilité des réclamations et leur traitement',
        'Délais de traitement raisonnables',
        'Actions correctives mises en œuvre'
      ],
      preuves: [
        { id: 'p31-1', label: 'Procédure de traitement des réclamations documentée' },
        { id: 'p31-2', label: 'Registre des réclamations avec suivi (date, objet, traitement, clôture)' },
        { id: 'p31-3', label: 'Email ou formulaire de réclamation accessible aux stagiaires' },
        { id: 'p31-4', label: 'Exemples de réclamations traitées avec actions correctives' },
        { id: 'p31-5', label: 'Procédure de gestion des aléas (annulation, remplacement formateur, panne technique)' }
      ],
      exemplesDDA: 'Processus de réclamation : « Toute réclamation peut être adressée par email à [qualite@of.fr]. Accusé de réception sous 48h, traitement sous 15 jours, réponse écrite au réclamant. Registre tenu dans [outil]. Exemple : réclamation d\'un stagiaire sur un problème de connexion e-learning → analyse de l\'incident, résolution technique, session de rattrapage proposée, réponse envoyée. »',
      erreurs: [
        'Pas de processus formalisé — les réclamations sont traitées « au cas par cas » sans traçabilité.',
        'Les stagiaires ne savent pas comment faire une réclamation.',
        'Réclamations reçues mais pas de registre ni de suivi.',
        'Pas d\'actions correctives après une réclamation récurrente.'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'mise_en_situation',
          context: 'Un stagiaire vous envoie un email furieux : « Votre plateforme e-learning a planté 3 fois pendant ma formation DDA. J\'ai perdu mon avancement. C\'est inadmissible. »',
          question: 'Comment traitez-vous cette réclamation selon l\'indicateur 31 ?',
          options: ['Vous répondez rapidement par email en vous excusant', 'Accusé de réception 48h, enregistrement dans le registre, analyse technique, action corrective, réponse écrite au stagiaire, suivi', 'Vous transférez à votre prestataire technique', 'Vous proposez un geste commercial'],
          correct: 1,
          explanation: 'L\'indicateur 31 exige un PROCESSUS complet : 1) Accusé de réception rapide, 2) Enregistrement dans le registre des réclamations, 3) Analyse (qu\'est-ce qui a causé le problème ?), 4) Action corrective (correctif technique), 5) Réponse écrite au réclamant avec la solution, 6) Vérification que le problème est résolu. Tout est tracé.'
        },
        {
          difficulty: 'decouverte',
          question: 'Vous n\'avez encore reçu aucune réclamation. L\'indicateur 31 s\'applique-t-il ?',
          options: ['Non, pas de réclamation = pas de traitement nécessaire', 'Oui, le PROCESSUS de traitement doit être en place, même sans réclamation', 'Non, il s\'activera quand une réclamation arrivera', 'Cela dépend de l\'ancienneté de l\'OF'],
          correct: 1,
          explanation: 'L\'auditeur vérifie que le processus EXISTE et est accessible, pas que vous ayez reçu des réclamations. En audit initial, un registre vide est normal. Mais vous devez montrer : la procédure écrite, l\'adresse de contact publiée dans vos CGV/règlement intérieur, le registre prêt à l\'emploi.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Écrire votre procédure de réclamation</strong> — Document simple : « Comment réclamer : envoyer un email à [qualite@votreof.fr]. Accusé de réception sous 48h. Traitement sous 15 jours. Réponse écrite au réclamant. »',
          '<strong>Créer un registre des réclamations</strong> — Tableur avec colonnes : date de réception, émetteur, objet, date de traitement, action corrective, date de clôture, satisfaction du réclamant.',
          '<strong>Communiquer le dispositif</strong> — La procédure de réclamation doit figurer dans vos CGV, votre règlement intérieur, et idéalement sur votre site.',
          '<strong>Inclure les aléas</strong> — Ajoutez dans votre procédure la gestion des imprévus : annulation de session, remplacement de formateur, panne technique.'
        ],
        comment: '<p>En audit initial, vous n\'aurez peut-être aucune réclamation. Ce n\'est pas un problème — l\'auditeur vérifie que le PROCESSUS est en place, pas que vous avez reçu des réclamations. Si vous n\'avez aucune réclamation, montrez votre registre vide et expliquez votre processus. Par contre, si vous avez reçu des réclamations informelles (email de mécontentement, appel), l\'auditeur s\'attend à ce qu\'elles soient dans le registre.</p>',
        verification: [
          'Votre procédure de réclamation est-elle écrite et accessible aux stagiaires ?',
          'Avez-vous un registre des réclamations (même vide) ?',
          'L\'adresse de réclamation est-elle mentionnée dans vos CGV et votre règlement intérieur ?',
          'Avez-vous une procédure de gestion des aléas (annulation, panne) ?'
        ]
      }
    },

    32: {
      id: 32,
      criterionId: 7,
      intitule: 'Amélioration continue',
      type: 'commun',
      officiel: 'Le prestataire met en œuvre des mesures d\'amélioration à partir de l\'analyse des appréciations et des réclamations.',
      explication: 'C\'est la boucle qui ferme le système qualité : les retours (indicateur 30) et les réclamations (indicateur 31) doivent conduire à des actions concrètes d\'amélioration. Ces actions doivent être documentées et leur efficacité vérifiée.',
      importance: 'C\'est l\'indicateur qui démontre que votre démarche qualité est vivante et pas simplement administrative. Pour votre audit de surveillance (18 mois après l\'initial), l\'auditeur vérifiera que vous avez effectivement amélioré vos pratiques.',
      auditeurVerifie: [
        'Analyse des données collectées (satisfaction, réclamations, résultats)',
        'Identification d\'actions d\'amélioration concrètes',
        'Mise en œuvre effective de ces actions',
        'Vérification de l\'efficacité des actions menées',
        'Bilan périodique de l\'amélioration continue'
      ],
      preuves: [
        { id: 'p32-1', label: 'Plan d\'actions d\'amélioration continue (PDCA)' },
        { id: 'p32-2', label: 'CR de revues qualité périodiques' },
        { id: 'p32-3', label: 'Exemples d\'améliorations concrètes réalisées' },
        { id: 'p32-4', label: 'Mesure de l\'efficacité des actions (avant/après)' },
        { id: 'p32-5', label: 'Bilan annuel de l\'amélioration continue' }
      ],
      exemplesDDA: 'Plan d\'amélioration continue : « 1) Satisfaction module LCB-FT en baisse (3.2/5 vs 4.5/5 moyenne) → action : refonte du module avec plus de cas pratiques → résultat après refonte : 4.3/5. 2) Réclamation récurrente sur les délais d\'envoi des attestations → action : automatisation via SmartOF → délai passé de 15j à 48h. » Présentez un bilan annuel avec les améliorations majeures.',
      erreurs: [
        'Pas d\'analyse des retours — les questionnaires sont collectés mais jamais exploités.',
        'Actions d\'amélioration identifiées mais jamais mises en œuvre.',
        'Pas de mesure d\'efficacité — on ne vérifie jamais si l\'amélioration a fonctionné.',
        'Pas de bilan périodique — l\'amélioration continue est vue comme un exercice ponctuel et non un processus permanent.'
      ],
      ressources: [],
      quiz: [
        {
          difficulty: 'piege',
          context: 'Vous analysez vos questionnaires de satisfaction. Résultat : 4.7/5 de moyenne. Tout va bien.',
          question: 'Selon l\'indicateur 32 (amélioration continue), est-il suffisant de constater que tout va bien ?',
          options: ['Oui, un bon résultat ne nécessite pas d\'action', 'Non, même avec de bons résultats, vous devez identifier des axes d\'amélioration et documenter votre réflexion', 'Oui, concentrez-vous sur les points faibles', 'Cela dépend du benchmark du secteur'],
          correct: 1,
          explanation: 'L\'amélioration continue est un PROCESSUS PERMANENT, pas un correctif en cas de problème. Même à 4.7/5, il y a toujours des axes : « Le module LCB-FT est à 4.2 alors que les autres sont à 4.9 → action : enrichir les cas pratiques. » L\'auditeur vérifie votre capacité à analyser et à progresser, pas que vous soyez parfait.',
          learnMore: 'L\'auditeur de surveillance (18 mois après) vérifiera spécifiquement ce que vous avez AMÉLIORÉ. Si vous présentez les mêmes résultats sans aucune action, c\'est un signal d\'absence de démarche qualité.'
        },
        {
          difficulty: 'expert',
          context: 'Vous êtes en audit de surveillance. L\'auditeur vous demande : « Qu\'avez-vous amélioré depuis l\'audit initial il y a 18 mois ? » Vous répondez : « On a maintenu notre qualité, tout fonctionne bien. »',
          question: 'Comment l\'auditeur va-t-il réagir ?',
          options: ['Il sera satisfait de la stabilité', 'Il relèvera probablement une non-conformité sur l\'indicateur 32 car « maintenir » n\'est pas « améliorer »', 'Il passera au critère suivant', 'Il vous félicitera'],
          correct: 1,
          explanation: 'C\'est un piège mortel en audit de surveillance. L\'indicateur 32 exige des MESURES D\'AMÉLIORATION concrètes. « Tout va bien » signifie pour l\'auditeur que vous n\'avez pas de démarche d\'amélioration continue. Il attend : « Nous avons refondu le module LCB-FT (satisfaction passée de 3.8 à 4.5), automatisé l\'envoi des attestations (délai passé de 10j à 48h), et ajouté un questionnaire à froid (taux de réponse : 65%). »',
          learnMore: 'Commencez dès maintenant à documenter CHAQUE amélioration, même mineure. En 18 mois, vous accumulerez un dossier solide pour l\'audit de surveillance.'
        },
        {
          difficulty: 'mise_en_situation',
          context: 'Lors de votre revue qualité trimestrielle, vous constatez que 3 stagiaires sur 25 ont abandonné votre formation DDA e-learning sans la terminer sur le dernier trimestre.',
          question: 'Quelle démarche d\'amélioration continue adoptez-vous ?',
          options: ['3/25 c\'est un taux d\'abandon acceptable, rien à faire', 'Analyser les causes (technique ? emploi du temps ? difficulté ?), mettre en place une action corrective et vérifier son efficacité', 'Durcir les conditions d\'inscription', 'Envoyer un email de mécontentement aux 3 stagiaires'],
          correct: 1,
          explanation: 'Le cycle PDCA : PLAN (analyser les causes des 3 abandons — contactez-les pour comprendre), DO (mettre en place une action : relances plus fréquentes, module d\'accueil, hotline), CHECK (mesurer le taux d\'abandon au trimestre suivant), ACT (pérenniser si ça marche, ajuster sinon). C\'est exactement ce que l\'auditeur veut voir dans votre plan d\'amélioration continue.'
        }
      ],
      miseEnApplication: {
        actions: [
          '<strong>Planifier une revue qualité périodique</strong> — 1 fois par trimestre ou semestre, prenez 2h pour analyser : les retours de satisfaction, les réclamations, les résultats des QCM, les évolutions réglementaires, et identifiez les actions d\'amélioration.',
          '<strong>Tenir un plan d\'actions</strong> — Tableur avec : problème identifié, action décidée, responsable, échéance, statut, résultat (le cycle PDCA).',
          '<strong>Mesurer l\'efficacité</strong> — Après chaque action d\'amélioration, vérifiez le résultat. Ex : « Module LCB-FT refondu → satisfaction passée de 3.2 à 4.3/5. »',
          '<strong>Faire un bilan annuel</strong> — Document de synthèse : les améliorations majeures de l\'année, les résultats obtenus, les axes d\'amélioration pour l\'année suivante.'
        ],
        comment: '<p>L\'amélioration continue, c\'est la preuve que votre système qualité est VIVANT. En audit de surveillance (18 mois après l\'initial), c\'est LE point que l\'auditeur va scruter. Il va vous demander : « Qu\'avez-vous amélioré depuis l\'audit initial ? » et il veut des preuves concrètes, pas des intentions. Commencez dès maintenant à documenter chaque amélioration, même petite (changé le format du QCM, ajouté un cas pratique, raccourci le délai d\'envoi des attestations).</p>',
        verification: [
          'Avez-vous un plan d\'actions d\'amélioration avec des actions concrètes (pas juste des intentions) ?',
          'Pouvez-vous montrer au moins 2-3 améliorations concrètes réalisées avec leur impact mesuré ?',
          'Faites-vous des revues qualité périodiques (même informelles, mais documentées) ?',
          'Avez-vous un bilan annuel de l\'amélioration continue ?'
        ]
      }
    }
  },

  /* ════════════════════════════════════════════════════
     GLOSSAIRE
     ════════════════════════════════════════════════════ */
  glossary: [
    { term: 'ACPR', definition: 'Autorité de Contrôle Prudentiel et de Résolution. Organisme de supervision de la banque et de l\'assurance en France, adossé à la Banque de France. L\'ACPR contrôle notamment le respect des obligations de formation DDA et IOBSP.' },
    { term: 'AFEST', definition: 'Action de Formation en Situation de Travail. Modalité de formation qui se déroule sur le poste de travail du salarié, encadrée par un formateur et comportant des phases réflexives.' },
    { term: 'AMF', definition: 'Autorité des Marchés Financiers. Régulateur des marchés financiers en France. Intervient dans la réglementation de certaines formations financières.' },
    { term: 'BPF', definition: 'Bilan Pédagogique et Financier. Document annuel obligatoire que tout organisme de formation doit transmettre à la DREETS avant le 30 avril, récapitulant l\'activité de formation de l\'année précédente.' },
    { term: 'CFA', definition: 'Centre de Formation d\'Apprentis. Établissement de formation assurant un enseignement en alternance. Les CFA sont soumis à l\'intégralité des 32 indicateurs Qualiopi.' },
    { term: 'CGV', definition: 'Conditions Générales de Vente. Document contractuel détaillant les conditions commerciales de vos formations (tarifs, modalités de paiement, conditions d\'annulation, etc.).' },
    { term: 'COFRAC', definition: 'Comité français d\'accréditation. Organisme qui accrédite les certificateurs Qualiopi. Un organisme certificateur Qualiopi doit être accrédité par le COFRAC (ou autorisé par France Compétences).' },
    { term: 'DDA', definition: 'Directive sur la Distribution d\'Assurance (directive européenne 2016/97). Impose aux professionnels de l\'assurance une obligation de formation continue (minimum 15h/an). C\'est le cadre réglementaire de vos formations assurance.' },
    { term: 'DGEFP', definition: 'Délégation Générale à l\'Emploi et à la Formation Professionnelle. Direction du ministère du Travail en charge de la politique de formation professionnelle.' },
    { term: 'DREETS', definition: 'Direction Régionale de l\'Économie, de l\'Emploi, du Travail et des Solidarités. Administrations régionales qui contrôlent les organismes de formation (déclaration d\'activité, BPF, contrôle).' },
    { term: 'France Compétences', definition: 'Autorité nationale de financement et de régulation de la formation professionnelle et de l\'apprentissage. Elle gère le RNCP, le RS, régule les OPCO et définit le cadre Qualiopi.' },
    { term: 'IOBSP', definition: 'Intermédiaire en Opérations de Banque et en Services de Paiement. Statut réglementé de professionnel qui propose des crédits, des services de paiement ou des opérations bancaires. Soumis à des obligations de formation et d\'habilitation.' },
    { term: 'LCB-FT', definition: 'Lutte Contre le Blanchiment de capitaux et le Financement du Terrorisme. Thématique réglementaire obligatoire dans les formations DDA et IOBSP, imposée par l\'ACPR.' },
    { term: 'NDA', definition: 'Numéro de Déclaration d\'Activité. Numéro attribué par la DREETS lors de la déclaration d\'activité de l\'organisme de formation. Obligatoire pour exercer et mentionné sur tous les documents commerciaux.' },
    { term: 'OF', definition: 'Organisme de Formation. Toute personne physique ou morale qui réalise des actions de formation professionnelle et dispose d\'un numéro de déclaration d\'activité.' },
    { term: 'OPCO', definition: 'Opérateur de Compétences. Organisme agréé qui finance la formation professionnelle des salariés. Les OPCO du secteur finance/assurance incluent notamment Atlas et OPCO EP.' },
    { term: 'ORIAS', definition: 'Organisme pour le Registre unique des Intermédiaires en Assurance, banque et finance. Registre obligatoire pour les professionnels DDA et IOBSP. L\'inscription à l\'ORIAS conditionne l\'exercice de l\'activité.' },
    { term: 'PDCA', definition: 'Plan-Do-Check-Act (Planifier-Réaliser-Vérifier-Agir). Cycle d\'amélioration continue utilisé en management de la qualité. C\'est le cadre de référence pour l\'indicateur 32.' },
    { term: 'PSH', definition: 'Personne en Situation de Handicap. L\'accueil des PSH fait l\'objet de l\'indicateur 26, renforcé dans les dernières versions du guide de lecture.' },
    { term: 'Qualiopi', definition: 'Certification qualité des prestataires d\'actions concourant au développement des compétences. Obligatoire depuis le 1er janvier 2022 pour accéder aux financements publics et mutualisés (OPCO, CPF, Pôle Emploi).' },
    { term: 'RNCP', definition: 'Répertoire National des Certifications Professionnelles. Registre des certifications à finalité professionnelle (diplômes, titres, CQP). Géré par France Compétences.' },
    { term: 'RNQ', definition: 'Référentiel National Qualité. Document officiel qui définit les 7 critères et 32 indicateurs de la certification Qualiopi. Établi par le décret n°2019-565.' },
    { term: 'RS', definition: 'Répertoire Spécifique. Registre des certifications et habilitations correspondant à des compétences professionnelles complémentaires (non diplômes). Certaines habilitations IOBSP peuvent y être inscrites.' },
    { term: 'VAE', definition: 'Validation des Acquis de l\'Expérience. Dispositif permettant d\'obtenir une certification en faisant valoir son expérience professionnelle. Soumis à des indicateurs Qualiopi spécifiques.' }
  ]
};
