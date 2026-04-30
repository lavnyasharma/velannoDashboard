import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableBody from '@mui/material/TableBody';
import CardHeader from '@mui/material/CardHeader';

import { fCurrency } from 'src/utils/format-number';

import { Label } from 'src/components/label';
import { FlagIcon } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { TableHeadCustom } from 'src/components/table';

// ----------------------------------------------------------------------

export function EcommerceBestSalesman({ title, subheader, tableData, headLabel, ...other }) {
  return (
    <Card {...other}>
      <CardHeader title={title} subheader={subheader} sx={{ mb: 3 }} />

      <Scrollbar sx={{ minHeight: 422 }}>
        <Table sx={{ minWidth: 640 }}>
          <TableHeadCustom headLabel={headLabel} />

          <TableBody>
            {tableData.map((row) => (
              <RowItem key={row.id} row={row} />
            ))}
          </TableBody>
        </Table>
      </Scrollbar>
    </Card>
  );
}

// ----------------------------------------------------------------------

function RowItem({ row }) {
  return (
    <TableRow>
      <TableCell>{row.grievanceId}</TableCell>

      <TableCell>{row.subject}</TableCell>

      <TableCell>
        <Label
          variant="soft"
          color={
            (row.status === 'Disposed' && 'success') ||
            (row.status === 'Closed' && 'error') ||
            (row.status === 'In-Progress' && 'info') ||
            'warning'
          }
        >
          {row.status}
        </Label>
      </TableCell>

      <TableCell align="center">{row.date}</TableCell>

      <TableCell align="right">
        <Button size="small" color="inherit">
          View
        </Button>
      </TableCell>
    </TableRow>
  );
}
