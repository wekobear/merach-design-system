import { useState, type ReactNode } from 'react';
import { Menu, Search as SearchIcon } from 'lucide-react';
import { Badge } from './Badge';
import { Button } from './Button';
import { Dialog } from './Dialog';
import { Link } from './Link';
import { Search } from './Search';
import { usePhone } from './usePhone';
import { cn, type MerachCommonProps } from './utils';

export interface MerachStoreNavItem {
  /** Unique within the list. Also used as the accessible name for icon-only links. */
  label: string;
  /** Supply a destination, an action, or both. */
  href?: string;
  onSelect?: () => void;
  /** Replaces the visible label, e.g. a download badge. */
  icon?: ReactNode;
  /** Additional text to match when searching. */
  keywords?: string;
}

export interface MerachStoreTool {
  label: string;
  icon: ReactNode;
  onClick: () => void;
  /** Positive numbers show a badge. */
  count?: number;
}

export interface MerachStoreHeaderProps extends MerachCommonProps {
  /** A wordmark or picture with an accessible name. */
  logo: ReactNode;
  homeHref: string;
  announcement?: ReactNode;
  announcementHref?: string;
  /** Place the desktop navigation over the following hero. */
  overlay?: boolean;
  items: MerachStoreNavItem[];
  /** Defaults to the desktop links. */
  menuItems?: MerachStoreNavItem[];
  /** Extra entries shown only for non-empty search terms. */
  searchItems?: MerachStoreNavItem[];
  region?: MerachStoreTool;
  account?: MerachStoreTool;
  bag?: MerachStoreTool;
  menuIcon?: ReactNode;
  searchIcon?: ReactNode;
  navLabel?: string;
  menuLabel?: string;
  searchLabel?: string;
  /** Dialog title. Defaults to the name of the search trigger. */
  searchTitle?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  closeLabel?: string;
}

// Shared by StoreHeader and StoreFooter. Keep native links for navigation.
export function StoreAction({ item, onSelect }: { item: MerachStoreNavItem; onSelect?: () => void }) {
  const handleSelect = () => {
    onSelect?.();
    item.onSelect?.();
  };
  const props = {
    className: 'mv3-store-action',
    'aria-label': item.icon != null ? item.label : undefined,
    onClick: handleSelect,
    children: item.icon ?? item.label,
  };
  if (item.href) return <Link {...props} underline={false} href={item.href} />;
  return <Button {...props} variant="ghost" disabled={!item.onSelect} />;
}

function StoreTool({ tool }: { tool: MerachStoreTool }) {
  const { label, icon, onClick, count } = tool;
  const quantity = count !== undefined && Number.isFinite(count) && count > 0 ? Math.floor(count) : 0;
  return (
    <Badge preset="bag" value={quantity}>
      <Button preset="nav" aria-label={quantity ? `${label}, ${quantity}` : label} onClick={onClick}>
        {icon}
      </Button>
    </Badge>
  );
}

export const StoreHeader: React.FC<MerachStoreHeaderProps> = ({
  logo, homeHref, announcement, announcementHref, overlay = false,
  items, menuItems = items, searchItems = [], region, account, bag,
  menuIcon = <Menu />, searchIcon = <SearchIcon />,
  navLabel = 'Main navigation', menuLabel = 'Menu', searchLabel = 'Search',
  searchTitle = searchLabel,
  searchPlaceholder = 'Search equipment and collections', emptyText = 'No results found.',
  closeLabel = 'Close', className, style,
}) => {
  const phone = usePhone();
  const [panel, setPanel] = useState<'menu' | 'search' | null>(null);
  const [query, setQuery] = useState('');
  const close = () => {
    setPanel(null);
    setQuery('');
  };
  const searching = panel === 'search';
  const term = searching && query.trim().toLowerCase();
  const results = term
    ? [...searchItems, ...menuItems].filter(({ label, keywords }) =>
        `${label} ${keywords ?? ''}`.toLowerCase().includes(term))
    : menuItems;
  const accountTool = account && <StoreTool tool={account} />;
  return (
    <header className={cn('mv3-store-header', className)} style={style}>
      {announcement != null && (announcementHref
        ? <a className="mv3-announcement" href={announcementHref}>{announcement}</a>
        : <div className="mv3-announcement">{announcement}</div>)}
      <div className={cn('mv3-store-bar', overlay && 'mv3-store-overlay')}>
        <div className="mv3-store-inner">
          {phone && (
            <Button preset="nav" className="mv3-store-menu" aria-label={menuLabel}
              aria-haspopup="dialog" onClick={() => setPanel('menu')}>
              {menuIcon}
            </Button>
          )}
          <a className="mv3-store-logo" href={homeHref}>{logo}</a>
          {!phone && (
            <nav aria-label={navLabel}>
              {items.map(item => <StoreAction key={item.label} item={item} />)}
            </nav>
          )}
          <div className="mv3-store-tools">
            {!phone && region && <StoreTool tool={region} />}
            <Button preset="nav" aria-label={searchLabel}
              aria-haspopup="dialog" onClick={() => setPanel('search')}>
              {searchIcon}
            </Button>
            {!phone && accountTool}
            {bag && <StoreTool tool={bag} />}
            {phone && accountTool}
          </div>
        </div>
      </div>
      <Dialog preset="store" open={panel !== null} title={searching ? searchTitle : menuLabel}
        onClose={close} closeLabel={closeLabel} showActions={false}>
        {searching && (
          <Search preset="store" autoFocus className="mv3-store-search" value={query} onChange={setQuery}
            ariaLabel={searchPlaceholder} placeholder={searchPlaceholder} />
        )}
        <nav className="mv3-store-results" aria-label={searching ? searchLabel : menuLabel}>
          {results.map(item => <StoreAction key={item.label} item={item} onSelect={close} />)}
          {!results.length && <span role="status">{emptyText}</span>}
        </nav>
      </Dialog>
    </header>
  );
};

StoreHeader.displayName = 'Merach.StoreHeader';
