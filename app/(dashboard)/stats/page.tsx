import ChartsContainer from '@/components/ChartsContainer';
import StatsContainer from '@/components/StatsContainer';

export const dynamic = 'force-dynamic';

function StatsPage() {
    return (
      <>
        <StatsContainer />
        <ChartsContainer />
      </>
    );
}

export default StatsPage;
