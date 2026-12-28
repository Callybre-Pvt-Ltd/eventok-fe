import { Button } from 'antd';
import { ServiceCard } from '@/components/one-click-booking/service-card';
import { Muted } from '@/components/one-click-booking/shared/styled';
import { useServiceGroup, type ServiceGroupProps } from './helper';
import { Group, Grid, Heading, More } from './styled';

/** One kind of service, such as decoration, with a line on what it covers. */
export function ServiceGroup({ group, plan }: ServiceGroupProps) {
  const { t, visible, hidden, showAll } = useServiceGroup(group);

  return (
    <Group>
      <div>
        <Heading>{t(group.labelKey)}</Heading>
        {group.hintKey && <Muted>{t(group.hintKey)}</Muted>}
      </div>
      <Grid>
        {visible.map(service => (
          <ServiceCard
            key={service.id}
            service={service}
            picked={plan.selections.find(
              item => item.itemType === 'service' && item.id === service.id,
            )}
            addons={plan.addonsByService[service.id] ?? []}
            expanded={plan.expandedServiceId === service.id}
            onToggle={plan.toggleService}
            onToggleExpanded={plan.toggleExpanded}
            onToggleAddon={plan.toggleAddon}
            onNotesChange={plan.setNotes}
          />
        ))}
      </Grid>
      {hidden > 0 && (
        <More>
          <Button onClick={showAll}>
            {t('planner.showMore', { count: hidden })}
          </Button>
        </More>
      )}
    </Group>
  );
}
