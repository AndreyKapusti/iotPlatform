import { Alert, Box, Breadcrumbs, Button, Link as MuiLink, Typography } from '@mui/material';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SharedDashboardEditor } from '../features/dashboards/components/SharedDashboardEditor';
import { useGetSharedDashboardQuery } from '../features/dashboards/api/sharedDashboardApi';
import { normalizeSharedLayout } from '../shared/lib/sharedDashboard';
import { extractErrorMessage } from '../shared/api/baseApi';
import { LoadingState } from '../shared/ui/LoadingState';

export function SharedDashboardPage() {
  const { t, i18n } = useTranslation();
  const ru = i18n.language.startsWith('ru');
  const { dashboardId: dashboardIdParam } = useParams<{ dashboardId: string }>();
  const dashboardId = Number(dashboardIdParam);

  const {
    data: dashboard,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetSharedDashboardQuery(dashboardId, { skip: !dashboardId });

  if (!dashboardId) {
    return <Navigate to="/shared-dashboards" replace />;
  }

  if (isLoading) {
    return <LoadingState label={t('dashboards.loading')} />;
  }

  if (isError || !dashboard) {
    return (
      <Alert
        severity="error"
        action={
          <Button onClick={() => void refetch()}>{t('common.retry')}</Button>
        }
      >
        {extractErrorMessage(error as Parameters<typeof extractErrorMessage>[0])}
      </Alert>
    );
  }

  const layout = normalizeSharedLayout(dashboard.layout);

  return (
    <>
      <Box sx={{ mb: 2 }}>
        <Breadcrumbs sx={{ fontSize: 13 }}>
          <MuiLink component={Link} to="/shared-dashboards" underline="hover" color="inherit">
            {ru ? 'Общие дашборды' : t('nav.sharedDashboards', { defaultValue: 'Shared dashboards' })}
          </MuiLink>
          <Typography color="text.secondary" fontSize={13}>
            {dashboard.name}
          </Typography>
        </Breadcrumbs>
      </Box>
      <SharedDashboardEditor
        key={`${dashboardId}-${dashboard.updated_at ?? dashboard.name}`}
        dashboardId={dashboardId}
        dashboardName={dashboard.name}
        initialLayout={layout}
      />
    </>
  );
}