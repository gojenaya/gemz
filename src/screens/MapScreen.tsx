import { useEffect, useRef, useState } from 'react';
import { Clock, UserPlus, Users } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { Chip } from '../components/Chip';
import { GemCard } from '../components/GemCard';
import { IconButton } from '../components/IconButton';
import { MapCanvas } from '../components/MapCanvas';
import { Pin } from '../components/Pin';
import { StatusBar } from '../components/StatusBar';
import { TopActions } from '../components/TopActions';
import { TopNav } from '../components/TopNav';
import { api, paths, useApi } from '../api/client';
import type { GemFilter, GemsResponse } from '../api/types';
import { lovedItLabel, othersCount, useSession } from '../lib/gems';
import './MapScreen.css';

type MapScreenProps = {
  onOpenGem: (id: string) => void;
};

const FILTER_ORDER: GemFilter[] = ['friends', 'all', 'mine'];

export function MapScreen({ onOpenGem }: MapScreenProps) {
  const { friends } = useSession();
  const data = useApi<GemsResponse>(paths.gems);
  const [filter, setFilter] = useState<GemFilter>('friends');
  const [openNow, setOpenNow] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const friendGems = data?.friendGems ?? [];
  const ownGems = data?.ownGems ?? [];
  const selected = selectedId ?? data?.featuredId ?? null;

  const showFriends = filter !== 'mine';
  const cards = [...friendGems].sort((a, b) => b.addedAt.localeCompare(a.addedAt));

  useEffect(() => {
    const row = cardsRef.current;
    if (!selectedId || !row) return;
    const card = row.querySelector<HTMLElement>(`[data-gem-id="${selectedId}"]`);
    if (!card) return;
    const inset = parseFloat(getComputedStyle(row).scrollPaddingLeft) || 0;
    const left = row.scrollLeft + card.getBoundingClientRect().left - row.getBoundingClientRect().left - inset;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' });
  }, [selectedId]);

  useEffect(() => {
    data?.friendGems.forEach((gem) => void api.gem(gem.id).catch(() => undefined));
  }, [data]);

  const tapPin = (id: string) => {
    if (id === selected) onOpenGem(id);
    else setSelectedId(id);
  };

  const nextFilter = () => setFilter(FILTER_ORDER[(FILTER_ORDER.indexOf(filter) + 1) % FILTER_ORDER.length]);

  return (
    <div className="screen map-screen">
      <MapCanvas />
      <span className="map-screen__attribution">© OpenStreetMap contributors</span>
      <span className="map-screen__you-halo" />
      <span className="map-screen__you" aria-label="you are here" />

      <div className={['map-screen__pins', data ? 'content-in' : ''].join(' ')}>
        {showFriends &&
          friendGems.map((gem) => (
            <Pin
              key={gem.id}
              type="friend"
              state={gem.id === selected ? 'selected' : 'default'}
              name={gem.name}
              subtitle={lovedItLabel(gem, friends)}
              x={gem.pin.x}
              y={gem.pin.y}
              photo={gem.photo}
              sharerAvatar={friends[gem.sharedBy].avatar}
              count={othersCount(gem)}
              onClick={() => tapPin(gem.id)}
            />
          ))}
        {ownGems.map((gem) => (
            <Pin
              key={gem.id}
              type="own"
              name={gem.name}
              subtitle="yours"
              x={gem.pin.x}
              y={gem.pin.y}
              categoryIcon={gem.icon}
            />
          ))}
      </div>

      <StatusBar />
      <header className="screen-header">
        <TopNav
          showTitle={false}
          left={<IconButton icon={UserPlus} label="add friends" variant="glass" />}
          right={<TopActions />}
        />
      </header>

      <section className={['map-screen__browse', data ? 'content-in' : 'map-screen__browse--loading'].join(' ')}>
        <div className="map-screen__filters">
          <Chip
            label={`${filter} ${data?.counts[filter] ?? ''}`.trim()}
            state="selected"
            icon={Users}
            trailingChevron
            onClick={nextFilter}
          />
          <Chip
            label="open now"
            state={openNow ? 'selected' : 'default'}
            icon={Clock}
            onClick={() => setOpenNow((v) => !v)}
          />
        </div>
        <div className="map-screen__cards" ref={cardsRef}>
          {showFriends &&
            cards.map((gem) => (
              <GemCard
                key={gem.id}
                gemId={gem.id}
                name={gem.name}
                meta={`${gem.category} · ${gem.distanceKm} km`}
                lovedBy={lovedItLabel(gem, friends)}
                photo={gem.photo}
                avatar={friends[gem.sharedBy].avatar}
                onClick={() => onOpenGem(gem.id)}
              />
            ))}
        </div>
      </section>

      <div className="map-screen__nav">
        <BottomNav active="map" />
      </div>
    </div>
  );
}
