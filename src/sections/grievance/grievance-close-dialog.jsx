import { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function GrievanceCloseDialog({ open, onClose, onCloseGrievance, grievanceId }) {
  const [remarks, setRemarks] = useState('');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const officerId = localStorage.getItem('username') || 'Admin';

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleConfirm = async () => {
    if (!remarks) {
      toast.error('Please enter remarks');
      return;
    }
    
    setUploading(true);
    try {
      // In a real scenario, we would upload the file first
      // For now, we pass the data to the parent handler
      await onCloseGrievance({
        grievanceId,
        closingOfficerId: officerId,
        closingRemarks: remarks,
        file
      });
      
      setRemarks('');
      setFile(null);
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle sx={{ pb: 2 }}>Close Grievance: {grievanceId}</DialogTitle>

      <DialogContent>
        <Stack spacing={3} sx={{ mt: 1 }}>
          <TextField
            fullWidth
            label="Closing Officer ID"
            value={officerId}
            disabled
          />

          <TextField
            fullWidth
            multiline
            rows={4}
            label="Closing Remarks"
            placeholder="Enter remarks for closing the grievance..."
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
          />

          <Stack spacing={1}>
            <Typography variant="caption" sx={{ color: 'text.secondary', ml: 1 }}>
              Upload Attachment
            </Typography>
            <Button
              variant="outlined"
              component="label"
              color="inherit"
              startIcon={<Iconify icon="solar:upload-bold" />}
              sx={{ py: 1.5, borderStyle: 'dashed' }}
            >
              {file ? file.name : 'Choose File'}
              <input type="file" hidden onChange={handleFileChange} />
            </Button>
          </Stack>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={handleConfirm}
          variant="contained"
          color="error"
          loading={uploading}
        >
          Close Grievance
        </Button>
      </DialogActions>
    </Dialog>
  );
}
