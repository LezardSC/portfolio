import type { Dict } from './en';

export const fr: Dict = {
	meta: {
		locale: 'fr_FR',
		altLocale: 'en_US',
		title: 'Jocelyn Renault - Ingénieur logiciel',
		description:
			'Portfolio de Jocelyn Renault, ingénieur logiciel issu de 42\u00a0: projets backend, systèmes, web, blockchain et IA.'
	},
	notFound: {
		title: 'Page introuvable',
		text: 'Cette page n’existe pas, ou elle a été déplacée.',
		home: 'Aller sur le site en français'
	},
	hero: {
		available: 'Disponible dès maintenant',
		projects: 'Voir les projets',
		cv: 'Voir le CV',
		malt: 'Profil Malt',
		maltShort: 'Malt',
		glanceText: {
			tally: '{wins}, {podiums}',
			wins: { one: '{n} victoire', other: '{n} victoires' },
			podiums: { one: '{n} podium', other: '{n} podiums' }
		}
	},
	common: {
		readMore: 'Lire la suite',
		showLess: 'Réduire'
	},
	navLabel: 'Principale',
	skipToContent: 'Aller au contenu',
	newTab: '(s’ouvre dans un nouvel onglet)',
	nav: {
		about: 'À propos',
		projects: 'Projets',
		skills: 'Compétences',
		experience: 'Parcours',
		contact: 'Contact'
	},
	sections: {
		projects: 'Projets',
		skills: 'Compétences',
		experience: 'Parcours',
		contact: 'Contact'
	},
	projects: {
		contextLabel: 'Contexte',
		domainLabel: 'Domaine',
		all: 'Tous',
		sortLabel: 'Trier par',
		sort: { priority: 'Pertinence', newest: 'Plus récents' },
		empty: 'Aucun projet ne correspond à ces filtres.',
		reset: 'Réinitialiser les filtres',
		more: 'Autres projets',
		private: 'Privé',
		repo: 'Code source sur GitHub',
		demo: 'Démo en ligne',
		showMore: { one: 'Voir {n} autre projet', other: 'Voir les {n} autres projets' },
		showFewer: 'Réduire la liste',
		sourceCode: 'Code source',
		code: 'Code',
		privateCode: 'Code privé',
		demoLink: 'Démo',
		demoShort: 'Démo',
		/** Hackathon chips on the cards, one per placement ("×n" when it happened more than once). */
		placement: 'Hackathon\u00a0: {place}',
		places: { 1: '1re place', 2: '2e place', 3: '3e place' },
		/** Tooltip: the events behind a chip. */
		resultItem: '{event} {year}'
	},
	skills: {
		lead: 'Mon cœur de métier\u00a0: backend, systèmes et outillage.',
		tabsLabel: 'Domaines de compétences'
	},
	experience: {
		education: 'Formation',
		/** Counts in words, for the hackathons title. */
		numbers: ['Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf'],
		hackathonsTitle: { one: '{n} podium en hackathon', other: '{n} podiums en hackathon' },
		/** Between the two ends of a period. */
		to: 'à',
		quoted: '«\u00a0{text}\u00a0»',
		/** Before the start of a job that has no end. */
		since: 'Depuis',
		internship: 'Stage',
		translated: '(traduit de l’anglais)',
		recommendation: 'Recommandation - {name}',
		results: { 1: 'Vainqueur', 2: '2e place', 3: '3e place' },
		months: { one: '{n}\u00a0mois', other: '{n}\u00a0mois' }
	},
	contact: {
		intro: 'Ouvert aux opportunités. Le plus rapide pour me joindre, c’est l’e-mail.',
		cv: 'CV (PDF)',
		byEmail: 'Par e-mail',
		copy: 'Copier l’adresse',
		copied: 'Copié\u00a0!',
		copyHint: 'Appuyez sur Ctrl+C (⌘C sur Mac) pour copier.',
		maltLabel: 'Freelance',
		maltTitle: 'Vous passez par Malt\u00a0?',
		maltText:
			'Mon profil, mes recommandations et la prise de contact pour une mission sont aussi sur Malt.',
		maltShort: 'Profil, recommandations et contact pour une mission.',
		maltCta: 'Voir mon profil Malt'
	},
	footer: {
		backToTop: 'Retour en haut'
	},
	theme: {
		toLight: 'Passer au thème clair',
		toDark: 'Passer au thème sombre'
	},
	langSwitch: {
		label: 'English version',
		name: 'English',
		short: 'EN'
	}
};
