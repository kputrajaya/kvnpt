import Head from 'next/head';

import { GAMES, GAMES_DESCRIPTION, SITE_TITLE } from '../utils/constants';
import BackButton from '../components/back_button';

export default function Games() {
  return (
    <>
      <Head>
        <title>{`Games - ${SITE_TITLE}`}</title>
        <meta name="description" content={GAMES_DESCRIPTION} />
      </Head>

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
