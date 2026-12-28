import { Clock, LayoutGrid, Search, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useHeaderSearch, type SearchOption } from './helper';
import {
  Form,
  Group,
  GroupTitle,
  Input,
  LeadIcon,
  Option,
  Panel,
  Submit,
  Wrap,
} from './styled';

const ICONS: Record<SearchOption['kind'], typeof Search> = {
  recent: Clock,
  category: LayoutGrid,
  service: Sparkles,
  search: Search,
};

export function HeaderSearch() {
  const { t } = useTranslation();
  const search = useHeaderSearch();

  return (
    <Wrap ref={search.wrapRef} onBlur={search.onBlur}>
      <Form onSubmit={search.submit} role="search">
        <LeadIcon>
          <Search size={16} aria-hidden="true" />
        </LeadIcon>
        <Input
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          value={search.term}
          onChange={event => search.setTerm(event.target.value)}
          onFocus={search.open}
          onKeyDown={search.onKeyDown}
          placeholder={t('storefront.searchPlaceholder', {
            term: search.placeholder,
          })}
          aria-label={t('storefront.searchSubmit')}
          role="combobox"
          aria-expanded={search.isOpen}
          aria-controls="header-search-options"
          aria-activedescendant={search.activeId}
        />
        <Submit type="submit" aria-label={t('storefront.searchSubmit')}>
          <Search size={16} aria-hidden="true" />
        </Submit>
      </Form>

      {search.isOpen && (
        <Panel
          id="header-search-options"
          role="listbox"
          onMouseDown={search.keepFocus}
        >
          {search.groups.map(group => (
            <Group key={group.key}>
              {group.titleKey && <GroupTitle>{t(group.titleKey)}</GroupTitle>}
              {group.options.map(option => {
                const Icon = ICONS[option.kind];
                return (
                  <Option
                    key={option.id}
                    id={option.id}
                    role="option"
                    tabIndex={-1}
                    aria-selected={option.id === search.activeId}
                    $active={option.id === search.activeId}
                    to={option.to}
                    onClick={() => search.choose(option)}
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span>{option.label}</span>
                  </Option>
                );
              })}
            </Group>
          ))}
        </Panel>
      )}
    </Wrap>
  );
}
