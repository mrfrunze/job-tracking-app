import JobsList from '@/components/JobsList';
import SearchForm from '@/components/SearchForm';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { getAllJobsAction } from '@/utils/actions';

export const dynamic = 'force-dynamic';

async function AllJobsPage() {
    const queryClient = new QueryClient();
  
    try {
      await queryClient.prefetchQuery({
        queryKey: ['jobs', '', 'all', 1],
        queryFn: () => getAllJobsAction({}),
      });
    } catch (error) {
      // Handle errors during prefetch (e.g., no user during build)
      console.error('Error prefetching jobs:', error);
    }
    
    return (
      <HydrationBoundary state={dehydrate(queryClient)}>
        <SearchForm />
        <JobsList />
      </HydrationBoundary>
    );
}
  
export default AllJobsPage;
  