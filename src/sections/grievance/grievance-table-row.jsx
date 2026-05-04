import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';

import { useBoolean } from 'src/hooks/use-boolean';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { usePopover, CustomPopover } from 'src/components/custom-popover';

import { GRIEVANCE_ACTIONS } from './config-grievance';

// ----------------------------------------------------------------------

export function GrievanceTableRow({ 
  row, 
  selected, 
  onViewRow, 
  onAcceptRow, 
  onAssignRow, 
  onSelectRow,
  onCloseRow,
  onDisposeRow,
  onAIInsights,
  currentStatus
}) {
  const popover = usePopover();

  const statusToUse = currentStatus || row.status;

  const actions = 
    GRIEVANCE_ACTIONS[statusToUse] || 
    GRIEVANCE_ACTIONS[Object.keys(GRIEVANCE_ACTIONS).find(key => key.toLowerCase() === statusToUse?.toLowerCase())] ||
    {
      canAccept: false,
      canView: true,
      canAssign: false,
      canClose: false,
      canDispose: false,
      canAIInsights: false,
    };

  const activeActions = Object.entries(actions).filter(([key, value]) => value === true);

  return (
    <>
      <TableRow hover selected={selected} aria-checked={selected} tabIndex={-1}>
        <TableCell padding="checkbox">
          <Checkbox id={row.grievanceId} checked={selected} onClick={onSelectRow} />
        </TableCell>

        <TableCell>
          <Stack spacing={1} direction="column">
            <Link color="inherit" onClick={onViewRow} sx={{ cursor: 'pointer', typography: 'subtitle2' }}>
              {row.grievanceId}
            </Link>
            <Box component="span" sx={{ color: 'text.disabled', typography: 'caption' }}>
              {row.lodgingDate}
            </Box>
          </Stack>
        </TableCell>

        <TableCell>
          <Stack sx={{ typography: 'body2', flex: '1 1 auto', alignItems: 'flex-start' }}>
            <Box component="span">{row.departmentName}</Box>
            <Box component="span" sx={{ color: 'text.disabled', typography: 'caption' }}>
              {row.category} / {row.subCategory}
            </Box>
          </Stack>
        </TableCell>

        <TableCell>
          <Stack sx={{ typography: 'body2', flex: '1 1 auto', alignItems: 'flex-start' }}>
            <Box component="span">{row.district}</Box>
            <Box component="span" sx={{ color: 'text.disabled', typography: 'caption' }}>
              {row.state}
            </Box>
          </Stack>
        </TableCell>

        <TableCell>
          <Label
            variant="soft"
            color={
              (row.status === 'Disposed' && 'success') ||
              (row.status === 'Closed' && 'error') ||
              (row.status === 'In-Progress' && 'info') ||
              (row.status === 'Pending' && 'warning') ||
              (row.status === 'Lodged' && 'secondary') ||
              'default'
            }
          >
            {row.status}
          </Label>
        </TableCell>

        <TableCell align="center">
          <Label
            variant="filled"
            color={
              (Number(row.priority_score) >= 7 && 'error') ||
              (Number(row.priority_score) >= 4 && 'warning') ||
              'success'
            }
          >
            {row.priority_score}
          </Label>
        </TableCell>

        <TableCell align="right" sx={{ px: 1 }}>
          {activeActions.length === 1 ? (
            <>
              {actions.canView && (
                <Button
                  size="small"
                  color="inherit"
                  variant="outlined"
                  onClick={onViewRow}
                  startIcon={<Iconify icon="solar:eye-bold" />}
                >
                  View
                </Button>
              )}
              {actions.canAccept && (
                <Button
                  size="small"
                  color="inherit"
                  variant="outlined"
                  onClick={onAcceptRow}
                  startIcon={<Iconify icon="solar:check-read-linear" />}
                >
                  Accept
                </Button>
              )}
              {actions.canAssign && (
                <Button
                  size="small"
                  color="inherit"
                  variant="outlined"
                  onClick={onAssignRow}
                  startIcon={<Iconify icon="solar:user-plus-bold" />}
                >
                  Assign
                </Button>
              )}
              {actions.canClose && (
                <Button
                  size="small"
                  color="error"
                  variant="outlined"
                  onClick={onCloseRow}
                  startIcon={<Iconify icon="solar:close-circle-bold" />}
                >
                  Close
                </Button>
              )}
              {actions.canDispose && (
                <Button
                  size="small"
                  color="success"
                  variant="outlined"
                  onClick={onDisposeRow}
                  startIcon={<Iconify icon="solar:check-read-linear" />}
                >
                  Dispose
                </Button>
              )}
              {actions.canAIInsights && (
                <Button
                  size="small"
                  color="primary"
                  variant="outlined"
                  onClick={onAIInsights}
                  startIcon={<Iconify icon="solar:stars-minimalistic-bold-duotone" />}
                >
                  AI
                </Button>
              )}
            </>
          ) : activeActions.length > 0 ? (
            <Button
              size="small"
              color="inherit"
              variant="outlined"
              onClick={popover.onOpen}
              endIcon={<Iconify icon={popover.open ? 'eva:arrow-ios-upward-fill' : 'eva:arrow-ios-downward-fill'} />}
            >
              Actions
            </Button>
          ) : null}
        </TableCell>
      </TableRow>

      <CustomPopover
        open={popover.open}
        anchorEl={popover.anchorEl}
        onClose={popover.onClose}
        slotProps={{ arrow: { placement: 'right-top' } }}
      >
        {actions.canAIInsights && (
          <MenuItem
            onClick={() => {
              popover.onClose();
              onAIInsights();
            }}
            sx={{ color: 'primary.main', fontWeight: 'bold' }}
          >
            <Iconify icon="solar:stars-minimalistic-bold-duotone" />
            AI Insights
          </MenuItem>
        )}

        {actions.canView && (
          <MenuItem
            onClick={() => {
              popover.onClose();
              onViewRow();
            }}
          >
            <Iconify icon="solar:eye-bold" />
            View Grievance
          </MenuItem>
        )}

        {actions.canAccept && (
          <MenuItem
            onClick={() => {
              popover.onClose();
              onAcceptRow();
            }}
          >
            <Iconify icon="solar:check-read-linear" />
            Accept
          </MenuItem>
        )}

        {actions.canAssign && (
          <MenuItem
            onClick={() => {
              popover.onClose();
              onAssignRow();
            }}
          >
            <Iconify icon="solar:user-plus-bold" />
            Assign Grievance
          </MenuItem>
        )}

        {actions.canClose && (
          <MenuItem
            onClick={() => {
              popover.onClose();
              onCloseRow();
            }}
            sx={{ color: 'error.main' }}
          >
            <Iconify icon="solar:close-circle-bold" />
            Close
          </MenuItem>
        )}

        {actions.canDispose && (
          <MenuItem
            onClick={() => {
              popover.onClose();
              onDisposeRow();
            }}
            sx={{ color: 'success.main' }}
          >
            <Iconify icon="solar:check-read-linear" />
            Dispose
          </MenuItem>
        )}
      </CustomPopover>
    </>
  );
}
