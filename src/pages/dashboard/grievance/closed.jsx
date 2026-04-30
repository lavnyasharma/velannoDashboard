import { Helmet } from 'react-helmet-async';
import { CONFIG } from 'src/config-global';
import { GrievanceClosedView } from 'src/sections/grievance/view';

const metadata = { title: `Closed Grievances - ${CONFIG.appName}` };

export default function GrievanceClosedPage() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <GrievanceClosedView />
    </>
  );
}
