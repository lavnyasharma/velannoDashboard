import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import CircularProgress from '@mui/material/CircularProgress';
import { useTheme, alpha } from '@mui/material/styles';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';

import { translateGrievance } from 'src/utils/api';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { toast } from 'src/components/snackbar';

// ----------------------------------------------------------------------

const LANG_MAP = {
  English: 'en',
  Hindi: 'hi',
  Marathi: 'mr',
};

const INV_LANG_MAP = {
  en: 'English',
  hi: 'Hindi',
  mr: 'Marathi',
};

export function GrievanceAIInsightsDialog({ open, onClose, insights, loading, grievanceId, priorityScore }) {
  const theme = useTheme();

  const [currentLang, setCurrentLang] = useState('en');
  const [displayInsights, setDisplayInsights] = useState(null);
  const [translating, setTranslating] = useState(false);

  useEffect(() => {
    if (insights) {
      setDisplayInsights(insights);
      setCurrentLang('en'); // Assuming initial is English, or we could detect
    }
  }, [insights]);

  const handleLanguageChange = useCallback(async (event) => {
    const targetLang = event.target.value;
    const targetCode = LANG_MAP[targetLang];
    const sourceCode = currentLang;

    if (targetCode === sourceCode) return;

    setTranslating(true);
    try {
      const sourceText = {
        related_scheme: displayInsights.related_scheme || '',
        root_cause: displayInsights.root_cause || '',
        about_grievance: displayInsights.about_grievance || displayInsights.assistance || '',
        RECOMMEND_RESOLUTION: displayInsights.RECOMMEND_RESOLUTION || displayInsights.ai_response || '',
      };

      const response = await translateGrievance({
        sourceText,
        sourceLanguage: sourceCode,
        targetLanguage: targetCode,
      });

      if (response.data) {
        setDisplayInsights(response.data);
        setCurrentLang(targetCode);
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to translate insights');
    } finally {
      setTranslating(false);
    }
  }, [currentLang, displayInsights]);

  const renderCard = (title, content, footer) => (
    <Stack
      spacing={2}
      sx={{
        p: 3,
        flex: 1,
        borderRadius: 2,
        position: 'relative',
        minHeight: 320,
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.light, 0.2)} 0%, ${alpha(theme.palette.info.light, 0.1)} 100%)`,
        border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
        boxShadow: (t) => `0 8px 24px 0 ${alpha(t.palette.common.black, 0.08)}`,
      }}
    >
      <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 'bold' }}>
        {title}
      </Typography>
      {translating ? (
        <Stack alignItems="center" justifyContent="center" sx={{ flexGrow: 1 }}>
          <CircularProgress size={24} />
        </Stack>
      ) : (
        <Typography variant="body2" sx={{ color: 'text.secondary', flexGrow: 1, whiteSpace: 'pre-wrap' }}>
          {content || 'Information not available.'}
        </Typography>
      )}
      {footer}
    </Stack>
  );

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="lg">
      <DialogTitle sx={{ p: 3, pb: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.darker' }}>
            AI Insights
          </Typography>
          {priorityScore && (
            <Label variant="soft" color="warning" sx={{ height: 32, px: 2, typography: 'subtitle2' }}>
              Priority Score is {priorityScore}/10
            </Label>
          )}
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center">
          <IconButton color="inherit">
            <Iconify icon="solar:like-bold" />
          </IconButton>
          <IconButton color="inherit">
            <Iconify icon="solar:dislike-bold" />
          </IconButton>

          <Select
            size="small"
            value={INV_LANG_MAP[currentLang]}
            onChange={handleLanguageChange}
            sx={{ ml: 2, minWidth: 100, height: 40 }}
            disabled={translating}
          >
            <MenuItem value="English">English</MenuItem>
            <MenuItem value="Hindi">Hindi</MenuItem>
            <MenuItem value="Marathi">Marathi</MenuItem>
          </Select>

          <IconButton onClick={onClose} sx={{ ml: 1 }}>
            <Iconify icon="mingcute:close-line" />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ p: 3, pt: 1 }}>
        {loading ? (
          <Stack alignItems="center" justifyContent="center" sx={{ py: 10 }}>
            <CircularProgress />
            <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary' }}>
              Generating AI insights...
            </Typography>
          </Stack>
        ) : (
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
            {renderCard(
              'What is it about?',
              displayInsights?.about_grievance || displayInsights?.assistance,
              displayInsights?.related_scheme && (
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 1.5,
                    bgcolor: 'common.white',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    boxShadow: (t) => t.customShadows.z1,
                  }}
                >
                  <Iconify icon="solar:lightbulb-bold" sx={{ color: 'warning.main' }} />
                  <Typography variant="subtitle2">{displayInsights.related_scheme}</Typography>
                </Box>
              )
            )}

            {renderCard(
              'What may be the root cause?',
              displayInsights?.root_cause
            )}

            {renderCard(
              'Possible Resolution',
              displayInsights?.RECOMMEND_RESOLUTION || displayInsights?.ai_response
            )}
          </Stack>
        )}
      </DialogContent>
    </Dialog>
  );
}
