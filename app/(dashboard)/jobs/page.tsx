import JobsList from '@/components/JobsList';
import SearchForm from '@/components/SearchForm';

export const dynamic = 'force-dynamic';

function AllJobsPage() {
    return (
      <>
        <SearchForm />
        <JobsList />
      </>
    );
}
  
export default AllJobsPage;
  