import { Helmet } from 'react-helmet-async';
import { CONFIG } from 'src/config-global';
import { GrievanceDisposedView } from 'src/sections/grievance/view';

const metadata = { title: `Disposed Grievances - ${CONFIG.appName}` };

export default function GrievanceDisposedPage() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <GrievanceDisposedView />
    </>
  );
}
