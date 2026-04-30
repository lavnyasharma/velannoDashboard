import { Helmet } from 'react-helmet-async';
import { CONFIG } from 'src/config-global';
import { GrievanceLodgedView } from 'src/sections/grievance/view';

const metadata = { title: `Lodged Grievances - ${CONFIG.appName}` };

export default function GrievanceLodgedPage() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <GrievanceLodgedView />
    </>
  );
}
