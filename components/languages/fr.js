﻿// fr.js version 2018.3.15
// This file is part of OpenAero.

//  OpenAero was originally designed by Ringo Massa and built upon ideas
//  of Jose Luis Aresti, Michael Golan, Alan Cassidy and many others.

//  OpenAero is free software: you can redistribute it and/or modify
//  it under the terms of the GNU General Public License as published by
//  the Free Software Foundation, either version 3 of the License, or
//  (at your option) any later version.

//  OpenAero is distributed in the hope that it will be useful,
//  but WITHOUT ANY WARRANTY, without even the implied warranty of
//  MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
//  GNU General Public License for more details.

//  You should have received a copy of the GNU General Public License
//  along with OpenAero.  If not, see <http://www.gnu.org/licenses/>.

// ***********************************************************************
// * Language files define texts for user interaction in various languages
// * This file is for French. For other languages, use the same format.
// ***********************************************************************/

// lang.xx , where xx is language code
lang.fr = {
// Edit keys and values here. Keys are the same for every language.
// A value can also be an array, such as 'rollPos', or even a sub-array
// with keys such as 'tooltip'. This must be the same in other languages.

// The first key should be the human-readable form of the language code.
// Subsequent keys are alphabetical.
'fr' : 'Français',
'about' : 'A propos',
'aboutNewer' : 'Vous travaillez avec une version plus récente que la version courante. ' +
  'Vous disposez des dernières améliorations, mais vous pouvez rencontrer des bugs. ' +
  'Si c\'est le cas, vous aiderez à l\'amélioration d\' OpenAero en les ajoutant à ' +
  '<a href="https://github.com/OpenAero/main/issues" target="_blank">la ' +
  'liste des améliorations</a>.',
'aboutOlder' : '<font color="red">Vous travaillez avec une ancienne version. ' +
  '</font>><br />',
'aboutOlderAndroid' : '<a href="https://play.google.com' +
  '/store/apps/details?id=net.openaero" target="_blank">' +
  '<img src="img/google-play-badge.png" width="200"></a>',
'aboutOlderCache' : 'Si vous utilisez openaero.net avec Google Chrome ' +
  '(mais pas en tant qu\'appli), il peut être nécessaire d\'effacer le Cache d\'application. Entrez ' +
  '<strong>chrome://appcache-internals</strong> dans la barre d\'adresse ' +
  'et <strong>Supprimer</strong> toutes les entrées contenant OpenAero.',
'aboutOlderChrome' : 'Vous utilisez probablement une application Chrome, ouvrez Chrome et entrez ' +
  '<strong>chrome://extensions</strong> dans la barre d\'adresse. Puis, ' +
  'cochez "Mode dévelopeur" et cliquez "Mettre à jour les extensions maintenant".',
'aboutOlderCopy' : 'Vous travaillez avec une ancienne version d\'OpenAero, vérifiez les instructions sur ' +
  '<a href="https://github.com/OpenAero/main/wiki/Installation" target="_blank">' +
  'le site d\'installation Wiki</a>.',
'aboutOlderIos' : '<a href="https://itunes.apple.com' +
	'/us/app/openaero/id1343773321" target="_blank">' +
	'<img src="img/ios-appstore-badge.svg" width="200"></a>',
'aboutUnknown' : 'Impossible de déterminer la derniere version. ' +
  'Vous travaillez probablement hors connexion.',
// changed 2020.1.1
'aboutText' : '<div class="divider">' +
  '<p>Cette&nbsp;version:<strong>%s</strong> &nbsp; ' +
  'Version&nbsp;courante:<strong>%s</strong></p><p>%s</p>' +
  '<a id="viewChangelog">Lisez changelog.txt</a> (en Anglais)</div>' +
  '<div class="divider">' +
  '<p>OpenAero est un logiciel de conception de programmes de voltige ' +
  'qui s\'exécute dans votre navigateur web ou comme une application.</p>' +
  '<p>OpenAero est un logiciel gratuit: vous ' +
  'pouvez le redistribuer et/ou le modifier selon les termes de la ' +
  '<a href="doc/gpl.htm">GNU General Public License</a> comme publiée par ' +
  'la \'Free Software Foundation\', soit dans la version 3 de la Licence, soit ' +
  '(à votre choix) dans une version ultérieure.</p><p>OpenAero est distribué ' +
  ' avec l\'espoir de vous être utile, mais SANS AUCUNE GARANTIE; ' +
  'sans même une garantie implicite de COMMERCIALISATION ou D\'APTITUDE ' +
  'A UNE TACHE PARTICULIERE. Voir la \'GNU General Public License\' pour ' +
  'plus de détails.</p></div><div>' +
  '<a id="privacyPolicy">Consultez notre politique de confidentialité</a>'+
  ' (en Anglais)</div><div>' +  
  '<p>OpenAero est conçu, écrit et maintenu par ' +
  '<strong>Ringo Massa</strong>, sur la base du code des programmes ' +
  'OLAN de <strong>Michael Golan</strong>.<br>Plusieurs personnes ont participée, comme:' +
  '<table>' +
  '<tr><td><strong>Wouter Liefting</strong></td>' +
  '<td>Codage des figures et des règles</td></tr>' +
  '<tr><td><strong>Gilles Guillemard</strong></td>' +
  '<td>Codage des figures, des règles et de parties du logiciel</td></tr>' +
  '</table></p></div>',
'ac' : 'Avion',
'addAllToQueue' : 'Ajouter tout à la file',
'addAllToQueueNoFigures' : 'Il n\'y a pas de figure dans ce programme, donc ' +
  'aucune figure à ajouter à la file',
'addAllToQueueWait' : 'Ajout de toutes les figures à la file. Ceci ' +
  'peut prendre du temps. Patentiez, svp…',
'addFigureText' : 'Ajouter figure',
'addingFigure' : 'Ajouter une nouvelle figure',
    'additional': 'Liaison(s)',
    'additionalFigureRequired': 'Au moins 1 figure liaison requis',
'addSequenceLink' : 'Ajouter un lien de programme',
    'addToQueue': 'Ajouter à la file',
    'addWindAfterPilotCardCharacter': 'Ajoutez l\'un des <strong>><=</strong> après le ' +
        'caractère de la carte pilote pour choisir la direction du vent.',
'acreg': 'Immat d\'Avion',
'actype': 'Avion',
'aircraft' : 'Avion et Immat',
// alert forms a sub-array
'alert': {
  'family111RollMissing' : 'Famille 1.1.1 sans rotation interdite',
  'maxTwoRotationElements' : 'Combinaison d\'un maximum de deux types ' +
    'de rotation autorisée',
  'noCrossoverSpin' : 'Vrilles croisées (dos départ ventre ou ventre départ dos) interdites',
  'spinFirst' : 'Rotation interdite avant une vrille (sur la même ligne)',
  'unlinkedSameNotAllowed' : 'Combinaison de rotations de même type ' +
    'et dans le même sens interdite'
}, // end alert array
'alertBoxClose' : 'Fermer',
'alerts' : 'Alertes',
'anonymousSequences' : 'Rend anonyme les programmes en supprimant le nom du pilote, ' +
  'l\'équipe et l\'avion',
'arestiSystem' : 'Système Aresti',
'autocorrectRoll' : 'Tonneau d\'autocorrection',
'blackWhite' : 'Noir et Blanc',
'boxOuts' : 'Sorties de Box',
'browserDetect' : 'Votre navigateur est identifié en tant que: %s.<br>',
'cancel' : 'Annuler',
    'cancelPrint': 'Annuler',
'cancelSave' : 'Annuler',
'category' : 'Catégorie',
'changedFigureK' : 'Le K Aresti normal de la figure %s a été changé ' +
  'selon le réglement %s',
'changedFigureKMulti' : 'Les K Aresti normaux des figures %s ont été ' +
  'changés selon le réglement %s',
// checkAlert forms a sub-array
'checkAlert' : {
  'exactlyperfig' : 'Exactement %s %s par figure',
  'maxperfig' : 'Pas plus de %s %s par figure',
  'minperfig' : 'Au moins %s %s par figure',
  'exactly'   : 'Exactement %s %s obligatoire(s)',
  'max'       : 'Pas plus de %s %s autorisé(es)',
  'min'       : 'Au moins %s %s obligatoire(s)',
  'repeat'    : 'Pas plus de %s répétition(s) de %s autorisée(s)',
  'totrepeat' : 'Pas plus de %s répétition(s) de répétitions de ' +
    '%s autorisée(s)',
  'figexactly': 'Exactement %s %s obligatoire(s)',
  'figmax'    : 'Pas plus de %s %s autorisé(es)',
  'figmin'    : 'Au moins %s %s obligatoire(s)',
  'figrepeat' : 'Pas plus de %s répétition(s) de %s autorisée(s)',
  'notAllowed': '%s n\'est pas autorisé pour ce programme'
}, // end checkAlert
'checkingRules' : 'Règles de vérification',
'checkMulti' : 'Vérification de plusieurs programmes',
'checkMultiClose' : 'Fermer',
// changed 2019.2
'checkMultiCounter' : 'Vérification du programme %s<br><br><strong> ' +
	'%s restants</strong>',
'checkMultipleSeq' : 'Vérification d\'un groupe de programmes',
'checkMultiUseReference' : 'Utilisez le programme de référence pour ' +
  '(In)Connu-Libre',
'checkSequence' : 'Vérifier le programme',
'checkSequenceLog' : 'Voir le détail',
'checkSequenceOK' : 'OK',
'checkSequenceResult' : 'Résultat de vérification',
'checkSequences' : 'Vérification des programmes',
'chooseFiles' : '<strong>Choisir</strong> vos fichiers ici',
'chooseFilesOrDrop' : 'Choisir ou glisser/déplacer vos fichiers ici',
'chooseFilesPrint' : '<strong>Choisir<strong> vos fichiers ici',
'chooseFilesOrDropPrint' : 'Choisir ou glisser/déplacer vos fichiers ici',
'chooseLogo' : 'Choisir un logo',
'class' : 'Type',
'clearPositioning' : 'Effacer le positionnement',
'clearPositioningConfirm' : 'Ceci supprimera le positionnement des figures.' +
  'Voulez-vous continuer ?',
'clearQueue' : 'Effacer la file',
'clearQueueConfirm' : 'Etes-vous sur de vouloir effacer toutes les figures de la file ?',
'clearSequence' : 'Effacer le programme',
'clickAddFigure' : 'Ajouter figure',
'clickChangeFigure' : 'Changer ou ajouter une figure',
'closeAlert' : 'Fermer',
'closeIt' : 'Fermer',
'columns' : 'Colonnes',
'comments' : 'Commentaires',
'confirmBoxYes' : 'Oui',
'confirmBoxNo' : 'Non',
'confirmLeave' : 'Vous quittez OpenAero. Les programmes non sauvegardés seront perdus.',
'contest' : 'Compétition',
'convertingFailed' : 'La conversion en image PNG a échoué.<br>Si vous souhaitez' +
  'que cette erreur soit transmise aux développeurs d\'OpenAero, cliquez sur le ' +
  'lien ci-dessous :<br><a href="mailto:openaero.devel@gmail.com?subject=' +
  'BUG:SVG_to_PNG_conversion&body=%s" target="_blank">Email bug report</a>',
'convertingToPng' : 'Conversion en image PNG.<br>Ceci peut prendre' +
  'du temps. Patientez, svp...',
'convertingTitle' : 'Conversion en cours...',
'copyClipboard' : 'Copier',
'date' : 'Date',
'demo' : 'Exemples',
'disqualified' : 'Disqualifié',
'download' : 'Télécharger',
'downloadHTML5' : 'Vous pouvez enregistrer en choisissant un nom ' +
  'et en cliquant <i>Enregistrer fichier</i> ci-dessous.' +
  'En fonction de votre navigateur: '+
  '<ul><li>' +
  'Le fichier sera enregistré dans votre répertoire Téléchargement, ou' +
  '</li><li>' +
  'Une fenêtre où vous pourrez choisir le répertoire apparaîtra' +
  '</li></ul>' +
  '<p class="chromeHint">Chrome hint: Par défaut, le navigateur Chrome sauvegardera ' +
  'le fichier dans votre répertoire Téléchargement. Pour changer ceci, allez ' +
  'dans paramétrage <b>avancé</b>  (accessible via le bouton Chrome ' +
  '<i class="material-icons md-18 inText">more_vert</i>) ' +
  'et cochez la case "Demander où sauvegarder ..."</p>',
'downwind' : 'vent arrière',
'downwindEntry' : 'Débuter vent arrière',
'drawingStyles' : 'Paramètres de dessin',
'drawingStylesChanged' : 'Certains styles de dessin de séquence ont été modifiés dans Outils > Paramètres > Expert.<br>' +
  'Lors de l\'enregistrement, la séquence peut apparaître différemment sur cet OpenAero que sur d\'autres ! ' +
  'Les styles peuvent être réinitialisés à l\'aide de "Valeur par défaut (tous les paramètres)".',
'drawingStylesExplain' : '<p>Tous les paramètres du dessin peuvent être changés ici. ' +
  'Exemples : <strong>pos</strong>=ligne positive, ' +
  '<strong>neg</strong>=ligne negative, <strong>rollText</strong>=texte' +
  ' de la rotation (e.g. 2x8).</p>',
'dropFigureHere' : 'Placez une figure ici',
'editingFigure' : 'Edition figure %s',
'emailHeader' : 'Cliquez sur le lien ci-dessous pour ouvrir le programme avec OpenAero. ' +
  'ou copiez le lien et utilisez "Fichier -> Ouvrir le lien vers un programme" ' +
  'du menu d\'OpenAero.',
'emailSequence' : 'Envoyer par email le programme',
'END' : 'FIN',
// 'enableCaller' : 'Inclure le texte du caller dans la sortie du fichier .seq',
'entryExitAttExt' : 'Attitude de début/fin et longueur',
    'exitDesigner': 'Quitter l\'assembleur',
    'exitFlyingMode': 'Quitter',
'expert' : 'Expert',
'feedback' : 'Retour',
'figSelectorAddAfter' : 'Ajout de figure après',
'figSelectorAddBefore' : 'Ajout de figure avant',
'figSelectorAddEnd' : 'Ajout de figure à la fin',
'figSelectorAddStart' : 'Ajout de figure au début',
'figSelectorReplace' : 'Remplace la figure sélectionnée ',
'figsInGrid' : 'Tableau des figures',
'figureAlreadyInQueue' : 'Cette figure est déjà dans la file',
'figureEditor' : 'Editeur de figure',
'figureK' : 'Figure K',
// new 2016.1.3
'figureLetterNotAllowed' : '(%s) La lettre d\'identification %s n\'est pas autorisée',
'figurePositioning' : 'Positionnement de figure',
'figureQueue' : 'File / Tampon',
'figureString' : 'Texte de la figure',
'file' : 'Fichier',
'fileName' : 'Nom du fichier',
'finalizeSequence' : 'Finaliser le programme et quitter l\'assembleur',
'FKstartOnLoad' : 'Le programme est identifié comme une liste de figures de Connu-Libre. ' +
  'Voulez-vous lancer l\'assembleur de Connu-Libre?',
'flightNr' : 'Vol N°',
    'flipYAxis': 'Changer d\'axe Y',
    'flyingMode': 'Mode vol',
'forElement' : ' pour élément ',
'formA' : 'Forme A',
'formB' : 'Forme B',
'formC' : 'Forme C',
'formGridSequenceInfo' : 'avec informations du programme',
'formL' : 'Forme L',
'formR' : 'Forme R',
'formStyle' : 'Style des formes',
'free' : 'Libres',
'freeKnownGuidance' : 'Guide du Connu-Libre',
'freeKnownGuidancePower' : 'Guide du Connu-Libre Avion',
'freeKnownGuidanceGlider' : 'Guide du Connu-Libre Planeur',
'freeUnknownFig' : 'Lettre ',
'freeUnknownAdditional' : 'Liaison Inconnu-Libre',
'FUconfirmExit' : 'L\'assembleur d\'(In)Connu-Libre peut ne pas redémarrer ' +
  'correctement dans cette situation sans avoir à ré-ouvrir le programme. ' +
  'Confirmer que vous souhaitez quitter l\'assembleur d\'(In)Connu-libre.',
'fuDesigner' : 'Assembleur d\'(In)Connu-Libre',
'fuFiguresTab' : 'Figures',
'FUfigOptionsDisabled' : 'Certaines options sont invalidées pour l\'Inconnu-Libre (figures avec lettres)',
'FUDesignletterMulti' : 'Lettre d\'Inconnu-Libre %s utilisée plusieurs fois. ' +
  'Impossible de lancer l\'assembleur d\'Inconnu-Libre.',
'FUDesignMissingLetters' : 'Lettre(s) d\'Inconnu-Libre <strong>%s</strong> ' +
  'absente(s). Impossible de lancer l\'assembleur d\'Inconnu-Libre',
'FUDesignNotFreeUnknown' : 'Les règles du programme ne correspondent pas à un ' +
  'Inconnu-Libre. Impossible de lancer l\'assembleur d\'Inconnu-Libre.',
'FUerrorsDetected' : 'Erreur(s) détectée(s) dans le programme, voir ci-dessous :',
'FUfinalizing' : 'Assemblage du programme. Ceci peut prendre du temps. ' +
  'Patientez, svp...',
'FUletterMulti' : '(%s) lettre(s) de la figure %s utilisée(s) plusieurs fois',
'FUmultipleSubsequences' : 'Le programme a %s sous-parties. ' +
  'Il ne devrait y en avoir qu\'un.',
'fuSelectFigureFirst' : 'Cliquer sur une figure d\'une sous-partie ' +
  'pour l\'éditer. Vous pouvez glisser/déplacer les figures ou les figures ' +
  'de liaison depuis l\'onglet <i>Figures</i> vers la(es) sous-partie(s).',
'FUstarting' : 'lancement de l\'assembleur d\'(In)Connu-Libre. Ceci peut prendre du temps. ' +
  'Patientez, svp...',
'FUstartOnLoad' : 'Le programme est identifié comme une liste de figures d\'Inconnu-Libre. ' +
  'Voulez-vous lancer l\'assembleur d\'Inconnu-Libre?',
'FUexitEntryMatch' : 'Certaines attitudes d\'entrée / sortie de figures sont incompatibles',
    'gaps': 'Espaces',
    'generatingQRCode': 'Génération du code QR...',
'general' : 'Général',
'getChrome' : 'Pour une utilisation optimale d\OpenAero, téléchargez la ' +
  'dernière version du navigateur <a href="https://www.google.com/intl/en/chrome/browser/">' +
  'Google Chrome</a>.',
'getTheApp' : 'OpenAero est disponible en tant qu\'application',
'glider' : 'Planeur',
'gridAdditionals' : 'Informations requises',
'gridInfo' : 'Infos de la vue en tableau',
'gridNegEntry' : 'Entrée dos',
'gridNegExit' : 'Sortie dos',
'gridOrderBy' : 'Trié par',
'gridPosEntry' : 'Entrée ventre',
'gridPosExit' : 'Sortie ventre',
'gridSpeed' : 'Vitesse',
'gridView' : 'Le choix du nombre de colonnes de la vue "Tableau des figures" est accessible par ' +
  'le menu Affichage/Tableau des figures puis "infos de la vue en tableau"',
'harmony' : 'Harmonie',
'help' : 'Aide',
'hideIllegalFigures' : 'Masquer les figures non autorisées',
'hideRarelyUsedFigures' : 'Masquer les figures rarement utilisés',
'iacForms' : 'Formes au style IAC',
'illegalAtEnd' : 'Figure illégale à la fin',
'illegalBefore' : 'Figure illégale avant la figure',
'illegalFig' : ' est interdit, essayez ',
'imageFormat' : 'Format d\'image',
'imageHeight' : 'Hauteur',
'imageSize' : 'Taille d\'image',
'imageWidth' : 'Largeur',
'importRulesFile' : 'Importer un fichier de règles',
'insertions' : 'Insertions',
'installApp' : 'Installer l\'application',
'installation' : 'Installation',
'installed' : '<p>OpenAero est maintenant installé avec ce ' +
  'navigateur et les mises à jour seront automatiques. Il est disponible ' +
  'en ligne,mais aussi hors connexion à <a href="http://%1\$s" target="_blank">' +
  '%1\$s</a>. Vous pouvez ajouter un raccourci vers cette adresse sur votre ' +
  'bureau pour un accès direct.</p>' +
  '<p>Un Mode d\'emploi complet est disponible a <i>Aide -> Manuel ' +
  'OpenAero</i>. S\'il vous plait, prenez le temps de le lire !</p>',
'installedApp' : '<p>Bienvenue dans votre application openaero.</p>' +
  '<p>Un Mode d\'emploi complet est disponible a <i>Aide -> Manuel ' +
  'OpenAero</i>. S\'il vous plait, prenez le temps de le lire !</p>',
'installedWindows10' : '<p>OpenAero est maintenant installé avec ce ' +
  'navigateur et les mises à jour seront automatiques. Il est disponible ' +
  'en ligne,mais aussi hors connexion à <a href="http://%1\$s" target="_blank">' +
  '%1\$s</a>.</p>' +
  '<p>Un Mode d\'emploi complet est disponible a <i>Aide -> Manuel ' +
  'OpenAero</i>. S\'il vous plait, prenez le temps de le lire !</p>' +
  '<p>Vous pouvez installer OpenAero en tant qu\'Application Windows. Ceci ' +
  'vous procure<ul><li>Un enregistrement des fichiers amélioré</li><li>Le lancement ' +
  'd\'OpenAero à partir du bureau sans ouvrir votre navigateur</li></ul>' +
  'Vous pourrez l\'installer par le menu <i>Outils</i>.</p>',
'interruptions' : 'Interruptions',
'inverseForms' : 'Inverse vidéo (blanc sur noir)',
'iOScancelSave' : 'Annuler',
'iOSprintExplain' : 'Selectionnez ce que vous voulez imprimer ou sauvegarder ' +
  'puis cliquez <strong>Enregistrer une image PNG</strong>',
'iOSsaveFile' : 'Voir l\'image du programme',
'iOSsaveFileMessage' : '<p>En cliquant sur le bouton <i>Enregistrer</i> ' +
  'une nouvelle fenêtre ou un onglet s\'ouvrira. Vous ' +
  'pouvez alors cliquer sur le bouton <span class="iOSsaveIcon"></span> pour ' +
  'imprimer ou appuyez et maintenez a l\'image pour enregistrer l\'image.</p>' +
  '<p>Astuce : Si la qualité de l\'image est insuffisante, vous pouvez augmenter ' +
  'la résolution dans la boite de dialogue Imprimer de "Enregistrement d\'une image en PNG ou SVG". ' +
  'Si vous obtenez une page blanche, essayer de sauvegarder chaque programme ' +
  'individuellement.',
'iOSsaveFileTitle' : 'Enregistrer le fichier',
'judgesName' : 'Nom des Juges',
'language' : 'Langue',
'library' : 'Bibliothèque',
'loadNewVersion' : 'Une nouvelle version d\'OpenAero est disponible. La charger ?',
'loadNewVersionNoCookies' : 'Une nouvelle version d\'OpenAero est disponible. La charger ?' +
  'Si un programme est ouvert, il sera effacé.',
'loadNewVersionTitle' : 'Nouvelle version',
'location' : 'Compétition / lieu',
'locked' : 'Ce programme est verrouillé. Pour le déverrouiller, cliquez sur <i>Déverrouiller</i> ' +
  'dans le menu Programme',
'lockSequence' : 'Verrouiller',
'logo' : 'Logo',
'logoChooserCancel' : 'Annuler',
'logoChooserTitle' : 'Choisir un logo',
// new 2020.1 by Massa
'logoFileTooLarge' : 'Le fichier de logo est trop volumineux. Veuillez ' +
	'limiter la taille du fichier à 1 MB',
// removed 2019.2.4
//'logoExplain' : 'Chargez votre logo en cliquant sur parcourir..., ' +
//  'ou sélectionnez un des logos déjà affiches.',
'manual' : 'Manuel OpenAero',
'maxAdditionals' : 'Maximum de figures supplémentaires permis : %s',
'maxScaling' : 'Agrandissement Max des petits programmes',
'missedSlot' : 'Hors créneau',
'missingInfo' : 'Des informations essentielles du programme manquent.</br>' +
  'Etes-vous sur de vouloir enregistrer ou imprimer le fichier sans celles-ci :',
'missingInfoTitle' : 'Informations du programme manquantes',
'multiNoSequence' : 'Certains fichiers ne sont pas des programmes ' + 
  'OpenAero ou OLAN. Ils n\'ont pas été ajoutés à la liste', 
'multiOverrideRules' : 'Au lieu des règles de chaque programme, utiliser les règles :',
'multiActiveLogo' : 'Utiliser le logo du programme en cours', 
'multiRemoveLogo' : 'Supprimer le logo', 
'multiOriginalLogo' : 'Utiliser le logo d\'origine',
'newCopySubsequence' : 'Créer / Copier sous-partie',
'newTurnPerspective' : `Vraie perspective pour les virages<br />
    <font color=red>EXPERIMENTAL, A EVITER EN COMPETITION INTERNATIONALE!</font>`,
'noCookies' : 'Il semble que les cookies sont invalidés dans votre navigateur.' +
  'Certaines fonctions d\'OpenAero ne marcheront pas.<br>' +
  'Pour autoriser les cookies dans Chrome, copier l\'url ' +
  'suivante dans la barre d\'adresse :<br />' +
  '<strong>chrome://settings/content/cookies</strong><br />' +
  'et choisissez <i>Autoriser l\'enregistrement de données locales</i>',
'noFigureLetterAssigned' : '(%s) Pas de lettre affectée',
'noFreeUnknownFig' : 'Pas de lettre',
'nonArestiRolls' : 'Autoriser les rotations et combinaisons ' +
  'non-Aresti ou règles-illegaux (essayer <i>41h4,f,4 66</i>)',
'none' : 'Aucune',
'noRollAllowed' : 'Les combinaisons de rotations sont limitées (Aresti)',
'noRules' : 'Pas de règle de vérification disponible.',
'notes' : 'Annotations (haut de page)',
'notOnFormBC' : 'Cette fonction est seulement disponible lorsque ' +
  'la forme B ou C est affichée.',
'notSequenceFile' : 'Ce n\'est pas le fichier d\'un programme ' +
  'OpenAero ou OLAN',
'number' : 'Numéro',
'numberInCircle' : 'Numéros de figure dans un cercle',
'ok' : 'OK',
'OLANBumpBugWarning' : ' a été détecté comme étant un comme retournement vertical ' +
  'de l\'axe X vers l\'axe Y.',
'OLANBumpBugWarningMulti' : ' ont été détectés comme étant des retournements verticaux' +
  'de l\'axe X vers l\'axe Y.',
'OLANNBugWarning' : ' a été détecté comme étant un N avec  ' +
  'un changement de direction sur l\'axe X.',
'OLANNBugWarningMulti' : ' ont ete detectes comme un N avec ' +
  'un changement de direction sur l\'axe X.',
'OLANBugWarningFooter' : '<font color=red>Ces figures ou les  ' +
  'suivantes peuvent être dessinées différemment dans Olan et OpenAero !</font>' +
  'Vérifiez que la direction de sortie est correcte.<br>' +
  'Ce message ne sera plus affiche pour ce programme.',
// changed 2020.1
'oldBrowser' : 'Votre navigateur ne peut pas faire tourner OpenAero.<br>',
'openaeroLanguage' : 'Syntaxe OpenAero',
'openQueueFile' : 'Ouvrir un fichier file',
'openSequence' : 'Ouvrir un programme',
'openSequenceLink' : 'Ouvrir le lien vers un programme',
'openSequenceLinkCancel' : 'Annuler',
'openSequenceLinkError' : '<p>Il y a eu une erreur à l\'ouverture du programme ' +
  'pointé par le lien. Voici le lien que vous avez fourni:<br>%s</p><p>Vérifiez que vous ' +
  'avez copié <strong>l\'intégralité</strong> du lien',
'openSequenceLinkMessage' : 'Pour ouvrir le programme qui vous a été indiqué ' +
  'par un lien (par exemple, par email), copiez le intégralement et ' +
  'placez le dans l\'emplacement ci-dessous :',
'openSequenceLinkOpen' : 'Ouvrir',
'openSequenceLinkTitle' : 'Ouvrir le programme à partir du lien',
'optimalSequenceAreaExceeded' : 'Le programme dépasse la zone optimale',
'orderCountry' : 'Pays',
'orderFigureNr' : 'Numéro',
'orderK' : 'Coef K',
'orderLetter' : 'Lettre',
'otherNote' : 'Autre(noter...)',
'pageSpacing' : 'Espacement entre pages',
'pilot' : 'Pilote',
'pilotCardExplain' : 'Sélectionnez et cliquez à nouveau pour inverser le vent R-L',
'pilotID' : 'Pilote ID',
'pilotNo' : 'Pilote N°.',
'pilotnumberIAC1' : "pilote",
'pilotnumberIAC2' : "Numéro",
'pleaseWaitStartup' : 'Patentiez pendant le chargement d\'OpenAero',
'png' : 'PNG',
'positionClearAuto' : 'Positionne Automatiquement les figures nouvelles/modifiées ' +
  'espacées les unes des autres',
'positioning' : 'Cadre(Coef)',
'powered' : 'Avion',
'print' : 'Imprimer',
'printCheck' : 'Résultat de la vérification',
'printDialog' : 'Options d\'impression',
// changed 2020.1
'printExplain' : 'Vous pouvez positionner les options d\'impression ci-dessous.<br>' +
  'Pour <i>enregistrer</i> PDF, cliquer <strong>Imprimer</strong> puis choisir ' +
  'comme <i>destination</i> <strong>Enregistrer en PDF</strong> dans le ' +
  'Menu de impression.',
'printForms' : 'Impression des Formes...',
'printFormA' : 'Forme A',
'printFormB' : 'Forme B',
'printFormC' : 'Forme C',
'printFormGrid' : 'Tableau des figures',
'printFormL' : 'Forme L',
'printFormR' : 'Forme R',
'printMargins' : 'Marges d\'impression',
'printMiniFormAonB' : 'avec mini Forme A',
'printMiniFormAonC' : 'avec mini Forme A',
'printMulti' : 'Impression de plusieurs programmes',
'printMultiClose' : 'Fermer',
'printMultiOverrideRules' : 'Utilise les régles de Programme plutôt que ' +
  'celles contenues avec le programme: ',
'printMultipleSeq' : 'Impression de plusieurs programmes',
'printMultiWait' : 'Impression de %s programmes.<br>Ceci peut ' +
  'prendre du temps. Patienter, svp...',
'printNotes' : 'Annotations (haut de page)',
    // new 2020.1.5
    'printPageSet': 'Ensemble de pages',
    'printPageSetHidesFormSelectors': 'Lorsque "Ensemble de pages" est actif, ' +
        'les autres sélecteurs de formulaire sont masqués. Voir le manuel pour les codes.',
    'printPilotCards': 'Fiche pilote',
'printSaveForms' : 'Imprimer / Enregistrer image',
'printSavePdf' : 'Imprimer / Enregistrer PDF',
'printSF' : 'Numéro de Super Famille',
'printString' : 'Texte du programme',
'processingMultiCounter' : 'Traitement du programme %s<br><br><strong> ' +
	'%s restants</strong>',
'program' : 'Programme',
'programme' : 'Programme',
'proposalsCreate' : 'Nouvelles propositions',
'proposalsCreateGroups' : 'Créer des groupes',
'proposalsDialogClose' : 'Fermer',
'proposalsExplain' : 'Vous pouvez utiliser cette fenêtre pour une génération aléatoire ' +
  'de propositions d\'enchainements des figures du programme en cours. Le nombre de ' +
  'figures de chaque proposition est égal au nombre de colonnes de la vue en tableau. ' +
  'Les textes correspondant à chaque assemblage généré peuvent être copiés dans une ' +
  'autre fenêtre OpenAero, ou l\'ensemble peut être transféré dans la vue en tableau.',
'proposalsFigureCount' : 'Figures dans chaque proposition',
'proposalsIncomplete' : 'la dernière proposition est incomplète car il n\'y a pas ' +
  'assez de figures dans le programme en cours',
'proposalsTitle' : 'Génération de propositions d\'enchainements de figures',
'proposalsToGrid' : 'Transfert dans la vue en tableau',
    'proposalsTotalK': 'K total de chaque proposition: ',
    'pullLoop': 'Tirez %s degrés',
    'pushLoop': 'Poussez %s degrés',
    'qrCode': 'Code QR',
    'qrCodeTitle': 'Code QR du programme',
    'qrScanFail': 'La numérisation du code QR a échoué: %s',
'queue' : 'File/Tampon',
'queueColumns' : 'Colonnes',
'queueEmpty' : 'Pas de figure à enregistrer dans la file',
'queueLabel' : 'File/Tampon',
'queueNotSaved' : 'Les figures de la file ont été enregistrées',
'queueSaved' : 'Les figures de la file N\'ONT PAS été enregistrées',
'referenceFigureDifferent' : 'La figure %s n\'est pas dans le programme de référence',
'referenceFigureExitOpp' : 'La figure %s devrait sortir en sens inverse ' +
	'de l\'entrée',
'referenceFigureExitSame' : 'La figure %s devrait sortir dans le même ' +
  'sens que l\'entrée',
'referenceSequence' : 'Programme de référence',
'referenceSequenceClose' : 'Fermer',
'referenceSequenceExplain' : 'Dans l\'emplacement ci-dessous, vous pouvez ' +
  'entrer le texte de référence des figures obligatoires pour la ' +
  'construction d\'un programme, tel qu\'un programme d\'(In)Connu-Libre.',
'referenceSequenceFixed' : 'Ce programme de référence ne peut pas être changé ' +
  'car il est lié aux règles de vérification du programme en cours.',
'referenceSequenceTitle' : 'Figures de référence pour les ' +
  'programmes d\'(In)Connu-Libre',
'registration' : 'Immat',
'remove' : 'Supprimer',
'removeLogo' : 'Supprimer le logo',
'resetStyle' : 'Valeur par défaut',
'resetStyleAll' : 'Valeur par défaut (tous les paramètres)',
'restoreDefaultSettings' : 'Restaurer toutes les valeurs par defaut ' +
  'du paramétrage',
'restoreDefaultSettingsConfirm' : 'Toutes le paramétrage d\'Openaero va être ' +
  'remis à sa valeur d\'origine. Voulez vous continuer?',
'rollLarge' : 'Grand',
'rollMedium' : 'Moyen',
// changed 2018.3.5
'rollPos' : [
	'Première série de rotations/vrilles',
	'Deuxième série de rotations',
	'Troisième série de rotations',
	'Quatrième série de rotations'],
'rollSmall' : 'Petit',
'rollsSpinsExplain' : 'Pour ajouter des rotations ou des vrilles, ' +
	'sélectionnez un chiffre de base (par exemple, de la famille 1) et ' +
	'ajoutez la rotation ou la vrille à celui-ci',
'rollSymbolLarge' : 'Grand',
'rollSymbolMedium' : 'Moyen',
'rollSymbolSize' : 'Taille du symbole des rotations',
    'rollTextSize': 'Taille du texte des rotations',
    'ruleIllegalRollsEnabled': '<i class="material-icons status bad"></i><span>' +
        'Les rouleaux illégaux sont activés dans <a href="#">les paramètres</a></span>',
'rules' : 'Règles',
'rulesImported' : 'Règles importées du fichier avec succès. Nombre de lignes (hors commentaires) :',
'rulesImportTitle' : 'Importation du fichier de règles',
'rulesNotImported' : 'Pas de règles importées ! Ce n\'est peut être ' +
  'pas un fichier de règles ? Consultez ' +
  '<a href="http://code.google.com/p/open-aero/wiki/Developers#Creating_rule_checking_files"' +
  'target="_blank">Création d\'un fichier de règles</a> pour plus d\' information.',
'runFromFile' : 'Vous avez démarré OpenAero à partir d\'un fichier.' +
  'Depuis la version 1.2.3 (février 2013) ceci est déconseillé ' +
  'car certains fonctions ne sont pas disponibles.<br />' +
  'Allez à <a href="http://openaero.net">openaero.net</a>. ' +
  'OpenAero sera automatiquement installé dans votre navigateur et sera également ' +
  'disponible hors connexion.<br />' +
  'Si vous êtes un développeur et que vous souhaitez exécuter une ' +
  'copie locale d\'OpenAero, veuillez utiliser le ' +
  '<a href="https://chrome.google.com/webstore/detail/web-server-for-chrome/ofhbbkphhbklhfoeikjpcbhemlocgigb">' +
  'Web Server for Chrome</a>.',
'sameAsBefore' : 'Comme avant',
'saveAsLink' : 'Enregistrer en tant que lien',
'saveAsPNG' : 'Enregistrer une image PNG',
'saveAsSVG' : 'Enregistrer une image SVG',
'saveAsURL' : 'Le lien ci-dessous contient votre programme. ' +
  'Vous pouvez le copier dans un émail, en faire un favori, etc...<br /> ' +
  'Faire un clic droit et "Enregistrer la cible du lien sous...".',
'saveAsURLFromApp' : 'Le lien ci-dessous contient votre programme. ' +
  'Vous pouvez le copier dans un émail, en faire un favori, etc...',
'saveAsURLTitle' : 'Enregistrement du programme en tant que lien',
'saveDeviceFirst' : 'Impossible d\'ouvrir le programme directement. ' +
	'Veuillez d\'abord l\'enregistrer sur votre appareil, puis ' +
	'l\'ouvrir à partir de votre appareil',
'saveFigsSeparate' : 'Enregistrer chaque figure',
'saveFigsSeparateFigureNumbers' : 'Numéros de figure',
'saveFigsSeparateTitle' : 'Enregistrement individuel des figures',
'saveFile' : 'Enregistrer',
'saveFileAsAlert' : 'Pour enregistrer votre fichier, faire un clic droit sur ' +
  'ce texte et choisissez "Enregistrer le lien…" ou "Enregistrer le fichier…"',
'saveFileTitle' : 'Enregistrement',
'saveImageVariables' : 'Enregistrement d\'une image en PNG ou SVG',
'savePdf' : 'Enregistrer PDF',
'saveQueueFile' : 'Enregistrer la file',
'saveSequence' : 'Enregistrer le programme',
'saveShareFile' : 'Enregistrer/partager',
    'saveShareSequence': 'Enregistrer/partager le programme',
    'scanQRcode': 'Scannez le code QR',
'selectCategoryFirst' : 'Sélectionnez la Catégorie',
'selectRulesFirst' : 'Sélectionnez les Règles',
'separateFigures' : 'Espacer les figures',
'separateFiguresConfirm' : 'Ceci séparera les figures les unes des ' +
	'autres et supprimera le positionnement des figures. ' +
  'Voulez-vous continuer ?',
'sequence' : 'Programme',
'sequenceCheckLog' : 'Rapport de vérification du programme',
'sequenceCorrect' : 'Le programme est correct',
'sequenceHasErrors' : 'Le programme est incorrect :',
'sequenceInfo' : 'Infos Programme',
'sequenceShort' : 'Prog.',
'sequenceTab' : 'Programme',
'sequenceTest' : 'Vérification :',
'sequenceNotSavedWarning' : 'Le programme n\'a pas été enregistré.\n' +
  'Etes-vous sur de vouloir en ouvrir un nouveau ?',
'settings' : 'Paramétrage',
'settingsClose' : 'Fermer',
'settingsTitle' : 'Paramètres',
'setUpright' : 'entrée ventre',
'setInverted' : 'entrée dos',
'showFileName' : 'Ajouter le nom du fichier',
'showFullLog' : 'Voir le rapport de vérification complet',
'showHandles' : 'Montre les points d\'édition (cercles bleu) quand ' +
  'une figure est sélectionnée',
'showOptiSeqArea' : 'Afficher la zone optimale de dessin',
'showQueue' : 'Voir la file',
'signature' : 'Signature',
// new 2017.2.4
'smallMobile' : 'Format téléphone',
'styleSettingsHeader' : 'Vous pouvez changer ici les paramètres de dessin. ' +
  'Notez bien que ces changements affectent l\'apparence du programme sur ' +
  '<strong>votre<strong> version d\'OpenAero, mais pas ' +
  'celle obtenue sur d\'autres versions d\'OpenAero.',
'styling' : 'Style',
'stylingLoad' : 'Charger',
'stylingSave' : 'Enregistrer',
'subSequenceDirection' : 'Débuter la sous partie :',
'svg' : 'SVG',
'switchFigures' : 'Figures',
'switchQueue' : 'File',
'team' : 'Equipe',
'tooHigh' : 'Trop Haut',
'tooLow' : 'Trop Bas',
'tools' : 'Outils',
// tooltip forms a sub-array
'tooltip' : {
  'curvedLine' : 'Déplace la figure et crée une ligne de liaison courbe',
  'deleteFig' : 'Supprime la figure sélectionnée',
  // next two disabled. Are disabling minus button
  // entryExt' : 'Changer la ligne d\'entrée',
  // exitExt' : 'Changer la ligne de sortie',
  'figEntryButton' : 'Change l\'entrée ventre <=> dos',
  'figExitButton' : 'Change la sortie ventre <=> dos',
  'flipYAxis' : 'Changer d\'axe Y',
  'magMin' : 'réduit la taille de la figure',
  'magPlus' : 'Agrandit la figure',
    'moveForward': 'Déplace la figure vers l\'avant sans ligne de liaison',
  'rotate90': 'Faire pivoter dans la vue en tableau',
  'straightLine' : 'Déplace la figure et crée une ligne de liaison droite',
  'subSequence' : 'Débute une sous partie à partir de la figure sélectionnée',
  'switchFirstRoll' : 'Change le sens de la première rotation',
  'switchX' : 'Change le sens de la sortie sur l\'axe X',
  'switchY' : 'Change le sens de la sortie sur l\'axe Y'
}, // end tooltip sub-array
'totalK' : 'K total',
'transparentBackground' : 'Fond transparent',
'trgViolation' : 'Echauf. non OK',
'unlockSequence' : 'Déverrouiller',
'unusedFigureLetters' : 'Lettre(s) inutilisée(s) : %s',
'update' : 'Mise à jour',
'updateApp' : 'La mise à jour OpenAero %s est disponible',
'upwind' : 'vent de face',
'upwindEntry' : 'Débuter vent de face',
'version' : 'Version : %s',
'versionNew' : '<strong>OpenAero a été mis à jour de la version %s à %s' +
  '</strong><br>Nouvelles fonctionnalités:<ul>%s' +
  '<li>Autres corrections et améliorations (lisez <a id="changelog">' +
  'changelog.txt</a> si intéressé)</li>' +
  '</ul>',
    'view': 'Affichage',
    'warningChrome': '<p><i class="material-icons" style="color:red">warning</i> ' +
        'Vous utilisez l\'application Chrome. Cela ne sera plus pris en charge par ' +
        'Google dans un proche avenir.Une nouvelle application est disponible qui ' +
        'comprend la création de séquences hors ligne.Souhaitez - vous désinstaller ' +
        'cette application maintenant et installer la nouvelle application à partir ' +
        'du <b>menu Outils</b> sur https://openaero.net?</p>',
'warningNewerVersion' : '<p>Ce programme a été créé avec une version ' +
  'd\'OpenAero plus récente que celle que vous utilisez actuellement. ' +
  'Il utilise peut être de nouvelles fonctions. Vérifiez ' +
  'attentivement que le programme est correct et correctement dessiné.</p>',
'warningPre' : '<p> Lors de la prochaine sauvegarde, cet ' +
  'avertissement n\'apparaîtra plus.</p>',
'warningPre123' : '<p> Le programme que vous venez d\'ouvrir a été créé ' +
  'avec une version d\'OpenAero antérieure à 1.2.3. Vérifiez que le sens de sortie de toutes ' +
  'les figures est correct.</p>',
'warningPre124' : '<p> Le programme que vous venez d\'ouvrir a été créé ' +
  'avec une version d\'OpenAero antérieure à 1.2.3. Vérifiez que le sens de sortie de tous ' +
  'les doubles retournements verticaux est correct.</p>',
'warningPre137' : '<p> Le programme que vous venez d\'ouvrir a été créé ' +
  'avec une version d\'OpenAero antérieure à 1.3.7. Certains déclenchés débutés tranche ' +
  'peuvent avoir un code Aresti et un K incorrect. Ceci devrait être corrigé maintenant. ' +
  'vérifiez bien, si vous êtes dans cette situation.</p>',
'warningPre20161' : '<p>Le fichier que vous venez d\'ouvrir a été créé avec une ' +
  'version d\'OpenAero antérieure à 2016.1 et la figure suivante a été détecté :<br>' +
  'Un double retournement vertical avec un grand rayon, un nombre impair de ' +
  'quarts de rotation dans la première ligne et une rotation dans la seconde.<br>' +
  'Ce type de figure était traitée incorrectement dans les anciennes versions d\'OpenAero. ' +
  'Vérifiez bien que toutes les orientations (sens) de cette figure sont correctes.</p>',
'warningPre201611' : '<p>Le fichier que vous venez d\'ouvrir a été créé avec ' +
  'une version d\'OpenAero antérieure à 2016.1.1. Il a été ouvert avec la vue ' +
  '"Tableau des figures" et contient une ou plusieurs figures avec des ' +
  'changements d\'axes (symboles ^ ou >). Ces figures étaient dessinées ' +
  'différement par les anciennes versions d\'OpenAero. Vérifiez bien que les ' +
        'sens relatifs d\'entrée/sortie sont corrects (même sens ou sens opposé).',
    'warningPre20192': '<p>Le fichier que vous venez d\'ouvrir a été créé avec une ' +
        'version d\'OpenAero antérieure à 2019.2. En outre, il contient une ou ' +
        'plusieurs figures de la famille 1.2.11 ou 1.2.12 (figures triangulaires ' +
        'avec un demi-rouleau sur une ligne de 45 degrés).Celles-ci étaient ' +
        'incorrectement codées dans les anciennes versions d\'OpenAero.Ils ont ' +
        'maintenant été corrigés automatiquement.Néanmoins, veuillez vérifier la ' +
        'séquence pour vous assurer que leurs directions et attitudes de sortie ' +
        'sont correctes.</p>',
'wind' : 'V E N T  ',
'windArrow': 'Vent',
'windIAC' : 'sens du vent',
'wingRocks' : 'Battem. d\'Ailes',
'xBox' : 'de face',
'xBoxAway' : 'de derrière',
'xBoxEntry' : 'Débuter de face',
'xBoxEntryAway' : 'Débuter de derrière',
'zipImageFilenamePattern' : 'Chaîne de définition des noms des fichiers image',
'zoom' : 'Zoom',
};
