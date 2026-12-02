import i18n from '../../features/i18n/config';
import type { CapabilityRef } from '../../features/automation/api';
import type { SharedWidget } from '../../features/dashboards/api/sharedDashboardApi';
import type { Capability, PaletteItem, WidgetLayout, WidgetType } from '../../types';
import { clampGrid, createWidgetFromPalette, createWidgetId, DEFAULT_SIZES, findNextPosition } from './dashboard';
import { GRID_COLS } from './constants';

export type SharedWidgetLayout = WidgetLayout & { device_id: number };

export function capabilityRefToCapability(cap: CapabilityRef): Capability {
  return {
    name: cap.name,
    type: cap.type,
    role: cap.role,
    unit: cap.unit,
    min: cap.min,
    max: cap.max,
    schema_version: 1,
  };
}

export function buildSharedPalette(capabilities: CapabilityRef[]): PaletteItem[] {
  const items: PaletteItem[] = [];
  for (const cap of capabilities) {
    const capability = capabilityRefToCapability(cap);
    const prefix = `${cap.device_name} · ${cap.name}`;
    if (cap.type === 'number' && cap.role === 'sensor') {
      items.push(
        {
          type: 'line',
          metric: cap.name,
          deviceId: cap.device_id,
          deviceName: cap.device_name,
          label: i18n.t('dashboards.paletteLine', { name: prefix }),
          capability,
        },
        {
          type: 'gauge',
          metric: cap.name,
          deviceId: cap.device_id,
          deviceName: cap.device_name,
          label: i18n.t('dashboards.paletteGauge', { name: prefix }),
          capability,
        },
      );
    } else if (cap.type === 'boolean' && cap.role === 'sensor') {
      items.push({
        type: 'indicator',
        metric: cap.name,
        deviceId: cap.device_id,
        deviceName: cap.device_name,
        label: i18n.t('dashboards.paletteIndicator', { name: prefix }),
        capability,
      });
    } else if (cap.type === 'boolean' && cap.role === 'actuator') {
      items.push({
        type: 'toggle',
        metric: cap.name,
        deviceId: cap.device_id,
        deviceName: cap.device_name,
        label: i18n.t('dashboards.paletteToggle', { name: prefix }),
        capability,
      });
    }
  }
  return items;
}

export function normalizeSharedLayout(widgets: SharedWidget[]): SharedWidgetLayout[] {
  const placed: SharedWidgetLayout[] = [];
  for (const widget of widgets) {
    if (typeof widget.x === 'number' && typeof widget.y === 'number' && widget.w && widget.h) {
      placed.push({
        id: widget.id,
        type: widget.type,
        metric: widget.metric,
        device_id: widget.device_id,
        x: widget.x,
        y: widget.y,
        w: widget.w,
        h: widget.h,
        title: widget.title || widget.metric,
        accent: widget.accent,
      });
      continue;
    }
    const size = DEFAULT_SIZES[widget.type as WidgetType] ?? { w: 3, h: 3 };
    const pos = findNextPosition(placed);
    placed.push({
      id: widget.id,
      type: widget.type,
      metric: widget.metric,
      device_id: widget.device_id,
      title: widget.title || widget.metric,
      accent: widget.accent,
      x: clampGrid(pos.x, 0, GRID_COLS - size.w),
      y: Math.max(0, pos.y),
      w: size.w,
      h: size.h,
    });
  }
  return placed;
}

export function createSharedWidgetFromPalette(
  item: PaletteItem,
  layout: SharedWidgetLayout[],
  position?: { x: number; y: number },
): SharedWidgetLayout {
  if (item.deviceId == null) {
    throw new Error('Shared dashboard palette item requires deviceId');
  }
  const base = createWidgetFromPalette(item, layout, position);
  return { ...base, device_id: item.deviceId, id: createWidgetId() };
}

export function sharedWidgetToApi(layout: SharedWidgetLayout[]): SharedWidget[] {
  return layout.map((widget) => ({
    id: widget.id,
    device_id: widget.device_id,
    metric: widget.metric,
    type: widget.type,
    x: widget.x,
    y: widget.y,
    w: widget.w,
    h: widget.h,
    title: widget.title ?? widget.metric,
    accent: widget.accent,
  }));
}