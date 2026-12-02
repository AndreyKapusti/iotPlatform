import {
  Alert,
  Box,
  Button,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import { Save as SaveIcon, Undo as UndoIcon } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import type { ChartHistoryRangeId } from '../../../shared/lib/constants';
import { CHART_HISTORY_RANGES } from '../../../shared/lib/constants';
import type { DashboardMode } from './DashboardToolbar';

interface SharedDashboardToolbarProps {
  title: string;
  name: string;
  mode: DashboardMode;
  saving: boolean;
  error: string | null;
  historyRangeId: ChartHistoryRangeId;
  onHistoryRangeChange: (id: ChartHistoryRangeId) => void;
  onSave: () => void;
  onReset: () => void;
  onModeChange: (mode: DashboardMode) => void;
  onNameChange: (name: string) => void;
}

export function SharedDashboardToolbar({
  title,
  name,
  mode,
  saving,
  error,
  historyRangeId,
  onHistoryRangeChange,
  onSave,
  onReset,
  onModeChange,
  onNameChange,
}: SharedDashboardToolbarProps) {
  const { t, i18n } = useTranslation();
  const ru = i18n.language.startsWith('ru');
  const editing = mode === 'edit';

  return (
    <Box sx={{ mb: 2 }}>
      <Stack
        direction={{ xs: 'column', lg: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'stretch', lg: 'flex-start' }}
        spacing={2}
      >
        <Box sx={{ flex: 1, minWidth: 0 }}>
          {editing ? (
            <TextField
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              variant="standard"
              fullWidth
              inputProps={{ 'aria-label': t('dashboards.nameAriaLabel') }}
              sx={{ '& input': { fontSize: '1.375rem', fontWeight: 600 } }}
            />
          ) : (
            <Typography variant="h2">{title}</Typography>
          )}
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
            {ru
              ? 'Виджеты с нескольких устройств аккаунта на одной сетке.'
              : 'Widgets from multiple account devices on one grid.'}
          </Typography>
        </Box>

        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap alignItems="center">
          <ToggleButtonGroup
            size="small"
            exclusive
            value={historyRangeId}
            onChange={(_, value: ChartHistoryRangeId | null) => value && onHistoryRangeChange(value)}
          >
            {CHART_HISTORY_RANGES.map((item) => (
              <ToggleButton key={item.id} value={item.id}>
                {t(item.labelKey)}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
          <ToggleButtonGroup
            size="small"
            exclusive
            value={mode}
            onChange={(_, value: DashboardMode | null) => value && onModeChange(value)}
          >
            <ToggleButton value="view">{t('dashboards.view')}</ToggleButton>
            <ToggleButton value="edit">{t('dashboards.edit')}</ToggleButton>
          </ToggleButtonGroup>
          {editing && (
            <>
              <Button size="small" startIcon={<UndoIcon />} onClick={onReset}>
                {t('dashboards.reset')}
              </Button>
              <Button
                size="small"
                variant="contained"
                startIcon={<SaveIcon />}
                disabled={saving}
                onClick={onSave}
              >
                {saving ? t('common.saving') : t('common.save')}
              </Button>
            </>
          )}
        </Stack>
      </Stack>
      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}
    </Box>
  );
}