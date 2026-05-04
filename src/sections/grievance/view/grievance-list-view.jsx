import { useState, useCallback, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import useSWR, { mutate } from 'swr';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import TableBody from '@mui/material/TableBody';
import { useTheme } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';
import { fetcher, endpoints } from 'src/utils/axios';
import { useSetState } from 'src/hooks/use-set-state';
import { useBoolean } from 'src/hooks/use-boolean';

import { CONFIG } from 'src/config-global';
import { DashboardContent } from 'src/layouts/dashboard';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import {
  useTable,
  emptyRows,
  TableNoData,
  getComparator,
  TableEmptyRows,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import { 
  changeGrievanceStatus, 
  forwardGrievance, 
  closeGrievance, 
  getAIAssistance 
} from 'src/utils/api';

import { AnalyticsWidgetSummary } from '../../overview/analytics/analytics-widget-summary';
import { GrievanceTableRow } from '../grievance-table-row';
import { GrievanceTableToolbar } from '../grievance-table-toolbar';
import { GrievanceDetailsDialog } from '../grievance-details-dialog';
import { GrievanceAssignDialog } from '../grievance-assign-dialog';
import { GrievanceCloseDialog } from '../grievance-close-dialog';
import { GrievanceAIInsightsDialog } from '../grievance-ai-insights-dialog';
import { GrievanceLodgeDialog } from '../grievance-lodge-dialog';

// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'grievanceId', label: 'Grievance ID', width: 180 },
  { id: 'departmentName', label: 'Department / Category', width: 240 },
  { id: 'district', label: 'Location', width: 180 },
  { id: 'status', label: 'Status', width: 120 },
  { id: 'priority_score', label: 'Priority', width: 100, align: 'center' },
  { id: 'actions', label: 'Actions', width: 140, align: 'right' },
];

// ----------------------------------------------------------------------

export function GrievanceListView({ status = 'Pending' }) {
  const theme = useTheme();
  const table = useTable();
  const params = useParams();

  const [currentStatus, setCurrentStatus] = useState(status);

  useEffect(() => {
    setCurrentStatus(status);
  }, [status]);

  const detailsOpen = useBoolean();
  const assignOpen = useBoolean();
  const closeOpen = useBoolean();
  const aiInsightsOpen = useBoolean();
  const lodgeOpen = useBoolean();
  
  const [selectedGrievance, setSelectedGrievance] = useState(null);
  const [aiInsights, setAiInsights] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const getEndpoint = useCallback(() => {
    switch (currentStatus) {
      case 'In-Progress':
        return endpoints.grievance.inProgress;
      case 'Disposed':
        return endpoints.grievance.disposed;
      case 'Closed':
        return endpoints.grievance.closed;
      case 'Lodged':
        return endpoints.grievance.lodged;
      default:
        return endpoints.grievance.pending;
    }
  }, [currentStatus]);

  const { data, isLoading, mutate: refreshData } = useSWR(getEndpoint(), fetcher);

  const stats = data || {
    totalGrievances: 0,
    inProcess: 0,
    disposed: 0,
    draft: 0,
    Closed: 0,
    notification: 0,
    tableData: [],
  };

  const [tableData, setTableData] = useState([]);

  useEffect(() => {
    if (data?.tableData) {
      setTableData(data.tableData);
    }
  }, [data]);

  const filters = useSetState({ name: '' });

  const dataFiltered = applyFilter({
    inputData: tableData,
    comparator: getComparator(table.order, table.orderBy),
    filters: filters.state,
  });

  const canReset = !!filters.state.name;
  const notFound = (!dataFiltered.length && canReset) || (!isLoading && !dataFiltered.length);

  const handleAIInsights = useCallback(async (row) => {
    setSelectedGrievance(row);
    aiInsightsOpen.onTrue();
    setAiLoading(true);
    try {
      const response = await getAIAssistance(row.grievanceId);
      setAiInsights(response.data);
    } catch (error) {
      console.error(error);
      toast.error('Failed to get AI insights');
    } finally {
      setAiLoading(false);
    }
  }, [aiInsightsOpen]);

  const handleAcceptGrievance = useCallback(async (row) => {
    try {
      await changeGrievanceStatus({ 
        grievanceId: row.grievanceId, 
        status: 'In-Progress' 
      });
      toast.success('Grievance accepted successfully!');
      refreshData();
    } catch (error) {
      console.error(error);
      toast.error('Failed to accept grievance');
    }
  }, [refreshData]);

  const handleViewGrievance = useCallback(async (row) => {
    setSelectedGrievance(row);
    detailsOpen.onTrue();
    
    if (row.status === 'Pending' || row.status === 'Applied For Appeal') {
      try {
        await changeGrievanceStatus({ 
          grievanceId: row.grievanceId, 
          status: 'In-Progress' 
        });
        refreshData();
      } catch (error) {
        console.error('Failed to update status on view', error);
      }
    }
  }, [detailsOpen, refreshData]);

  const handleAssignGrievance = useCallback((row) => {
    setSelectedGrievance(row);
    assignOpen.onTrue();
  }, [assignOpen]);

  const handleConfirmAssign = useCallback(async (officer, remark) => {
    try {
      await forwardGrievance({
        grievanceId: selectedGrievance.grievanceId,
        assignedTo: officer.userId,
        remarks: remark
      });
      toast.success(`Grievance assigned to ${officer.name}`);
      refreshData();
    } catch (error) {
      console.error(error);
      toast.error('Failed to assign grievance');
    }
  }, [selectedGrievance, refreshData]);

  const handleCloseGrievance = useCallback((row) => {
    setSelectedGrievance(row);
    closeOpen.onTrue();
  }, [closeOpen]);

  const handleDisposeGrievance = useCallback(async (row) => {
    try {
      await changeGrievanceStatus({ 
        grievanceId: row.grievanceId, 
        status: 'Disposed' 
      });
      toast.success('Grievance disposed successfully!');
      refreshData();
    } catch (error) {
      console.error(error);
      toast.error('Failed to dispose grievance');
    }
  }, [refreshData]);

  const handleConfirmClose = useCallback(async (closeData) => {
    try {
      await closeGrievance(closeData);
      toast.success('Grievance closed successfully!');
      refreshData();
    } catch (error) {
      console.error(error);
      toast.error('Failed to close grievance');
      throw error;
    }
  }, [refreshData]);

  const WIDGETS = [
    {
      title: 'Pending',
      total: stats.totalGrievances,
      icon: <Iconify icon="solar:bag-check-bold-duotone" width={32} />,
      color: 'primary',
      onClick: () => setCurrentStatus('Pending'),
      active: currentStatus === 'Pending',
    },
    {
      title: 'In Progress',
      total: stats.inProcess,
      icon: <Iconify icon="solar:user-bold-duotone" width={32} />,
      color: 'info',
      onClick: () => setCurrentStatus('In-Progress'),
      active: currentStatus === 'In-Progress',
    },
    {
      title: 'Disposed',
      total: stats.disposed,
      icon: <Iconify icon="solar:cart-large-bold-duotone" width={32} />,
      color: 'success',
      onClick: () => setCurrentStatus('Disposed'),
      active: currentStatus === 'Disposed',
    },
    {
      title: 'Closed',
      total: stats.Closed,
      icon: <Iconify icon="solar:mailbox-bold-duotone" width={32} />,
      color: 'error',
      onClick: () => setCurrentStatus('Closed'),
      active: currentStatus === 'Closed',
    },
  ];

  return (
    <>
      <DashboardContent>
        <CustomBreadcrumbs
          heading={`${currentStatus} Grievances`}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Grievances', href: paths.dashboard.grievance.pending },
            { name: currentStatus },
          ]}
          action={
            currentStatus === 'Lodged' && (
              <Button
                variant="contained"
                onClick={lodgeOpen.onTrue}
                startIcon={<Iconify icon="mingcute:add-line" />}
              >
                Lodge Grievance
              </Button>
            )
          }
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <Card>
          <GrievanceTableToolbar filters={filters} onResetPage={table.onResetPage} />

          <Box sx={{ position: 'relative' }}>
            <TableSelectedAction
              dense={table.dense}
              numSelected={table.selected.length}
              rowCount={dataFiltered.length}
              onSelectAllRows={(checked) =>
                table.onSelectAllRows(
                  checked,
                  dataFiltered.map((row) => row.grievanceId)
                )
              }
            />

            <Scrollbar>
              <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 960 }}>
                <TableHeadCustom
                  order={table.order}
                  orderBy={table.orderBy}
                  headLabel={TABLE_HEAD}
                  rowCount={dataFiltered.length}
                  numSelected={table.selected.length}
                  onSort={table.onSort}
                  onSelectAllRows={(checked) =>
                    table.onSelectAllRows(
                      checked,
                      dataFiltered.map((row) => row.grievanceId)
                    )
                  }
                />

                <TableBody>
                  {dataFiltered
                    .slice(
                      table.page * table.rowsPerPage,
                      table.page * table.rowsPerPage + table.rowsPerPage
                    )
                    .map((row) => (
                      <GrievanceTableRow
                        key={row.grievanceId}
                        row={row}
                        selected={table.selected.includes(row.grievanceId)}
                        onSelectRow={() => table.onSelectRow(row.grievanceId)}
                        onViewRow={() => handleViewGrievance(row)}
                        onAcceptRow={() => handleAcceptGrievance(row)}
                        onAssignRow={() => handleAssignGrievance(row)}
                        onCloseRow={() => handleCloseGrievance(row)}
                        onDisposeRow={() => handleDisposeGrievance(row)}
                        onAIInsights={() => handleAIInsights(row)}
                        currentStatus={currentStatus}
                      />
                    ))}

                  <TableEmptyRows
                    height={table.dense ? 56 : 56 + 20}
                    emptyRows={emptyRows(table.page, table.rowsPerPage, dataFiltered.length)}
                  />

                  <TableNoData notFound={notFound} />
                </TableBody>
              </Table>
            </Scrollbar>
          </Box>

          <TablePaginationCustom
            page={table.page}
            dense={table.dense}
            count={dataFiltered.length}
            rowsPerPage={table.rowsPerPage}
            onPageChange={table.onChangePage}
            onChangeDense={table.onChangeDense}
            onRowsPerPageChange={table.onChangeRowsPerPage}
          />
        </Card>
      </DashboardContent>

      <GrievanceDetailsDialog
        open={detailsOpen.value}
        onClose={detailsOpen.onFalse}
        grievance={selectedGrievance}
      />

      <GrievanceAssignDialog
        open={assignOpen.value}
        onClose={assignOpen.onFalse}
        onAssign={handleConfirmAssign}
        grievanceId={selectedGrievance?.grievanceId}
      />

      <GrievanceCloseDialog
        open={closeOpen.value}
        onClose={closeOpen.onFalse}
        onCloseGrievance={handleConfirmClose}
        grievanceId={selectedGrievance?.grievanceId}
      />

      <GrievanceAIInsightsDialog
        open={aiInsightsOpen.value}
        onClose={aiInsightsOpen.onFalse}
        insights={aiInsights}
        loading={aiLoading}
        grievanceId={selectedGrievance?.grievanceId}
        priorityScore={selectedGrievance?.priority_score}
      />

      <GrievanceLodgeDialog
        open={lodgeOpen.value}
        onClose={() => {
          lodgeOpen.onFalse();
          refreshData();
        }}
      />
    </>
  );
}

function applyFilter({ inputData, comparator, filters }) {
  const { name } = filters;

  const stabilizedThis = inputData.map((el, index) => [el, index]);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  inputData = stabilizedThis.map((el) => el[0]);

  if (name) {
    inputData = inputData.filter(
      (item) =>
        item.grievanceId.toLowerCase().indexOf(name.toLowerCase()) !== -1 ||
        item.departmentName?.toLowerCase().indexOf(name.toLowerCase()) !== -1
    );
  }

  return inputData;
}
