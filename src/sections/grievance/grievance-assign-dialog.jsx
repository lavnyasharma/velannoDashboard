import { useState, useEffect } from 'react';
import useSWR from 'swr';
import Dialog from '@mui/material/Dialog';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Autocomplete from '@mui/material/Autocomplete';
import CircularProgress from '@mui/material/CircularProgress';

import { fetcher, endpoints } from 'src/utils/axios';

// ----------------------------------------------------------------------

export function GrievanceAssignDialog({ open, onClose, onAssign, grievanceId }) {
  const { data, isLoading } = useSWR(endpoints.dashboard.assigneeList, fetcher);
  
  const [selectedOfficer, setSelectedOfficer] = useState(null);
  const [remark, setRemark] = useState('');

  const officers = data || [];

  const handleConfirm = () => {
    if (selectedOfficer) {
      onAssign(selectedOfficer, remark);
      setSelectedOfficer(null);
      setRemark('');
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Assign Grievance: {grievanceId}</DialogTitle>

      <DialogContent>
        <Stack spacing={3} sx={{ mt: 1 }}>
          <Autocomplete
            fullWidth
            options={officers}
            getOptionLabel={(option) => `${option.name} (${option.role} - ${option.department})`}
            loading={isLoading}
            value={selectedOfficer}
            onChange={(event, newValue) => setSelectedOfficer(newValue)}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Select Officer"
                placeholder="Search by name or department"
                InputProps={{
                  ...params.InputProps,
                  endAdornment: (
                    <>
                      {isLoading ? <CircularProgress color="inherit" size={20} /> : null}
                      {params.InputProps.endAdornment}
                    </>
                  ),
                }}
              />
            )}
          />

          <TextField
            fullWidth
            multiline
            rows={3}
            label="Remarks"
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={handleConfirm}
          variant="contained"
          color="primary"
          disabled={!selectedOfficer}
        >
          Assign
        </Button>
      </DialogActions>
    </Dialog>
  );
}
