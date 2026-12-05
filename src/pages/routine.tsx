import Head from 'next/head';
import Link from 'next/link';
import RoutineGeneratorComponent from '../components/RoutineGenerator';

export default function RoutinePage() {
  return (
    <>
      <Head>
        <title>Daily Ritual — Aurora</title>
        <meta name="description" content="Your daily Aurora ritual: underwear color, mood, energy, affirmation and challenge." />
      </Head>
      <main style={{ padding: 32, maxWidth: 880, margin: '0 auto' }}>
        <p style={{ marginBottom: 16 }}>
          <Link href="/">
            <a style={{ color: '#a78bfa', textDecoration: 'none' }}>&larr; Back to Aurora</a>
          </Link>
        </p>
        <RoutineGeneratorComponent />
      </main>
    </>
  );
}
