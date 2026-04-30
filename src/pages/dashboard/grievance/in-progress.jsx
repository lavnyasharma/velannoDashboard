import { Helmet } from 'react-helmet-async';
import { CONFIG } from 'src/config-global';
import { GrievanceInProgressView } from 'src/sections/grievance/view';

const metadata = { title: `In-Progress Grievances - ${CONFIG.appName}` };

export default function GrievanceInProgressPage() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <GrievanceInProgressView />
    </>
  );
}
