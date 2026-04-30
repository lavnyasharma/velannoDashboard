import useSWR from 'swr';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { fetcher, endpoints } from 'src/utils/axios';
import { DashboardContent } from 'src/layouts/dashboard';
import { MotivationIllustration } from 'src/assets/illustrations';

import { EcommerceWelcome } from '../ecommerce-welcome';
import { EcommerceYearlySales } from '../ecommerce-yearly-sales';
import { EcommerceBestSalesman } from '../ecommerce-best-salesman';
import { EcommerceSaleByGender } from '../ecommerce-sale-by-gender';
import { EcommerceWidgetSummary } from '../ecommerce-widget-summary';

// ----------------------------------------------------------------------

export function OverviewEcommerceView() {
  const router = useRouter();
  const theme = useTheme();

  const { data } = useSWR(endpoints.grievance.assigned, fetcher);

  const stats = data || {
    totalGrievances: 0,
    inProcess: 0,
    disposed: 0,
    Closed: 0,
    notification: 0,
    draft: 0,
  };

  const WIDGETS = [
    {
      title: 'Total Grievances',
      total: stats.totalGrievances,
      color: theme.vars.palette.primary.main,
    },
    {
      title: 'In Progress',
      total: stats.inProcess,
      color: theme.vars.palette.info.main,
    },
    {
      title: 'Lodged',
      total: stats.draft || 0,
      color: theme.vars.palette.warning.main,
    },
    {
      title: 'Closed',
      total: stats.Closed,
      color: theme.vars.palette.error.main,
    },
    {
      title: 'Feedback',
      total: stats.notification || 0,
      color: theme.vars.palette.secondary.main,
    },
    {
      title: 'Disposed',
      total: stats.disposed,
      color: theme.vars.palette.success.main,
    },
  ];

  const MOCK_TABLE_DATA = [
    { id: '1', grievanceId: 'GRV-00124', subject: 'Water Supply Issue in Sector 4', status: 'In-Progress', date: '2023-10-12' },
    { id: '2', grievanceId: 'GRV-00125', subject: 'Road Repair Needed', status: 'Pending', date: '2023-10-14' },
    { id: '3', grievanceId: 'GRV-00126', subject: 'Delay in Slum Rehabilitation', status: 'Closed', date: '2023-10-15' },
    { id: '4', grievanceId: 'GRV-00127', subject: 'Electricity Fluctuation', status: 'Disposed', date: '2023-10-16' },
  ];

  return (
    <DashboardContent maxWidth="xl">
      <Grid container spacing={3}>
        <Grid xs={12} md={8}>
          <EcommerceWelcome
            title="SRA Grievance Dashboard"
            description={`Welcome back! You have ${stats.totalGrievances} grievances in total. There are ${stats.inProcess} currently in process. Let's get to work!`}
            img={<MotivationIllustration />}
            action={
              <Button variant="contained" color="primary" onClick={() => router.push(paths.dashboard.root)}>
                View Reports
              </Button>
            }
          />
        </Grid>

        <Grid xs={12} md={4}>
          <EcommerceSaleByGender
            title="Grievance Breakdown"
            total={stats.totalGrievances || 155}
            chart={{
              series: [
                { label: 'Technical', value: 44 },
                { label: 'Rehabilitation', value: 55 },
                { label: 'General', value: 13 },
              ],
            }}
          />
        </Grid>

        {WIDGETS.map((widget, index) => (
          <Grid key={index} xs={12} sm={6} md={4}>
            <EcommerceWidgetSummary
              title={widget.title}
              total={widget.total}
              percent={0}
              chart={{
                colors: [widget.color],
                series: [5, 18, 12, 51, 68, 11, 39, 37, 27, 20],
              }}
            />
          </Grid>
        ))}

        <Grid xs={12} md={12}>
          <EcommerceYearlySales
            title="Grievance Trends"
            subheader="(+15%) more than last year"
            chart={{
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
              series: [
                {
                  name: '2023',
                  data: [
                    {
                      name: 'Lodged',
                      data: [120, 141, 135, 151, 149, 162, 169, 191, 148],
                    },
                    {
                      name: 'Resolved',
                      data: [110, 134, 113, 156, 177, 188, 199, 177, 145],
                    },
                  ],
                },
              ],
            }}
          />
        </Grid>

        <Grid xs={12} md={12}>
          <EcommerceBestSalesman
            title="Recent Assigned Grievances"
            tableData={MOCK_TABLE_DATA}
            headLabel={[
              { id: 'id', label: 'Grievance ID' },
              { id: 'subject', label: 'Subject' },
              { id: 'status', label: 'Status' },
              { id: 'date', label: 'Date', align: 'center' },
              { id: '' },
            ]}
          />
        </Grid>
      </Grid>
    </DashboardContent>
  );
}
