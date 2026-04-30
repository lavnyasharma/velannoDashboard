import { useState, useCallback, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import InputAdornment from '@mui/material/InputAdornment';
import LoadingButton from '@mui/lab/LoadingButton';
import { useTheme, alpha } from '@mui/material/styles';
import MenuItem from '@mui/material/MenuItem';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { Upload } from 'src/components/upload';
import { Form, Field } from 'src/components/hook-form';

import axios, { endpoints } from 'src/utils/axios';

// ----------------------------------------------------------------------

const STEPS = ['Disclaimer', 'Register Grievance', 'Review & Submit'];

const SCHEMA = z.object({
  name: z.string().min(1, 'Name is required'),
  problem: z.string().min(1, 'Problem is required'),
  department: z.string().min(1, 'Department is required'),
  category: z.string().min(1, 'Category is required'),
  subCategory: z.string().min(1, 'Sub-Category is required'),
  address: z.string().min(1, 'Address is required'),
  state: z.string().min(1, 'State is required'),
  district: z.string().min(1, 'District is required'),
  pincode: z.string().min(1, 'Pincode is required'),
  phone: z.string().min(1, 'Contact No is required'),
  captcha: z.string().min(1, 'Captcha is required'),
});

export function GrievanceLodgeDialog({ open, onClose }) {
  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);
  const [complaintText, setComplaintText] = useState('');
  const [aiResponse, setAiResponse] = useState(null);
  const [captchaText, setCaptchaText] = useState('');
  const [userCaptcha, setUserCaptcha] = useState('');

  const methods = useForm({
    resolver: zodResolver(SCHEMA),
    defaultValues: {
      name: '',
      problem: '',
      department: '',
      category: '',
      subCategory: '',
      address: '',
      state: '',
      district: '',
      pincode: '',
      phone: '',
      captcha: '',
    },
  });

  const {
    reset,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    if (activeStep === 2) {
      generateCaptcha();
    }
  }, [activeStep]);

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const result = Array.from({ length: 5 }, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
    setCaptchaText(result);
  };

  const handleNext = async () => {
    if (activeStep === 0) {
      setActiveStep(1);
    } else if (activeStep === 1) {
      if (!complaintText && !file) {
        toast.error('Please provide a complaint description or an attachment');
        return;
      }
      handleRegister();
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleRegister = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      if (file) formData.append('file', file);
      formData.append('mimetype', file?.type || '');
      formData.append('text', complaintText);

      const response = await axios.post('/api/grievance/registergrievance', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const { aiResponse: aiData } = response.data;
      setAiResponse(aiData);

      // Pre-fill form
      setValue('name', aiData.name || '');
      setValue('problem', aiData.description || '');
      setValue('department', aiData.department || '');
      setValue('category', aiData.category || '');
      setValue('subCategory', aiData.sub_category || '');
      setValue('address', aiData.address || '');
      setValue('state', aiData.state || '');
      setValue('district', aiData.district || '');
      setValue('pincode', aiData.pincode || '');
      setValue('phone', aiData.mobile || '');

      setActiveStep(2);
    } catch (error) {
      console.error(error);
      toast.error('Failed to process grievance. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = handleSubmit(async (data) => {
    if (data.captcha !== captchaText) {
      toast.error('Invalid Captcha');
      generateCaptcha();
      return;
    }

    try {
      const payload = {
        fullName: data.name,
        problemDescription: data.problem,
        departmentMinistry: data.department,
        category: data.category,
        subCategory: data.subCategory,
        address: data.address,
        state: data.state,
        district: data.district,
        pinCode: data.pincode,
        mobile: data.phone,
        lodgedby: localStorage.getItem('username') || 'system',
        source: 'portal_gro',
        priority_score: aiResponse?.priority_score || 1,
      };

      await axios.post('/api/grievance', payload);
      toast.success('Grievance lodged successfully!');
      onClose();
      reset();
      setActiveStep(0);
      setFile(null);
      setComplaintText('');
    } catch (error) {
      console.error(error);
      toast.error('Failed to submit grievance');
    }
  });

  const handleDrop = useCallback((acceptedFiles) => {
    const newFile = acceptedFiles[0];
    if (newFile) {
      setFile(newFile);
    }
  }, []);

  const renderStep0 = (
    <Stack spacing={3}>
      <Typography variant="h6">Disclaimer</Typography>
      <Typography sx={{ color: 'text.secondary' }}>
        By proceeding with this grievance registration, you acknowledge that all information provided is true and accurate to the best of your knowledge. 
        Misuse of the grievance portal or providing false information may lead to rejection of your grievance or other administrative actions.
      </Typography>
      <Typography sx={{ color: 'text.secondary' }}>
        Our AI system will analyze your input to help categorize and prioritize your grievance effectively.
      </Typography>
    </Stack>
  );

  const renderStep1 = (
    <Stack spacing={3}>
      <Typography variant="h6">Explain your Grievance</Typography>
      
      <TextField
        fullWidth
        multiline
        rows={4}
        placeholder="Type your complaint here..."
        value={complaintText}
        onChange={(e) => setComplaintText(e.target.value)}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton color="primary">
                <Iconify icon="solar:microphone-bold" />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Attachment (Optional)
        </Typography>
        <Upload
          file={file}
          onDrop={handleDrop}
          onDelete={() => setFile(null)}
          placeholder={
            <Stack spacing={0.5} alignItems="center">
              <Iconify icon="eva:cloud-upload-fill" width={40} />
              <Typography variant="body2">Click or drag file to upload</Typography>
            </Stack>
          }
        />
      </Box>
    </Stack>
  );

  const renderStep2 = (
    <Form methods={methods} onSubmit={onSubmit}>
      <Stack spacing={2.5}>
        <Field.Text name="name" label="Full Name" />
        <Field.Text name="problem" label="Problem Description" multiline rows={3} />
        
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Field.Text name="department" label="Department" />
          <Field.Text name="category" label="Category" />
        </Stack>

        <Field.Text name="subCategory" label="Sub-Category" />

        <Field.Text name="address" label="Address" />

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Field.Text name="state" label="State" />
          <Field.Text name="district" label="District" />
          <Field.Text name="pincode" label="Pincode" />
        </Stack>

        <Field.Text name="phone" label="Contact No" />

        <Stack direction="row" alignItems="center" spacing={2}>
          <Box
            sx={{
              px: 2,
              py: 1,
              borderRadius: 1,
              bgcolor: 'background.neutral',
              letterSpacing: 4,
              fontStyle: 'italic',
              fontWeight: 'bold',
              fontSize: 20,
              userSelect: 'none',
              textDecoration: 'line-through',
            }}
          >
            {captchaText}
          </Box>
          <IconButton onClick={generateCaptcha}>
            <Iconify icon="solar:refresh-bold" />
          </IconButton>
          <Field.Text name="captcha" label="Enter Captcha" sx={{ flexGrow: 1 }} />
        </Stack>
      </Stack>
    </Form>
  );

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle sx={{ pb: 3 }}>Lodge New Grievance</DialogTitle>

      <DialogContent dividers sx={{ pt: 3 }}>
        <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 5 }}>
          {STEPS.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {activeStep === 0 && renderStep0}
        {activeStep === 1 && renderStep1}
        {activeStep === 2 && renderStep2}
      </DialogContent>

      <DialogActions>
        {activeStep > 0 && activeStep < 2 && (
          <Button color="inherit" onClick={handleBack}>
            Back
          </Button>
        )}
        
        {activeStep < 2 ? (
          <LoadingButton
            variant="contained"
            loading={loading}
            onClick={handleNext}
          >
            {activeStep === 0 ? 'Accept & Next' : 'Next'}
          </LoadingButton>
        ) : (
          <>
            <Button color="inherit" onClick={handleBack}>
              Edit Input
            </Button>
            <LoadingButton
              type="submit"
              variant="contained"
              loading={isSubmitting}
              onClick={onSubmit}
            >
              Submit Grievance
            </LoadingButton>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
}
