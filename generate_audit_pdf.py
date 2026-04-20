#!/usr/bin/env python3
"""Generate Qualiopi pre-audit PDF report for Digit Formations."""

from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm, mm
from reportlab.lib.colors import HexColor, black, white
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    PageBreak, KeepTogether, HRFlowable
)
from reportlab.lib import colors
import os

OUTPUT_PATH = os.path.join(os.path.dirname(__file__), "rapport-pre-audit-qualiopi-digit-formations.pdf")

# Colors
BLUE_DARK = HexColor("#1a365d")
BLUE_MED = HexColor("#2b6cb0")
BLUE_LIGHT = HexColor("#ebf4ff")
RED = HexColor("#c53030")
RED_LIGHT = HexColor("#fff5f5")
GREEN = HexColor("#276749")
GREEN_LIGHT = HexColor("#f0fff4")
ORANGE = HexColor("#c05621")
ORANGE_LIGHT = HexColor("#fffaf0")
GRAY = HexColor("#718096")
GRAY_LIGHT = HexColor("#f7fafc")
GRAY_BORDER = HexColor("#e2e8f0")

def create_styles():
    styles = getSampleStyleSheet()

    styles.add(ParagraphStyle(
        'ReportTitle', parent=styles['Title'],
        fontSize=22, textColor=BLUE_DARK, spaceAfter=6,
        alignment=TA_LEFT, fontName='Helvetica-Bold'
    ))
    styles.add(ParagraphStyle(
        'ReportSubtitle', parent=styles['Normal'],
        fontSize=11, textColor=GRAY, spaceAfter=4,
        fontName='Helvetica'
    ))
    styles.add(ParagraphStyle(
        'H1', parent=styles['Heading1'],
        fontSize=16, textColor=BLUE_DARK, spaceBefore=20, spaceAfter=10,
        fontName='Helvetica-Bold', borderWidth=0,
        borderPadding=0, borderColor=BLUE_MED
    ))
    styles.add(ParagraphStyle(
        'H2', parent=styles['Heading2'],
        fontSize=13, textColor=BLUE_MED, spaceBefore=14, spaceAfter=8,
        fontName='Helvetica-Bold'
    ))
    styles.add(ParagraphStyle(
        'H3', parent=styles['Heading3'],
        fontSize=11, textColor=BLUE_DARK, spaceBefore=10, spaceAfter=6,
        fontName='Helvetica-Bold'
    ))
    styles.add(ParagraphStyle(
        'BodyText2', parent=styles['Normal'],
        fontSize=9, leading=13, textColor=black,
        fontName='Helvetica', alignment=TA_JUSTIFY
    ))
    styles.add(ParagraphStyle(
        'BulletCustom', parent=styles['Normal'],
        fontSize=9, leading=13, textColor=black,
        fontName='Helvetica', leftIndent=15, bulletIndent=5
    ))
    styles.add(ParagraphStyle(
        'SmallGray', parent=styles['Normal'],
        fontSize=8, textColor=GRAY, fontName='Helvetica'
    ))
    styles.add(ParagraphStyle(
        'NCTitle', parent=styles['Normal'],
        fontSize=11, textColor=RED, fontName='Helvetica-Bold',
        spaceBefore=8, spaceAfter=4
    ))
    styles.add(ParagraphStyle(
        'OBSTitle', parent=styles['Normal'],
        fontSize=11, textColor=ORANGE, fontName='Helvetica-Bold',
        spaceBefore=8, spaceAfter=4
    ))
    styles.add(ParagraphStyle(
        'PointFort', parent=styles['Normal'],
        fontSize=9, leading=13, textColor=GREEN,
        fontName='Helvetica', leftIndent=15, bulletIndent=5
    ))
    styles.add(ParagraphStyle(
        'TableCell', parent=styles['Normal'],
        fontSize=8, leading=10, fontName='Helvetica'
    ))
    styles.add(ParagraphStyle(
        'TableHeader', parent=styles['Normal'],
        fontSize=8, leading=10, fontName='Helvetica-Bold', textColor=white
    ))
    styles.add(ParagraphStyle(
        'VerdictConf', parent=styles['Normal'],
        fontSize=10, textColor=GREEN, fontName='Helvetica-Bold'
    ))
    styles.add(ParagraphStyle(
        'VerdictNC', parent=styles['Normal'],
        fontSize=10, textColor=RED, fontName='Helvetica-Bold'
    ))
    styles.add(ParagraphStyle(
        'VerdictObs', parent=styles['Normal'],
        fontSize=10, textColor=ORANGE, fontName='Helvetica-Bold'
    ))
    return styles

def make_table(headers, rows, col_widths=None):
    """Create a styled table."""
    s = getSampleStyleSheet()
    hstyle = ParagraphStyle('th', parent=s['Normal'], fontSize=8, leading=10, fontName='Helvetica-Bold', textColor=white)
    cstyle = ParagraphStyle('td', parent=s['Normal'], fontSize=8, leading=10, fontName='Helvetica')

    data = [[Paragraph(h, hstyle) for h in headers]]
    for row in rows:
        data.append([Paragraph(str(c), cstyle) for c in row])

    t = Table(data, colWidths=col_widths, repeatRows=1)
    style = TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), BLUE_DARK),
        ('TEXTCOLOR', (0, 0), (-1, 0), white),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, -1), 8),
        ('ALIGN', (0, 0), (-1, 0), 'LEFT'),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('GRID', (0, 0), (-1, -1), 0.5, GRAY_BORDER),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [white, GRAY_LIGHT]),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('LEFTPADDING', (0, 0), (-1, -1), 6),
        ('RIGHTPADDING', (0, 0), (-1, -1), 6),
    ])
    t.setStyle(style)
    return t

def make_checklist_table(items):
    """items: list of (status_emoji, point, constat)"""
    s = getSampleStyleSheet()
    hstyle = ParagraphStyle('th2', parent=s['Normal'], fontSize=8, leading=10, fontName='Helvetica-Bold', textColor=white)
    cstyle = ParagraphStyle('td2', parent=s['Normal'], fontSize=8, leading=10, fontName='Helvetica')

    status_style_ok = ParagraphStyle('sok', parent=s['Normal'], fontSize=9, leading=10, fontName='Helvetica-Bold', textColor=GREEN, alignment=TA_CENTER)
    status_style_nc = ParagraphStyle('snc', parent=s['Normal'], fontSize=9, leading=10, fontName='Helvetica-Bold', textColor=RED, alignment=TA_CENTER)
    status_style_obs = ParagraphStyle('sobs', parent=s['Normal'], fontSize=9, leading=10, fontName='Helvetica-Bold', textColor=ORANGE, alignment=TA_CENTER)
    status_style_na = ParagraphStyle('sna', parent=s['Normal'], fontSize=8, leading=10, fontName='Helvetica', textColor=GRAY, alignment=TA_CENTER)

    data = [[Paragraph("Statut", hstyle), Paragraph("Point de controle", hstyle), Paragraph("Constat", hstyle)]]

    for status, point, constat in items:
        if status == "OK":
            sp = Paragraph("CONFORME", status_style_ok)
        elif status == "NC":
            sp = Paragraph("NON-CONF.", status_style_nc)
        elif status == "OBS":
            sp = Paragraph("OBS.", status_style_obs)
        else:
            sp = Paragraph("N/A", status_style_na)
        data.append([sp, Paragraph(point, cstyle), Paragraph(constat, cstyle)])

    t = Table(data, colWidths=[55, 130, 280], repeatRows=1)
    style = TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), BLUE_DARK),
        ('TEXTCOLOR', (0, 0), (-1, 0), white),
        ('GRID', (0, 0), (-1, -1), 0.5, GRAY_BORDER),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [white, GRAY_LIGHT]),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('LEFTPADDING', (0, 0), (-1, -1), 4),
        ('RIGHTPADDING', (0, 0), (-1, -1), 4),
    ])
    t.setStyle(style)
    return t

def hr():
    return HRFlowable(width="100%", thickness=0.5, color=GRAY_BORDER, spaceBefore=6, spaceAfter=6)

def build_pdf():
    styles = create_styles()
    story = []

    # === TITLE PAGE ===
    story.append(Spacer(1, 3*cm))
    story.append(Paragraph("RAPPORT DE PRE-AUDIT QUALIOPI", styles['ReportTitle']))
    story.append(Paragraph("Audit du site web", styles['ReportSubtitle']))
    story.append(Spacer(1, 1*cm))
    story.append(hr())

    meta = [
        ("Date", "31 mars 2026"),
        ("URL auditee", "https://www.digit-formations.fr/"),
        ("Perimetre", "Formations digitales (SEO, SEA, LinkedIn, ChatGPT, IA, Reseaux sociaux, Creation site internet, Canva) - dont 1 formation certifiante (RS7344)"),
        ("Type", "Pre-audit de conformite - volet site web"),
        ("Auditeur", "Agent IA Qualiopi"),
    ]
    for label, value in meta:
        story.append(Paragraph(f"<b>{label} :</b> {value}", styles['BodyText2']))
        story.append(Spacer(1, 2))

    story.append(Spacer(1, 8))
    story.append(Paragraph(
        "<i>Note : L'organisme Digit Formations propose des formations digitales, non DDA/IOBSP. "
        "Le referentiel Qualiopi s'applique de maniere identique. Les indicateurs certifiants (3, 7, 16) "
        "sont applicables pour la formation IA (RS7344).</i>", styles['SmallGray']))
    story.append(Spacer(1, 4))
    story.append(Paragraph(
        "<i>Limite technique : Les pages Mentions legales, CGV et Politique de confidentialite sont rendues "
        "en JavaScript et n'ont pas pu etre lues. Une seconde passe via navigateur serait necessaire.</i>",
        styles['SmallGray']))

    story.append(PageBreak())

    # === SYNTHESE GENERALE ===
    story.append(Paragraph("1. Synthese generale", styles['H1']))

    synth_rows = [
        ("1 - Information du public", "1", "0", "1", "0"),
        ("2 - Objectifs et adaptation", "4, 5, 6", "0", "0", "3"),
        ("3 - Adaptation aux publics", "9", "0", "0", "1"),
        ("4 - Adequation des moyens", "17", "0", "0", "1"),
        ("5 - Qualification intervenants", "(Groupe C)", "-", "-", "-"),
        ("6 - Environnement professionnel", "23, 26", "0", "1", "1"),
        ("7 - Appreciations/reclamations", "2, 3, 30", "0", "2", "1"),
    ]
    story.append(make_table(
        ["Critere", "Indicateurs", "Conformes", "Non-conf.", "Observations"],
        synth_rows,
        col_widths=[140, 65, 60, 60, 70]
    ))

    story.append(Spacer(1, 10))
    story.append(Paragraph("<b>Score de conformite web (Groupes A+B) : 0/12 points conformes (0%)</b>", styles['BodyText2']))
    story.append(Paragraph("<bullet>&bull;</bullet> Non-conformites majeures : <b>4</b>", styles['BulletCustom']))
    story.append(Paragraph("<bullet>&bull;</bullet> Observations (partiellement conforme) : <b>7</b>", styles['BulletCustom']))
    story.append(Paragraph("<bullet>&bull;</bullet> Conforme : <b>0</b>", styles['BulletCustom']))

    story.append(Spacer(1, 8))
    story.append(Paragraph(
        "Ce score bas ne signifie pas que l'organisme est de mauvaise qualite. Il revele que le <b>site web</b> "
        "ne reflete pas suffisamment les pratiques internes exigees par Qualiopi. L'essentiel des corrections "
        "porte sur l'ajout d'informations manquantes sur les fiches formation et la creation de pages dediees.",
        styles['BodyText2']))

    story.append(hr())

    # === CARTOGRAPHIE ===
    story.append(Paragraph("2. Cartographie du site", styles['H1']))

    carto_rows = [
        ("Accueil", "digit-formations.fr/", "Presentation, catalogue, temoignages, FAQ"),
        ("Catalogue", ".../nos-formations", "10 formations listees"),
        ("Formation SEO", ".../formation-seo", "Objectifs, 5 modules, 21h, 1600 EUR"),
        ("Formation LinkedIn", ".../formation-linkedin", "Objectifs, 5 modules, 1 jour, 690 EUR"),
        ("Formation ChatGPT", ".../formation-chatgpt", "Objectifs, 3 modules, 1 jour, 690 EUR"),
        ("Formation SEA", ".../formation-sea", "Objectifs, 6 modules, 21h, 2500 EUR"),
        ("Formation IA certif.", ".../formation-certifiante-...", "RS7344, 5 modules, 21h, 1500-1600 EUR"),
        ("Temoignages", ".../nos-temoignages", "Page dediee (JS non accessible)"),
        ("Blog", ".../nos-articles-de-blogs", "Articles digital/marketing"),
        ("Contact", ".../contact", "Tel, email"),
        ("Mentions legales", ".../mention-legales", "Existe - contenu JS non accessible"),
        ("CGV", ".../conditions-generales-de-vente", "Existe - contenu JS non accessible"),
        ("<b>Page Resultats</b>", "<b>NON TROUVEE</b>", "<b>Aucune page dediee</b>"),
        ("<b>Page Handicap</b>", "<b>NON TROUVEE</b>", "<b>Aucune mention</b>"),
        ("<b>Page Reclamation</b>", "<b>NON TROUVEE</b>", "<b>Aucun formulaire</b>"),
    ]
    story.append(make_table(
        ["Page", "URL", "Contenu identifie"],
        carto_rows,
        col_widths=[90, 155, 220]
    ))

    story.append(PageBreak())

    # === NON-CONFORMITES ===
    story.append(Paragraph("3. Non-conformites majeures", styles['H1']))

    # NC-1
    story.append(Paragraph("NC-1 : Informations obligatoires absentes des fiches formation", styles['NCTitle']))
    story.append(Paragraph("<b>Indicateur :</b> 1 - Information du public [Groupe A] | <b>Priorite :</b> HAUTE", styles['BodyText2']))
    story.append(Paragraph(
        "<b>Constat :</b> Sur les 4 fiches analysees (SEO, LinkedIn, ChatGPT, SEA), les elements suivants "
        "sont systematiquement absents :", styles['BodyText2']))
    story.append(Paragraph("<bullet>&bull;</bullet> <b>Prerequis</b> : aucune fiche ne mentionne de prerequis formels", styles['BulletCustom']))
    story.append(Paragraph("<bullet>&bull;</bullet> <b>Delais d'acces</b> : aucune indication de delai sur aucune fiche", styles['BulletCustom']))
    story.append(Paragraph("<bullet>&bull;</bullet> <b>Modalites d'evaluation</b> : aucune description de l'evaluation des acquis", styles['BulletCustom']))
    story.append(Paragraph("<bullet>&bull;</bullet> <b>Accessibilite handicap</b> : aucune mention", styles['BulletCustom']))
    story.append(Paragraph(
        "<b>Exigence :</b> L'article L.6353-1 et le referentiel Qualiopi imposent la diffusion publique de TOUS "
        "ces elements.", styles['BodyText2']))
    story.append(Paragraph(
        "<b>Recommandation :</b> Ajouter sur CHAQUE fiche un bloc structure : prerequis (meme si \"aucun\"), "
        "delais d'acces, modalites d'evaluation, accessibilite handicap avec contact du referent.", styles['BodyText2']))

    story.append(Spacer(1, 8))

    # NC-2
    story.append(Paragraph("NC-2 : Absence d'indicateurs de resultats publies", styles['NCTitle']))
    story.append(Paragraph("<b>Indicateur :</b> 2 - Indicateurs de resultats [Groupe A] | <b>Priorite :</b> HAUTE", styles['BodyText2']))
    story.append(Paragraph(
        "<b>Constat :</b> Aucune page \"Nos resultats\" identifiee. Seuls elements : \"500+ personnes formees\" "
        "(sans annee), \"5.0 sur 100% d'avis\" (sans methodologie). Manquent : taux de satisfaction par formation, "
        "taux de reussite, nombre de stagiaires par annee, taux d'abandon, date de mise a jour.", styles['BodyText2']))
    story.append(Paragraph(
        "<b>Recommandation :</b> Creer une page dediee \"Nos resultats\" avec indicateurs chiffres, dates et "
        "ventilation par formation.", styles['BodyText2']))

    story.append(Spacer(1, 8))

    # NC-3
    story.append(Paragraph("NC-3 : Absence totale de mention du handicap", styles['NCTitle']))
    story.append(Paragraph("<b>Indicateur :</b> 26 - Prise en compte du handicap [Groupe A] | <b>Priorite :</b> HAUTE", styles['BodyText2']))
    story.append(Paragraph(
        "<b>Constat :</b> Aucune trace sur l'ensemble du site : pas de referent handicap, pas de mention "
        "d'accessibilite, pas de partenaires (Agefiph, MDPH, Cap Emploi), pas d'adaptations possibles.", styles['BodyText2']))
    story.append(Paragraph(
        "<b>Recommandation :</b> (1) Nommer un referent handicap visible sur le site. (2) Section accessibilite "
        "sur chaque fiche. (3) Page dediee avec partenaires et adaptations. (4) Question handicap dans l'inscription.", styles['BodyText2']))

    story.append(Spacer(1, 8))

    # NC-4
    story.append(Paragraph("NC-4 : Information certifiante incomplete (formation IA RS7344)", styles['NCTitle']))
    story.append(Paragraph("<b>Indicateur :</b> 3 - Taux d'obtention certifications [Groupe B] | <b>Priorite :</b> HAUTE", styles['BodyText2']))
    story.append(Paragraph(
        "<b>Constat :</b> La formation IA mentionne la certification RS7344 et les competences visees, mais "
        "il manque : taux d'obtention, equivalences/passerelles, suites de parcours/debouches, blocs de competences "
        "validables independamment.", styles['BodyText2']))
    story.append(Paragraph(
        "<b>Recommandation :</b> Completer la fiche avec tous ces elements obligatoires pour les formations certifiantes.",
        styles['BodyText2']))

    story.append(PageBreak())

    # === OBSERVATIONS ===
    story.append(Paragraph("4. Observations et recommandations", styles['H1']))

    observations = [
        ("OBS-1", "Objectifs pedagogiques partiellement operationnels",
         "Indicateur 5 - Objectifs",
         "Les objectifs sont presents mais inegalement formules. Bien pour la formation IA certifiante "
         "(competences visees claires). A ameliorer pour SEO (objectifs vagues) et LinkedIn (promesse "
         "commerciale confondue avec objectif pedagogique : \"+700 prises de contact mensuelles\").",
         "Reformuler avec des verbes d'action evaluables. Separer objectifs pedagogiques et arguments commerciaux."),

        ("OBS-2", "Programmes incomplets / numerotation incoherente",
         "Indicateur 6 - Contenus et modalites",
         "Module 2 absent sur les fiches SEO et ChatGPT. Aucun sequencage horaire. Methodes pedagogiques "
         "identiques sur toutes les fiches sans adaptation.",
         "Corriger la numerotation. Ajouter un sequencage horaire. Decrire les methodes specifiques."),

        ("OBS-3", "Analyse des besoins mentionnee mais non formalisee",
         "Indicateur 4 - Analyse du besoin",
         "\"Appel de cadrage prealable\" mentionne sur chaque fiche. Etape 1 : \"faire le point sur vos besoins\". "
         "Mais aucun questionnaire visible, processus non decrit formellement.",
         "Rendre visible le processus (formulaire en ligne ou description de l'appel de cadrage)."),

        ("OBS-4", "Conditions de deroulement insuffisantes",
         "Indicateur 9 - Conditions de deroulement",
         "Deroule en 5 etapes et mention presentiel/distanciel, mais pas de convocation, reglement interieur, "
         "livret d'accueil, informations pratiques (horaires, materiel, lien de connexion).",
         "Ajouter section \"Comment se deroule une formation\" avec details pratiques."),

        ("OBS-5", "Formateurs sans qualification detaillee",
         "Indicateur 17 - Moyens humains et techniques",
         "5 formateurs presentes (prenom + specialite). \"170+ partenaires\" sans details. Pas de CV, "
         "certifications, diplomes. Pas de description moyens techniques.",
         "Enrichir les profils formateurs. Decrire la plateforme e-learning."),

        ("OBS-6", "Veille via blog mais non formalisee",
         "Indicateur 23 - Veille reglementaire",
         "Blog actif avec articles digital/marketing. Mais pas de veille formalisee sur la formation "
         "professionnelle (Qualiopi, RGPD, CPF). Pas de processus ni sources identifies.",
         "Formaliser la veille sur la reglementation de la formation professionnelle."),

        ("OBS-7", "Temoignages sans recueil formalise",
         "Indicateur 30 - Recueil des appreciations",
         "Nombreux temoignages (7+ sur l'accueil, 70+ avis Google, 5.0/5). Mais pas de questionnaire "
         "de satisfaction formalise, pas de recueil multi-parties prenantes, pas de synthese.",
         "Mettre en place questionnaire a chaud et a froid. Publier les syntheses."),
    ]

    for obs_id, title, indicateur, constat, reco in observations:
        story.append(Paragraph(f"{obs_id} : {title}", styles['OBSTitle']))
        story.append(Paragraph(f"<b>{indicateur}</b>", styles['BodyText2']))
        story.append(Paragraph(f"<b>Constat :</b> {constat}", styles['BodyText2']))
        story.append(Paragraph(f"<b>Recommandation :</b> {reco}", styles['BodyText2']))
        story.append(Spacer(1, 6))

    story.append(PageBreak())

    # === POINTS FORTS ===
    story.append(Paragraph("5. Points forts", styles['H1']))

    points_forts = [
        "Catalogue clair et diversifie : 10 formations couvrant un large spectre du digital",
        "Processus commercial structure : deroule en 5 etapes (cadrage, choix, financement, formation, suivi)",
        "Formateurs identifies et specialises : chaque formation a un formateur expert nomme",
        "Suivi post-formation : mention systematique d'un suivi individuel",
        "Couverture geographique : 40+ villes en France et DOM-TOM",
        "Temoignages abondants et detailles : avis precis nommant les formateurs",
        "Formation certifiante structuree : fiche IA (RS7344) avec competences visees par module",
        "Accompagnement au financement : FAQ detaillee CPF, OPCO et France Travail",
        "Personnalisation affirmee : appel de cadrage et petits groupes",
    ]
    for pf in points_forts:
        story.append(Paragraph(f"<bullet>&bull;</bullet> {pf}", styles['PointFort']))

    story.append(hr())

    # === DETAIL PAR INDICATEUR ===
    story.append(Paragraph("6. Detail par indicateur", styles['H1']))

    # Indicateur 1
    story.append(Paragraph("Indicateur 1 - Information du public [Groupe A]", styles['H2']))
    story.append(Paragraph("Verdict : NON-CONFORME", styles['VerdictNC']))
    story.append(Paragraph("<b>Pages verifiees :</b> Accueil, Catalogue, Formation SEO, LinkedIn, ChatGPT, SEA, IA certifiante", styles['SmallGray']))
    story.append(Spacer(1, 4))
    story.append(make_checklist_table([
        ("OK", "Site web accessible au public", "Site fonctionnel, navigation claire"),
        ("NC", "Prerequis mentionnes", "Absents de TOUTES les fiches consultees"),
        ("OK", "Objectifs mentionnes", "Presents sur toutes les fiches"),
        ("OK", "Duree mentionnee", "Presente (21h ou 1 journee)"),
        ("OBS", "Modalites d'acces", "\"Presentiel ou distanciel\" mais pas les modalites d'inscription"),
        ("NC", "Delais d'acces", "Absents de TOUTES les fiches"),
        ("OK", "Tarifs", "690 EUR, 1500-1600 EUR, 2500 EUR selon formation"),
        ("OK", "Contacts", "Tel et email visibles"),
        ("OK", "Methodes pedagogiques", "Decrites sur chaque fiche"),
        ("NC", "Modalites d'evaluation", "Absentes de TOUTES les fiches"),
        ("NC", "Accessibilite handicap", "Aucune mention"),
        ("OBS", "Coherence des informations", "Numerotation modules incoherente (SEO, ChatGPT)"),
        ("OBS", "Mise a jour", "Pas de date visible sur les fiches"),
    ]))

    story.append(Spacer(1, 10))

    # Indicateur 2
    story.append(Paragraph("Indicateur 2 - Indicateurs de resultats [Groupe A]", styles['H2']))
    story.append(Paragraph("Verdict : NON-CONFORME", styles['VerdictNC']))
    story.append(make_checklist_table([
        ("NC", "Publication des indicateurs", "Aucune page dediee"),
        ("NC", "Taux de satisfaction par formation", "Seul \"5.0 sur 100% d'avis\" global"),
        ("NC", "Taux de reussite", "Non publie"),
        ("OBS", "Nombre de stagiaires", "\"500+\" sans detail annuel"),
        ("NC", "Taux d'abandon", "Non publie"),
        ("NC", "Date de mise a jour", "Aucune date visible"),
    ]))

    story.append(Spacer(1, 10))

    # Indicateur 3
    story.append(Paragraph("Indicateur 3 - Taux d'obtention certifications [Groupe B - certifiant]", styles['H2']))
    story.append(Paragraph("Verdict : NON-CONFORME", styles['VerdictNC']))
    story.append(make_checklist_table([
        ("NC", "Taux d'obtention publie", "Non publie"),
        ("OBS", "Info blocs de competences", "Competences visees par module mais pas de validation par blocs"),
        ("NC", "Equivalences et passerelles", "Non mentionnees"),
        ("NC", "Suites de parcours / debouches", "Non mentionnes"),
    ]))

    story.append(Spacer(1, 10))

    # Indicateur 9
    story.append(Paragraph("Indicateur 9 - Conditions de deroulement [Groupe A]", styles['H2']))
    story.append(Paragraph("Verdict : OBSERVATION", styles['VerdictObs']))
    story.append(make_checklist_table([
        ("OBS", "Communication conditions avant debut", "Deroule en 5 etapes mais pas les conditions pratiques"),
        ("NC", "Convocation / livret d'accueil", "Non mentionne"),
        ("NC", "Reglement interieur", "Non mentionne sur le site"),
        ("OBS", "Informations pratiques", "Presentiel/distanciel mais pas horaires, materiel, lien connexion"),
    ]))

    story.append(Spacer(1, 10))

    # Indicateur 26
    story.append(Paragraph("Indicateur 26 - Prise en compte du handicap [Groupe A]", styles['H2']))
    story.append(Paragraph("Verdict : NON-CONFORME", styles['VerdictNC']))
    story.append(make_checklist_table([
        ("NC", "Referent handicap nomme", "Non identifie sur le site"),
        ("NC", "Connaissance acteurs handicap", "Aucun partenaire (Agefiph, MDPH, Cap Emploi)"),
        ("NC", "Adaptations documentees", "Aucune information"),
        ("NC", "Communication accessibilite", "Aucune mention"),
        ("NC", "Capacite d'adaptation", "Non demontree"),
    ]))

    story.append(PageBreak())

    # Indicateurs Groupe B restants (resume)
    story.append(Paragraph("Indicateurs Groupe B - Resume", styles['H2']))

    gb_rows = [
        ("4 - Analyse du besoin", "OBS.", "Appel de cadrage mentionne mais processus non formalise"),
        ("5 - Objectifs", "OBS.", "Presents mais inegalement formules (vagues pour SEO/LinkedIn)"),
        ("6 - Contenus/modalites", "OBS.", "Modules structures mais numerotation incoherente, pas de sequencage horaire"),
        ("7 - Exigences certif.", "OBS.", "Competences visees mais pas de tableau correspondance, evaluation non decrite"),
        ("17 - Moyens humains/tech.", "OBS.", "Formateurs identifies mais sans CV detaille, plateforme non decrite"),
        ("23 - Veille reglementaire", "OBS.", "Blog actif mais pas de veille formalisee sur la formation pro"),
        ("30 - Appreciations", "OBS.", "Temoignages abondants mais questionnaire non formalise"),
    ]
    story.append(make_table(
        ["Indicateur", "Verdict", "Resume du constat"],
        gb_rows,
        col_widths=[110, 45, 310]
    ))

    story.append(hr())

    # === GROUPE C ===
    story.append(Paragraph("7. Indicateurs a verifier en audit documentaire (Groupe C)", styles['H1']))

    gc_rows = [
        ("8 - Positionnement entree", "Questionnaire de positionnement, grille prerequis, exemples d'adaptation"),
        ("10 - Adaptation prestation", "CR formation, suivi progression e-learning, traces accompagnement"),
        ("11 - Atteinte objectifs", "QCM evaluation finale, resultats archives, attestations de formation"),
        ("12 - Engagement/ruptures", "Emargement/logs connexion, procedure relance, exemples de relances"),
        ("16 - Epreuves certif. (IA)", "Convention certificateur, procedure inscription, suivi resultats"),
        ("18 - Coordination", "Processus coordination (5 formateurs + 170 partenaires), CR reunions"),
        ("19 - Ressources pedagogiques", "Supports formation, acces post-formation, mise a jour supports"),
        ("21 - Competences intervenants", "CV formateurs + externes, attestations, processus selection"),
        ("22 - Dev. competences", "Plan formation interne, attestations, participation evenements"),
        ("24 - Veille metiers", "Veille sectorielle digital, abonnements, mise a jour formations"),
        ("25 - Veille innovations", "Veille pedagogique, innovations integrees, tests outils"),
        ("27 - Sous-traitance", "Contrats 170+ partenaires, criteres selection, CV, evaluations, charte qualite"),
        ("31 - Reclamations", "Procedure reclamations, registre, formulaire, exemples traites"),
        ("32 - Amelioration continue", "Plan actions, CR revues qualite, ameliorations concretes, bilans"),
    ]
    story.append(make_table(
        ["Indicateur", "Preuves a preparer"],
        gc_rows,
        col_widths=[120, 345]
    ))

    story.append(Spacer(1, 8))
    story.append(Paragraph(
        "<b>Attention indicateur 27 :</b> Le site mentionne \"170+ formateurs partenaires\", ce qui suggere "
        "un recours significatif a la sous-traitance. L'auditeur y portera une attention particuliere.",
        styles['BodyText2']))

    story.append(PageBreak())

    # === PLAN D'ACTION ===
    story.append(Paragraph("8. Plan d'action prioritaire", styles['H1']))

    plan_rows = [
        ("1", "Ajouter prerequis, delais d'acces, modalites d'evaluation et accessibilite handicap sur CHAQUE fiche", "1", "Moyen"),
        ("2", "Creer page \"Nos resultats\" avec indicateurs chiffres et dates", "2", "Moyen"),
        ("3", "Nommer referent handicap, creer page accessibilite, partenaires", "26", "Moyen"),
        ("4", "Completer fiche IA certifiante (taux, equivalences, debouches)", "3", "Faible"),
        ("5", "Corriger numerotation modules (SEO, ChatGPT)", "6", "Faible"),
        ("6", "Reformuler objectifs en verbes d'action evaluables", "5", "Faible"),
        ("7", "Mentionner reglement interieur et livret d'accueil", "9", "Faible"),
        ("8", "Enrichir profils formateurs (qualifications)", "17", "Faible"),
        ("9", "Decrire processus de reclamation (formulaire/email)", "31", "Faible"),
        ("10", "Questionnaire satisfaction formalise + syntheses", "30", "Moyen"),
        ("11", "Formaliser veille reglementaire formation pro", "23", "Moyen"),
        ("12", "Dossier sous-traitance (contrats, criteres, evaluations)", "27", "Eleve"),
    ]
    story.append(make_table(
        ["Priorite", "Action", "Indic.", "Effort"],
        plan_rows,
        col_widths=[45, 290, 40, 50]
    ))

    story.append(hr())

    # === CONCLUSION ===
    story.append(Paragraph("9. Conclusion", styles['H1']))
    story.append(Paragraph(
        "Ce pre-audit web revele <b>4 non-conformites majeures</b> et <b>7 observations</b> sur les "
        "12 indicateurs verifiables par navigation web.", styles['BodyText2']))
    story.append(Spacer(1, 6))
    story.append(Paragraph("Les non-conformites les plus critiques :", styles['BodyText2']))
    story.append(Paragraph("<bullet>1.</bullet> Absence d'informations obligatoires sur les fiches (prerequis, delais, evaluation, handicap)", styles['BulletCustom']))
    story.append(Paragraph("<bullet>2.</bullet> Absence d'indicateurs de resultats publies", styles['BulletCustom']))
    story.append(Paragraph("<bullet>3.</bullet> Absence totale de prise en compte du handicap visible", styles['BulletCustom']))
    story.append(Paragraph("<bullet>4.</bullet> Information certifiante incomplete pour la formation IA RS7344", styles['BulletCustom']))

    story.append(Spacer(1, 8))
    story.append(Paragraph(
        "Les points positifs sont reels : catalogue structure, formateurs identifies, temoignages abondants, "
        "processus commercial reflechi, couverture geographique etendue.", styles['BodyText2']))

    story.append(Spacer(1, 8))
    story.append(Paragraph(
        "Les actions correctives prioritaires (1-4) sont realisables avec un effort modere et auraient un "
        "impact immediat sur la conformite.", styles['BodyText2']))

    story.append(Spacer(1, 8))
    story.append(Paragraph(
        "<b>Rappel :</b> Ce pre-audit ne couvre qu'environ 40% des indicateurs Qualiopi. Un audit documentaire "
        "complet est necessaire pour les indicateurs Groupe C (processus internes, tracabilite, amelioration "
        "continue). L'indicateur 27 (sous-traitance) merite une attention particuliere compte tenu du modele "
        "avec 170+ formateurs partenaires.", styles['BodyText2']))

    # Build PDF
    doc = SimpleDocTemplate(
        OUTPUT_PATH,
        pagesize=A4,
        topMargin=2*cm,
        bottomMargin=2*cm,
        leftMargin=2*cm,
        rightMargin=2*cm,
        title="Rapport de pre-audit Qualiopi - Digit Formations",
        author="Agent IA Qualiopi"
    )
    doc.build(story)
    print(f"PDF genere : {OUTPUT_PATH}")

if __name__ == "__main__":
    build_pdf()
