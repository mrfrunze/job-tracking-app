import EditJobForm from '@/components/EditJobForm';
import { getSingleJobAction } from '@/utils/actions';

import {
    dehydrate,
    HydrationBoundary,
    QueryClient,
} from '@tanstack/react-query';

export const dynamic = 'force-dynamic';

async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  console.log("Params received:", params);
  const queryClient = new QueryClient();
  
  try {
    await queryClient.prefetchQuery({
      queryKey: ['job', resolvedParams.id],
      queryFn: () => getSingleJobAction(resolvedParams.id),
    });
  } catch (error) {
    // Handle errors during prefetch (e.g., no user during build)
    console.error('Error prefetching job:', error);
  }
  
    return (
      <HydrationBoundary state={dehydrate(queryClient)}>
        <EditJobForm jobId={resolvedParams.id} />
      </HydrationBoundary>
    );
}

export default JobDetailPage;