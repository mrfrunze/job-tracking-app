import EditJobForm from '@/components/EditJobForm';

export const dynamic = 'force-dynamic';

async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  
  return (
    <EditJobForm jobId={resolvedParams.id} />
  );
}

export default JobDetailPage;