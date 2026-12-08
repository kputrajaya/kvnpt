import { GAMES, GAMES_DESCRIPTION, SITE_NAME, SITE_URL } from '../utils/constants';
import { getBreadcrumb } from '../utils/seo';
import BackButton from '../components/back_button';
import Seo from '../components/seo';

export default function Games() {
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `Games — ${SITE_NAME}`,
      url: `${SITE_URL}/games`,
      description: GAMES_DESCRIPTION,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: GAMES.map((game, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: game.name,
        url: game.url,
      })),
    },
    getBreadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Games', path: '/games' },
    ]),
  ];

  return (
    <>
      <Seo title="Games" description={GAMES_DESCRIPTION} path="/games" jsonLd={structuredData} />

      <BackButton href="/" />
      <h1 className="mb-2 text-2xl font-semibold">Games</h1>
      <p className="text-scheme-third mb-8 text-sm">{GAMES_DESCRIPTION}</p>

      <div className="flex flex-col gap-2">
        {GAMES.map((game) => (
          <a
            className="kvn-card kvn-card-small group flex items-center gap-3"
            href={game.url}
            target="_blank"
            rel="noreferrer"
            key={game.url}
          >
            <span aria-hidden="true" className="w-6 shrink-0 text-center text-xl leading-none">
              {game.emoji}
            </span>
            <span className="min-w-0 truncate font-semibold">{game.name}</span>
            <span className="text-scheme-third ml-auto shrink-0 text-xs">{game.players}</span>
            <span className="text-scheme-third shrink-0 text-xs transition-transform group-hover:translate-x-0.5">
              &rarr;
            </span>
          </a>
        ))}
      </div>
    </>
  );
}
