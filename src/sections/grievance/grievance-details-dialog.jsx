import Dialog from '@mui/material/Dialog';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';

import { fDateTime } from 'src/utils/format-time';

import { Label } from 'src/components/label';
import { Scrollbar } from 'src/components/scrollbar';

// ----------------------------------------------------------------------

export function GrievanceDetailsDialog({ open, onClose, grievance }) {
  if (!grievance) return null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6">Grievance Details: {grievance.grievanceId}</Typography>
        <Label
          variant="soft"
          color={
            (grievance.status === 'Disposed' && 'success') ||
            (grievance.status === 'Closed' && 'error') ||
            (grievance.status === 'In-Progress' && 'info') ||
            (grievance.status === 'Pending' && 'warning') ||
            'default'
          }
        >
          {grievance.status}
        </Label>
      </DialogTitle>

      <Scrollbar sx={{ maxHeight: 600 }}>
        <DialogContent dividers>
          <Stack spacing={3}>
            <Box>
              <Typography variant="subtitle2" gutterBottom>
                Problem Description
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {grievance.problemDescription}
              </Typography>
            </Box>

            <Divider />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
              <Box flex={1}>
                <Typography variant="subtitle2">Department / Ministry</Typography>
                <Typography variant="body2" color="text.secondary">
                  {grievance.departmentName}
                </Typography>
              </Box>
              <Box flex={1}>
                <Typography variant="subtitle2">Category / Sub-Category</Typography>
                <Typography variant="body2" color="text.secondary">
                  {grievance.category} / {grievance.subCategory}
                </Typography>
              </Box>
            </Stack>

            <Divider />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
              <Box flex={1}>
                <Typography variant="subtitle2">Applicant Name</Typography>
                <Typography variant="body2" color="text.secondary">
                  {grievance.fullName}
                </Typography>
              </Box>
              <Box flex={1}>
                <Typography variant="subtitle2">Mobile Number</Typography>
                <Typography variant="body2" color="text.secondary">
                  {grievance.mobile}
                </Typography>
              </Box>
            </Stack>

            <Divider />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
              <Box flex={1}>
                <Typography variant="subtitle2">Location</Typography>
                <Typography variant="body2" color="text.secondary">
                  {grievance.address}, {grievance.district}, {grievance.state} - {grievance.pinCode}
                </Typography>
              </Box>
              <Box flex={1}>
                <Typography variant="subtitle2">Date Lodged</Typography>
                <Typography variant="body2" color="text.secondary">
                  {grievance.lodgingDate}
                </Typography>
              </Box>
            </Stack>

            {grievance.feedback && (
              <>
                <Divider />
                <Box>
                  <Typography variant="subtitle2" gutterBottom>
                    Feedback
                  </Typography>
                  <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                    <Label color={grievance.feedback.sentiment === 'NEGATIVE' ? 'error' : 'success'}>
                      {grievance.feedback.sentiment}
                    </Label>
                    <Typography variant="caption" color="text.disabled">
                      Rating: {grievance.feedback.rating}/5
                    </Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    {grievance.feedback.feedback_text}
                  </Typography>
                </Box>
              </>
            )}
          </Stack>
        </DialogContent>
      </Scrollbar>

      <DialogActions>
        <Button onClick={onClose} variant="outlined" color="inherit">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
