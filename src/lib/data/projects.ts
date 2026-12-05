import { visibleProjects, type Project } from '$lib/projects';
import { typeset } from '$lib/i18n/typography';

// French text may use plain spaces and straight apostrophes: typeset() adds the no-break spaces and ’
// (docs/content-guide.md). Always give typeset its type, typeset<X[]>(…): it keeps TypeScript's check
// of misspelled field names.

const gh = (repo: string) => `https://github.com/LezardSC/${repo}`;

/**
 * Priority order: these projects come first, in this order; every other project follows, newest
 * first. Not a separate category: the first 6 of whatever list is displayed (filters included)
 * get the big cards; the rest are folded behind a button. Move a line to reorder. Every id must exist and not
 * be hidden (a test checks it).
 */
export const PRIORITY: string[] = [
	'cross-emu',
	'goldeneye',
	'batontv',
	'kayp',
	'microcode',
	'vigie',
	'red-tetris',
	'ft-transcendence',
	'ft-irc',
	'minishell',
	'bahapad',
	'cub3d',
	'leaffliction',
	'ft-hangouts',
	'tokenizer',
	'dslr',
	'love-takedown',
	'philosophers'
];

/** Every project, hidden ones included. Order here doesn't matter: the page sorts them. */
export const ALL_PROJECTS = typeset<Project[]>([
	{
		id: 'cross-emu',
		title: 'Cross-Emu',
		description: {
			en: 'A Game Boy and Game Boy Color emulator in Rust, built as a team: cycle-accurate CPU and graphics, sound, cartridge support, save states and a built-in debugger. Started as a school project, we kept going to make it truly faithful and enjoyable to use.',
			fr: "Un émulateur Game Boy et Game Boy Color en Rust, développé en équipe : CPU et affichage précis au cycle près, gestion du son et des cartouches, sauvegardes d'état et débogueur intégré. Parti d'un projet d'école, on l'a poursuivi pour le rendre vraiment fidèle et agréable à utiliser."
		},
		summary: {
			en: 'A cycle-accurate Game Boy and Game Boy Color emulator in Rust, with a debugger.',
			fr: 'Un émulateur Game Boy et Game Boy Color en Rust, précis et fidèle à l’originale, avec débogueur.'
		},
		date: '2026-05',
		context: 'personal',
		domains: ['low-level', 'games'],
		tech: ['Rust', 'assembly', 'egui', 'cpal', 'tokio'],
		links: { repo: 'https://github.com/cross-emu/cross-emu' },
		media: {
			kind: 'video',
			src: 'projects/cross-emu/demo.mp4',
			poster: 'projects/cross-emu/poster.webp',
			phone: 'projects/cross-emu/phone.webp'
		}
	},

	{
		id: 'ft-transcendence',
		title: 'Transcendence',
		description: {
			en: 'Final project of the 42 Common Core: a website for online multiplayer Pong with tournaments, e-mail-verified accounts, 3D rendering, an AI opponent and a blockchain module, in English, French and Spanish.',
			fr: 'Projet final du tronc commun de 42\u00a0: un site de Pong multijoueur en ligne avec tournois, comptes vérifiés par e-mail, rendu 3D, IA adverse et module blockchain, en anglais, français et espagnol.'
		},
		summary: {
			en: 'Online multiplayer Pong with tournaments, 3D rendering and an AI opponent.',
			fr: 'Un Pong multijoueur en ligne avec tournois, rendu 3D et IA adverse.'
		},
		date: '2024-08',
		context: 'school',
		domains: ['web', 'games'],
		tech: ['Python', 'JavaScript', 'Django', 'Solidity', 'Docker'],
		links: { repo: 'https://github.com/maujogue/transcendence' },
		media: {
			kind: 'video',
			src: 'projects/transcendence/demo.mp4',
			poster: 'projects/transcendence/poster.webp',
			phone: 'projects/transcendence/phone.webp'
		}
	},
	{
		id: 'ft-hangouts',
		title: 'Hangouts',
		description: {
			en: 'A contacts and SMS app for Android, written in Kotlin without any external library. You can save contacts, text them or call them, and a message from an unknown number adds a new contact. The theme, language and header colour can be changed in the settings.',
			fr: "Une application de contacts et de SMS pour Android, écrite en Kotlin sans bibliothèque externe. On peut enregistrer des contacts, leur écrire ou les appeler, et un message d'un numéro inconnu ajoute un nouveau contact. Le thème, la langue et la couleur de l'en-tête se changent dans les paramètres."
		},
		summary: {
			en: 'A native Android contacts and SMS app in Kotlin, with no third-party libraries.',
			fr: 'Une app Android native de contacts et de SMS en Kotlin, sans bibliothèque tierce.'
		},
		date: '2026-08',
		context: 'school',
		domains: ['mobile'],
		tech: ['Kotlin', 'Android SDK', 'SQLite'],
		links: { repo: gh('42-ft_hangouts') },
		media: {
			kind: 'video',
			src: 'projects/ft-hangouts/demo.mp4',
			poster: 'projects/ft-hangouts/poster.webp',
			phone: 'projects/ft-hangouts/phone.webp'
		}
	},
	{
		id: 'swifty-companion',
		title: 'Swifty Companion',
		description: {
			en: "An Android app in Kotlin to look up a 42 student by their login and see their level, skills and projects, fetched from the school's API. The access token is kept until it expires, and the app shows a clear message when the login doesn't exist or there is no network.",
			fr: "Une application Android en Kotlin pour rechercher un étudiant de 42 par son login et voir son niveau, ses compétences et ses projets, récupérés depuis l'API de l'école. Le jeton d'accès est gardé jusqu'à son expiration, et l'app affiche un message clair si le login n'existe pas ou s'il n'y a pas de réseau."
		},
		summary: {
			en: 'An Android app in Kotlin to browse any 42 student profile through the school API.',
			fr: "Une app Android en Kotlin pour consulter le profil de tout étudiant 42 via l'API."
		},
		date: '2026-08',
		context: 'school',
		domains: ['mobile'],
		tech: ['Kotlin', 'Jetpack Compose', 'Retrofit', 'OAuth2'],
		links: { repo: gh('42-swifty-companion') },
		media: {
			kind: 'video',
			src: 'projects/swifty-companion/demo.mp4',
			poster: 'projects/swifty-companion/poster.webp',
			phone: 'projects/swifty-companion/phone.webp'
		}
	},
	{
		id: 'microcode',
		title: 'microcode',
		description: {
			en: 'A small autonomous AI agent written from scratch in Python on top of a local Ollama model: raw API calls, tool schemas generated from docstrings, and a ReAct loop that chains web search, scraping, file reading and more.',
			fr: 'Un petit agent IA autonome écrit de zéro en Python sur un modèle Ollama local\u00a0: appels API bruts, schémas d’outils générés depuis les docstrings et boucle ReAct qui enchaîne recherche web, scraping, lecture de fichiers, etc.'
		},
		summary: {
			en: 'An AI agent written from scratch on a local Ollama model.',
			fr: 'Un agent IA écrit de zéro, sur un modèle Ollama local.'
		},
		date: '2026-05',
		context: 'personal',
		domains: ['ai'],
		tech: ['Python', 'Ollama', 'LLM agents'],
		links: { repo: gh('microcode') },
		media: {
			kind: 'video',
			src: 'projects/microcode/demo.mp4',
			poster: 'projects/microcode/poster.webp',
			phone: 'projects/microcode/phone.webp'
		}
	},
	{
		id: 'personal-college',
		title: 'Personal College',
		description: {
			en: 'Turns Claude Code into a personal university: from books and links it builds a full course with written lessons, labs, homework, written and oral exams, and grades against a rubric written before your work is seen. Professor, grader and teaching assistant are separate agents, a Python engine keeps the record.',
			fr: 'Transforme Claude Code en université personnelle : à partir de livres et liens, il construit un cursus complet avec cours écrits, TP, devoirs, examens écrits et oraux, et notes selon un barème écrit avant de voir la copie. Professeur, correcteur et assistant sont des agents séparés, un moteur Python tient le dossier.'
		},
		summary: {
			en: 'Claude Code as a personal university: lessons, labs, exams and honest grades out of 20.',
			fr: 'Claude Code en université personnelle : cours, TP, examens et notes sur 20 sans complaisance.'
		},
		date: '2026-10',
		context: 'personal',
		domains: ['ai'],
		tech: ['Claude Code', 'Python', 'LLM agents'],
		links: { repo: gh('personal-college') }
	},
	{
		id: 'vod-to-clips',
		title: 'VOD to Clips',
		description: {
			en: 'A Windows and Linux desktop app that turns a Twitch VOD into vertical TikTok and Reels clips. Whisper transcribes the stream and the chat is lined up with the video, then Claude Code agents pick the moments and plan the edit: framing, subtitles, hook, zooms, chat pop-ups. A Python engine validates their choices and does the video work.',
			fr: 'Une application Windows et Linux qui transforme une VOD Twitch en clips verticaux pour TikTok et Reels. Whisper transcrit le stream, le chat est aligné sur la vidéo, puis des agents Claude Code choisissent les moments et préparent le montage : cadrage, sous-titres, accroche, zooms, chat. Un moteur Python valide leurs choix et fait le travail vidéo.'
		},
		summary: {
			en: 'A desktop app that turns a Twitch VOD into ready-to-post vertical clips with Claude Code.',
			fr: 'Une application de bureau qui transforme une VOD Twitch en clips verticaux prêts à publier, avec Claude Code.'
		},
		date: '2026-10',
		context: 'personal',
		domains: ['ai'],
		tech: ['Rust', 'Tauri', 'TypeScript', 'Python', 'Whisper', 'ffmpeg', 'Claude Code'],
		links: { repo: gh('vod-to-clips') }
	},
	{
		id: 'portfolio',
		title: 'Portfolio',
		description: {
			en: 'This website, which I built to put an AI-assisted, spec-driven workflow into practice. I chose the design in Claude Design, wrote the spec and a plan per milestone, then had Claude Code implement each one, reviewing every pull request before merging.',
			fr: "Ce site, que j'ai construit pour mettre en pratique un développement assisté par IA et piloté par les specs. J'ai choisi le design dans Claude Design, rédigé le cahier des charges et un plan par étape, puis fait implémenter chacune par Claude Code en relisant chaque pull request avant de la fusionner."
		},
		summary: {
			en: 'This site: AI-assisted, spec-driven, every milestone reviewed through pull requests.',
			fr: 'Ce site : assisté par IA, piloté par les specs, chaque étape relue via pull request.'
		},
		date: '2026-10',
		context: 'personal',
		domains: ['web'],
		tech: ['Svelte 5', 'TypeScript', 'Claude Code', 'Claude Design'],
		links: { repo: gh('portfolio') },
		media: {
			kind: 'image',
			src: 'projects/portfolio/cover.webp',
			phone: 'projects/portfolio/phone.webp'
		}
	},
	{
		id: 'kayp',
		title: 'KAYP',
		description: {
			en: 'Digitalizes and authenticates maritime bills of lading, built as a team over three hackathons. A React app creates the eBL, then a Java API hashes it and mints an NFT carrying that hash on the XRP Ledger, so anyone can check it was never altered. The first version used Tezos smart contracts.',
			fr: "Numérise et authentifie les connaissements maritimes, développé en équipe sur trois hackathons. Une application React crée l'eBL, puis une API Java le hache et mint sur le XRP Ledger un NFT qui porte ce hash, pour que chacun puisse vérifier qu'il n'a jamais été modifié. La première version utilisait des smart contracts Tezos."
		},
		summary: {
			en: 'Maritime bills of lading as electronic documents, proven on the XRP Ledger or Tezos.',
			fr: 'Des connaissements maritimes électroniques, avec leur preuve ancrée sur le XRP Ledger ou Tezos.'
		},
		date: '2024-04',
		context: 'hackathon',
		domains: ['blockchain', 'web'],
		tech: ['TypeScript', 'React', 'Java', 'Python', 'XRPL', 'SmartPy'],
		links: { repo: 'https://github.com/theocerdan/frontend_kayp' },
		media: {
			kind: 'video',
			src: 'projects/kayp/demo.mp4',
			poster: 'projects/kayp/poster.webp',
			phone: 'projects/kayp/phone.webp'
		}
	},
	{
		id: 'bahapad',
		title: 'Bahapad',
		description: {
			en: 'A token launchpad for the Bahamut blockchain, built in a team. A factory contract lets anyone deploy their own ERC-20 token with a name, symbol, supply, etc. The React app connects a wallet, creates tokens from a form, lists every token as it is launched and opens a Uniswap V2 liquidity pool so it can be traded.',
			fr: "Un launchpad de tokens pour la blockchain Bahamut, développé en équipe. Un contrat factory permet à chacun de déployer son token ERC-20 avec nom, symbole, offre, etc. L'application React connecte un wallet, crée les tokens depuis un formulaire, liste chaque token à son lancement et ouvre un pool de liquidité Uniswap V2 pour qu'il s'échange."
		},
		summary: {
			en: 'Launch your own ERC-20 token on Bahamut and open its liquidity pool in a few clicks.',
			fr: 'Lancer son propre token ERC-20 sur Bahamut et ouvrir son pool de liquidité en quelques clics.'
		},
		date: '2025-04',
		context: 'hackathon',
		domains: ['blockchain', 'web'],
		tech: ['Solidity', 'Hardhat', 'TypeScript', 'React', 'wagmi', 'Uniswap V2'],
		links: { repo: 'https://github.com/theocerdan/bahapad' },
		media: {
			kind: 'video',
			src: 'projects/bahapad/demo.mp4',
			poster: 'projects/bahapad/poster.webp',
			phone: 'projects/bahapad/phone.webp'
		}
	},
	{
		id: 'vigie',
		title: 'Vigie - Firewall Logs Analyzer',
		description: {
			en: 'Sorts live firewall logs into attacks and bugs, built as a team during a cyberdefence hackathon. A FastAPI backend runs a LangGraph workflow where rules and a LightGBM model classify each log and an LLM explains unknown events. A React dashboard shows stats, fix suggestions and an AI assistant, and critical alerts trigger a phone call.',
			fr: "Trie en direct les logs de pare-feu en attaques et bugs, développé en équipe lors d'un hackathon de cyberdéfense. Un backend FastAPI pilote un workflow LangGraph : règles et modèle LightGBM classent chaque log, un LLM explique les inconnus. Un dashboard React affiche stats, correctifs et assistant IA ; les alertes critiques déclenchent un appel."
		},
		summary: {
			en: 'Live firewall log triage, with ML classification and LLM explanations.',
			fr: 'Le tri des logs de pare-feu en direct, avec classification ML et explications par LLM.'
		},
		date: '2025-11',
		context: 'hackathon',
		domains: ['ai', 'web'],
		tech: ['React', 'Python', 'FastAPI', 'LangGraph'],
		links: {
			repo: 'https://github.com/axelvag/Hackathon_CND',
			demo: 'https://42-lyon-hackathon-2025.netlify.app'
		},
		media: {
			kind: 'video',
			src: 'projects/vigie/demo.mp4',
			poster: 'projects/vigie/poster.webp',
			phone: 'projects/vigie/phone.webp'
		}
	},
	{
		id: 'goldeneye',
		title: 'GoldenEye - data augmentation',
		description: {
			en: 'From research papers, I implemented the most promising data augmentation techniques (cross-domain color transfer, sun glitter, box-aware CutMix) so a detector trained underwater could spot marine animals in aerial photos. A Bash pipeline tests each one on a GPU server: train a Faster R-CNN, score recall, resume after any crash.',
			fr: "J'ai implémenté des techniques d'augmentation de données issues de la recherche (transfert de couleurs, reflets du soleil, CutMix adapté aux boîtes) pour qu'un détecteur entraîné sous l'eau repère les animaux marins vus du ciel. Un pipeline Bash les évalue sur GPU : entraînement d'un Faster R-CNN, mesure du rappel, reprise après arrêt."
		},
		summary: {
			en: 'Teaching an AI trained on underwater photos to spot marine animals from the sky.',
			fr: "Apprendre à une IA entraînée sous l'eau à repérer les animaux marins vus du ciel."
		},
		date: '2025-07',
		context: 'professional',
		domains: ['ai'],
		tech: ['Python', 'PyTorch', 'Faster R-CNN', 'Bash', 'Research'],
		company: 'Sogeti (Capgemini)',
		links: {},
		media: {
			kind: 'video',
			src: 'projects/goldeneye/demo.mp4',
			poster: 'projects/goldeneye/poster.webp',
			phone: 'projects/goldeneye/phone.webp'
		}
	},
	{
		id: 'tokenizart',
		title: 'Girl42',
		description: {
			en: 'A one-of-a-kind NFT on Ethereum, made for a 42 project with art drawn by a friend. The ERC-721 contract allows exactly one token, minted once by its owner, and its image and metadata are stored on IPFS. A small web page connects MetaMask, mints the token and displays it as read from the blockchain.',
			fr: "Un NFT unique sur Ethereum, créé pour un projet de 42 avec un dessin d'un ami. Le contrat ERC-721 n'autorise qu'un seul token, frappé une seule fois par son propriétaire, et son image et ses métadonnées sont stockées sur IPFS. Une petite page web connecte MetaMask, frappe le token et l'affiche tel que lu sur la blockchain."
		},
		summary: {
			en: 'A one-of-a-kind NFT on Ethereum, minted from a small web page with MetaMask.',
			fr: 'Un NFT unique sur Ethereum, frappé depuis une petite page web avec MetaMask.'
		},
		date: '2024-12',
		context: 'school',
		domains: ['blockchain'],
		tech: ['Solidity', 'JavaScript', 'Hardhat', 'IPFS', 'ethers.js', 'MetaMask'],
		links: { repo: gh('42-tokenizArt') },
		media: {
			kind: 'video',
			src: 'projects/tokenizart/demo.mp4',
			poster: 'projects/tokenizart/poster.webp',
			phone: 'projects/tokenizart/phone.webp'
		}
	},
	{
		id: 'tokenizer',
		title: 'Altarian42',
		description: {
			en: "An ERC-20 token on Ethereum, designed to replace 42's wallet system: students earn it for projects and achievements, then spend it in the school shop, where it is burned. No staff member can create tokens alone: a reward is only paid once several of them approve it, and the total supply has a fixed limit.",
			fr: "Un token ERC-20 sur Ethereum, pensé pour remplacer le porte-monnaie de 42 : les étudiants le gagnent avec leurs projets et succès, puis le dépensent à la boutique de l'école, où il est brûlé. Aucun membre du staff ne peut créer de tokens seul : une récompense n'est versée qu'avec l'accord de plusieurs d'entre eux, et l'offre totale est plafonnée."
		},
		summary: {
			en: "An Ethereum token for School 42's wallet, where every reward needs several staff approvals.",
			fr: 'Un token Ethereum pour le porte-monnaie de 42, chaque récompense validée par plusieurs encadrants.'
		},
		date: '2024-11',
		context: 'school',
		domains: ['blockchain'],
		tech: ['Solidity', 'OpenZeppelin', 'Hardhat', 'JavaScript'],
		links: { repo: gh('42-tokenizer') },
		media: {
			kind: 'video',
			src: 'projects/tokenizer/demo.mp4',
			poster: 'projects/tokenizer/poster.webp',
			phone: 'projects/tokenizer/phone.webp'
		}
	},
	{
		id: 'ft-linear-regression',
		title: 'ft_linear_regression',
		description: {
			en: 'An introduction to machine learning: a linear regression written from scratch, with gradient descent and min–max normalization, predicting a car’s price from its mileage.',
			fr: 'Une introduction au machine learning\u00a0: une régression linéaire écrite de zéro, avec descente de gradient et normalisation min–max, qui prédit le prix d’une voiture selon son kilométrage.'
		},
		summary: {
			en: 'A from-scratch linear regression that predicts a car’s price.',
			fr: 'Régression linéaire écrite de zéro qui prédit le prix d’une voiture.'
		},
		date: '2025-07',
		context: 'school',
		domains: ['ai'],
		tech: ['Python'],
		links: { repo: gh('42-ft_linear_regression') },
		media: {
			kind: 'video',
			src: 'projects/linear-regression/demo.mp4',
			poster: 'projects/linear-regression/poster.webp',
			phone: 'projects/linear-regression/phone.webp'
		}
	},
	{
		id: 'dslr',
		title: 'DSLR',
		description: {
			en: 'Data science × logistic regression, as a Hogwarts sorting hat: statistics recoded by hand, data visualization to pick features, then a one-vs-all logistic regression trained with gradient descent from scratch. Group project.',
			fr: 'Data science × régression logistique, façon Choixpeau de Poudlard\u00a0: statistiques recodées à la main, visualisation des données pour choisir les features, puis une régression logistique one-vs-all entraînée par descente de gradient, écrite de zéro. Projet de groupe.'
		},
		summary: {
			en: 'A hand-coded one-vs-all logistic regression, Hogwarts sorting hat style.',
			fr: 'Régression logistique one-vs-all recodée à la main, façon Choixpeau de Poudlard.'
		},
		date: '2025-08',
		context: 'school',
		domains: ['ai'],
		tech: ['Python', 'Matplotlib'],
		links: { repo: 'https://github.com/Hgeffroy/42_Dslr' },
		media: {
			kind: 'video',
			src: 'projects/dslr/demo.mp4',
			poster: 'projects/dslr/poster.webp',
			phone: 'projects/dslr/phone.webp'
		}
	},
	{
		id: 'leaffliction',
		title: 'Leaffliction',
		description: {
			en: 'Leaf disease classification from photos with a convolutional neural network in PyTorch, with data augmentation to balance the dataset and PlantCV image transformations.',
			fr: 'Classification de maladies des feuilles à partir de photos avec un réseau de neurones convolutif en PyTorch, avec de l’augmentation de données pour équilibrer le dataset et des transformations d’images PlantCV.'
		},
		summary: {
			en: 'Leaf disease detection with a convolutional neural network.',
			fr: 'Détection de maladies des feuilles par un réseau de neurones convolutif.'
		},
		date: '2025-11',
		context: 'school',
		domains: ['ai'],
		tech: ['Python', 'PyTorch', 'PlantCV'],
		links: { repo: gh('42-Leaffliction') },
		media: {
			kind: 'video',
			src: 'projects/leaffliction/demo.mp4',
			poster: 'projects/leaffliction/poster.webp',
			phone: 'projects/leaffliction/phone.webp'
		}
	},
	{
		id: 'libasm',
		title: 'libasm',
		description: {
			en: 'Part of the C standard library rewritten in x86-64 assembly with NASM, callable from C under the System V calling convention. Beyond string functions and syscall wrappers that set errno, it parses numbers in any base, and sorts and filters linked lists through comparison functions written in C.',
			fr: 'Une partie de la bibliothèque standard C réécrite en assembleur x86-64 avec NASM, appelable depuis le C selon la convention System V. Au-delà des fonctions de chaînes et des appels système qui renseignent errno, elle convertit des nombres en toute base, puis trie et filtre des listes chaînées via des fonctions de comparaison écrites en C.'
		},
		summary: {
			en: 'C library functions in x86-64 assembly, up to base conversion and list sorting.',
			fr: "Des fonctions C en assembleur x86-64, jusqu'à la conversion de base et le tri de listes."
		},
		date: '2024-06',
		context: 'school',
		domains: ['low-level'],
		tech: ['x86-64 Assembly', 'NASM', 'C'],
		links: { repo: gh('42-libasm') },
		media: {
			kind: 'video',
			src: 'projects/libasm/demo.mp4',
			poster: 'projects/libasm/poster.webp',
			phone: 'projects/libasm/phone.webp'
		}
	},
	{
		id: 'love-takedown',
		title: 'Love Takedown',
		description: {
			en: 'A 72-hour game jam in Lyon on the random theme “Wrath of the love takedown”, in a team of six. Leaving a nightclub, you book a taxi on your phone and outrun a faceless crowd until it arrives: keep the phone in signal to follow its route, and unleash a Takedown when your adrenaline peaks.',
			fr: 'Une game jam de 72\u00a0h à Lyon sur le thème tiré au sort «\u00a0Wrath of the love takedown\u00a0», en équipe de six. En sortant de boîte de nuit, on commande un taxi sur son téléphone et on fuit une foule sans visage jusqu’à son arrivée\u00a0: il faut garder du réseau pour suivre son trajet, et déclencher un Takedown au pic d’adrénaline.'
		},
		summary: {
			en: 'A 72-hour jam game: outrun a crowd until your taxi arrives.',
			fr: 'Un jeu de game jam en 72\u00a0h\u00a0: semer une foule jusqu’à l’arrivée du taxi.'
		},
		date: '2024-07',
		context: 'hackathon',
		domains: ['games'],
		tech: ['C#', 'Unity'],
		links: {
			repo: 'https://github.com/Mastrum1/Love_Takedown',
			demo: 'https://antoinearzac.itch.io/love-takedown'
		},
		media: {
			kind: 'video',
			src: 'projects/love-takedown/demo.mp4',
			poster: 'projects/love-takedown/poster.webp',
			phone: 'projects/love-takedown/phone.webp'
		}
	},
	{
		id: 'so-long',
		title: 'So Long',
		description: {
			en: 'A 2D game built in C on top of the MiniLibX, a bare-bones graphics library: real-time game loop, sprite animations, enemies, and walls that tile themselves based on their neighbours. Before each game, the map is validated, down to checking that it can be completed.',
			fr: "Un jeu 2D développé en C sur la MiniLibX, une bibliothèque graphique minimaliste : boucle de jeu en temps réel, sprites animés, ennemis et murs qui s'ajustent automatiquement à leurs voisins. Avant chaque partie, la carte est validée, jusqu'à vérifier qu'elle est bien faisable."
		},
		summary: {
			en: 'A top-down 2D game in C with the MiniLibX, styled like Pokémon Mystery Dungeon.',
			fr: 'Un jeu 2D en vue de dessus en C avec la MiniLibX, façon Pokémon Donjon Mystère.'
		},
		date: '2023-05',
		context: 'school',
		domains: ['games', 'low-level'],
		tech: ['C', 'MiniLibX'],
		links: { repo: gh('so_long') },
		media: {
			kind: 'video',
			src: 'projects/so_long/demo.mp4',
			poster: 'projects/so_long/poster.webp',
			phone: 'projects/so_long/phone.webp'
		}
	},
	{
		id: 'cub3d',
		title: 'Cub3d',
		description: {
			en: 'A first-person 3D maze in the spirit of Wolfenstein 3D or Doom, built as a team in C on top of the MiniLibX, a bare-bones graphics library. The 3D view is drawn with raycasting: one ray per column of the screen, with a different texture for each side. Movement is smooth, and the map is parsed and validated before each game.',
			fr: "Un labyrinthe 3D à la première personne dans l'esprit de Wolfenstein 3D ou Doom, développé en équipe en C sur la MiniLibX, une bibliothèque graphique minimaliste. La vue 3D est dessinée par raycasting : un rayon par colonne d'écran, une texture par face de mur. Les déplacements sont fluides, et la carte est validée avant chaque partie."
		},
		summary: {
			en: 'A first-person 3D maze in C, drawn with raycasting like Wolfenstein 3D or Doom.',
			fr: 'Un labyrinthe 3D à la première personne en C, dessiné en raycasting comme Wolfenstein 3D ou Doom.'
		},
		date: '2024-04',
		context: 'school',
		domains: ['games', 'low-level'],
		tech: ['C', 'MiniLibX'],
		links: { repo: gh('42-cub3d') },
		media: {
			kind: 'video',
			src: 'projects/cub3d/demo.mp4',
			poster: 'projects/cub3d/poster.webp',
			phone: 'projects/cub3d/phone.webp'
		}
	},
	{
		id: 'minishell',
		title: 'Minishell',
		description: {
			en: "Our own shell in C, a lightweight version of Bash, the command interpreter of Linux and macOS. It handles quotes, variables, reading from and writing to files, and chains commands so that one's output feeds the next, all while matching Bash's behaviour down to the edge cases.",
			fr: "Notre propre shell en C, une version allégée de Bash, l'interpréteur de commandes de Linux et macOS. Il gère les guillemets, les variables, la lecture et l'écriture dans des fichiers, et enchaîne les commandes pour que le résultat de l'une alimente la suivante, en reproduisant le comportement de Bash jusque dans les cas limites."
		},
		summary: {
			en: 'Our own version of Bash in C, the program that runs the commands typed in a terminal.',
			fr: 'Notre propre version de Bash en C, le programme qui exécute les commandes tapées dans un terminal.'
		},
		date: '2023-10',
		context: 'school',
		domains: ['low-level'],
		tech: ['C', 'bash'],
		links: { repo: 'https://github.com/Edwardhug/minishell' },
		media: {
			kind: 'video',
			src: 'projects/minishell/demo.mp4',
			poster: 'projects/minishell/poster.webp',
			phone: 'projects/minishell/phone.webp'
		}
	},
	{
		id: 'ft-irc',
		title: 'ft_irc',
		description: {
			en: 'An IRC server in C++98, built as a team. IRC is one of the oldest chat protocols, where users meet in channels. Ours handles many clients at once and works with real ones like irssi or HexChat: private messages, channel operators, topics, invite-only or password-protected channels.',
			fr: 'Un serveur IRC en C++98, développé en binôme. IRC est l’un des plus anciens protocoles de messagerie, où l’on discute dans des salons. Le nôtre gère plusieurs clients à la fois et fonctionne avec de vrais clients comme irssi ou HexChat : messages privés, opérateurs, sujets, salons sur invitation ou protégés par mot de passe.'
		},
		summary: {
			en: 'An IRC server in C++98 that real clients like irssi or HexChat can connect to.',
			fr: 'Un serveur IRC en C++98 compatible avec de vrais clients comme irssi ou HexChat.'
		},
		date: '2024-05',
		context: 'school',
		domains: ['low-level'],
		tech: ['C++', 'sockets', 'poll()'],
		links: { repo: 'https://github.com/MarcelCerdan/ft_irc' },
		media: {
			kind: 'video',
			src: 'projects/irc/demo.mp4',
			poster: 'projects/irc/poster.webp',
			phone: 'projects/irc/phone.webp'
		}
	},
	{
		id: 'philosophers',
		title: 'Philosophers',
		description: {
			en: 'The dining philosophers problem in C: philosophers sit around a table, each needing two shared forks to eat, and must not starve. Each one is a thread and each fork a mutex, with no deadlocks or data races, and any death reported within 10 ms.',
			fr: 'Le problème du dîner des philosophes en C\u00a0: des philosophes autour d’une table doivent prendre deux fourchettes partagées pour manger, sans mourir de faim. Chacun est un thread et chaque fourchette un mutex, sans interblocage ni accès concurrent, et toute mort est signalée en moins de 10 ms.'
		},
		summary: {
			en: 'The dining philosophers problem in C, with threads and mutexes.',
			fr: 'Le problème du dîner des philosophes en C, avec threads et mutex.'
		},
		date: '2023-12',
		context: 'school',
		domains: ['low-level'],
		tech: ['C', 'threads'],
		links: { repo: gh('42-Philosophers') },
		media: {
			kind: 'video',
			src: 'projects/philosophers/demo.mp4',
			poster: 'projects/philosophers/poster.webp',
			phone: 'projects/philosophers/phone.webp'
		}
	},
	{
		id: 'red-tetris',
		title: 'Red Tetris',
		description: {
			en: 'An online multiplayer Tetris that runs in the browser, built as a team. The game runs on the server, which keeps every screen in sync in real time. Clearing lines send a penalty to your opponents, you can see their boards filling up, and the last player standing wins. Both the client and the server are covered by tests.',
			fr: 'Un Tetris multijoueur en ligne qui se joue dans le navigateur, développé en équipe. La partie tourne sur le serveur, qui synchronise tous les écrans en temps réel. Chaque ligne complétée envoie des pénalités aux adversaires, on voit leur plateau se remplir, et le dernier joueur en lice gagne. Le client comme le serveur sont couverts par des tests.'
		},
		summary: {
			en: 'An online multiplayer Tetris in the browser, synced in real time.',
			fr: 'Un Tetris multijoueur en ligne dans le navigateur, synchronisé en temps réel.'
		},
		date: '2026-09',
		context: 'school',
		domains: ['web', 'games'],
		tech: ['TypeScript', 'Svelte', 'Fastify', 'socket.io', 'Tailwind CSS', 'Vitest'],
		links: { repo: gh('42-red-tetris') },
		media: {
			kind: 'video',
			src: 'projects/red-tetris/demo.mp4',
			poster: 'projects/red-tetris/poster.webp',
			phone: 'projects/red-tetris/phone.webp'
		}
	},
	{
		id: 'batontv',
		title: 'BatonTV',
		description: {
			en: 'A self-hosted media server at home: 16 Docker Compose services for streaming, library automation and HTTPS through a reverse proxy. The download client can only reach the internet through a WireGuard VPN, which acts as a kill switch, and a small script keeps its port in sync with the VPN. Video transcoding runs on the GPU.',
			fr: "Un serveur multimédia auto-hébergé chez moi : 16 services Docker Compose pour le streaming, l'automatisation de la bibliothèque et le HTTPS via un reverse proxy. Le client de téléchargement ne sort que par un VPN WireGuard, qui sert de kill switch, et un petit script synchronise son port avec le VPN. Le transcodage vidéo passe par le GPU."
		},
		summary: {
			en: 'A self-hosted media server: 16 Docker services, VPN-only downloads and GPU transcoding.',
			fr: 'Un serveur multimédia auto-hébergé : 16 services Docker, VPN obligatoire et transcodage GPU.'
		},
		date: '2025-01',
		context: 'personal',
		domains: ['devops'],
		tech: ['Docker Compose', 'WireGuard', 'Nginx', 'Linux', 'Shell', 'PostgreSQL'],
		links: { repo: gh('batontv') },
		media: {
			kind: 'video',
			src: 'projects/batontv/demo.mp4',
			poster: 'projects/batontv/poster.webp',
			phone: 'projects/batontv/phone.webp'
		}
	}
]);

/** What the site shows. */
export const PROJECTS = visibleProjects(ALL_PROJECTS);
