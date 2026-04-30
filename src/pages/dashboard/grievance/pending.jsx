import { Helmet } from 'react-helmet-async';
import { CONFIG } from 'src/config-global';
import { GrievancePendingView } from 'src/sections/grievance/view';

const metadata = { title: `Pending Grievances - ${CONFIG.appName}` };

export default function GrievancePendingPage() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <GrievancePendingView />
    </>
  );
}
