import ChartsContainer from '@/components/ChartsContainer';
import StatsContainer from '@/components/StatsContainer';
import { getChartsDataAction, getStatsAction } from '@/utils/actions';
import {
    dehydrate,
    HydrationBoundary,
    QueryClient,
} from '@tanstack/react-query';

export const dynamic = 'force-dynamic';

async function StatsPage() {
  // const charts = await getChartsDataAction()
  // console.log(charts);
  
    const queryClient = new QueryClient();
  
    try {
      await queryClient.prefetchQuery({
        queryKey: ['stats'],
        queryFn: () => getStatsAction(),
      });
      await queryClient.prefetchQuery({
        queryKey: ['charts'],
        queryFn: () => getChartsDataAction(),
      });
    } catch (error) {
      // Handle errors during prefetch (e.g., no user during build)
      console.error('Error prefetching stats:', error);
    }
    
    return (
      <HydrationBoundary state={dehydrate(queryClient)}>
        <StatsContainer />
        <ChartsContainer />
      </HydrationBoundary>
    );
}

export default StatsPage;
