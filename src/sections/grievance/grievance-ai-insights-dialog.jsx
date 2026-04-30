import Dialog from '@mui/material/Dialog';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import CircularProgress from '@mui/material/CircularProgress';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function GrievanceAIInsightsDialog({ open, onClose, insights, loading, grievanceId }) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Iconify icon="solar:stars-minimalistic-bold-duotone" sx={{ color: 'primary.main' }} />
        AI Insights: {grievanceId}
      </DialogTitle>

      <DialogContent>
        <Stack spacing={3} sx={{ mt: 1, minHeight: 150, justifyContent: loading ? 'center' : 'flex-start', alignItems: loading ? 'center' : 'stretch' }}>
          {loading ? (
            <CircularProgress />
          ) : (
            <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
              {insights || 'No AI insights available for this grievance.'}
            </Typography>
          )}
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} variant="contained" color="primary">
          Done
        </Button>
      </DialogActions>
    </Dialog>
  );
}
