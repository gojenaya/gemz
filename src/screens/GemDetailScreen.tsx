import { ArrowLeft, Bookmark, Navigation, Share2 } from 'lucide-react';
import { AvatarStack } from '../components/AvatarStack';
import { Avatar } from '../components/Avatar';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { DishChip } from '../components/DishChip';
import { IconButton } from '../components/IconButton';
import { StatusBar } from '../components/StatusBar';
import { TopNav } from '../components/TopNav';
import { VibeChip } from '../components/VibeChip';
import { paths, useApi } from '../api/client';
import type { FriendGem } from '../api/types';
import { useSession } from '../lib/gems';
import './GemDetailScreen.css';

type GemDetailScreenProps = {
  gemId: string;
  onBack: () => void;
  onSave: () => void;
};

export function GemDetailScreen({ gemId, onBack, onSave }: GemDetailScreenProps) {
  const gem = useApi<FriendGem>(paths.gem(gemId));

  return (
    <div className="screen gem-detail">
      <div className="sky-wash" style={{ height: 420 }} />
      <StatusBar />
      <header className="screen-header">
        <TopNav
          showTitle={false}
          left={<IconButton icon={ArrowLeft} label="back" variant="glass" onClick={onBack} />}
          right={<IconButton icon={Share2} label="share" variant="glass" />}
        />
      </header>

      {gem ? <GemDetailBody gem={gem} /> : null}

      <div className="gem-detail__actions">
        <Button type="outline" icon={Navigation} label="directions" className="gem-detail__action" />
        <Button type="primary" icon={Bookmark} label="save gem" className="gem-detail__action" onClick={onSave} />
      </div>
    </div>
  );
}

function GemDetailBody({ gem }: { gem: FriendGem }) {
  const { friends } = useSession();
  const sharer = friends[gem.sharedBy];
  const lovedBy = gem.lovedBy.map((id) => friends[id]);
  const dishes = gem.dishes ?? [];
  const meta = [gem.category, gem.area, `${gem.distanceKm} km`].filter(Boolean).join(' · ');

  return (
    <div className="content-in">
      <div className="gem-detail__collage">
        <img className="gem-detail__photo gem-detail__photo--place" src={gem.photo} alt={gem.name} />
        {dishes[0] ? (
          <img className="gem-detail__photo gem-detail__photo--dish" src={dishes[0].photo} alt={dishes[0].name} />
        ) : null}
      </div>

      <main className="gem-detail__content">
        <div className="gem-detail__title-block">
          <h1 className="gem-detail__title">{gem.name}</h1>
          <p className="gem-detail__meta text-aside">{meta}</p>
        </div>

        {gem.vibes?.length ? (
          <div className="gem-detail__vibes">
            {gem.vibes.map((vibe) => (
              <VibeChip key={vibe} label={vibe} />
            ))}
          </div>
        ) : null}

        <div className="gem-detail__loved-by">
          <AvatarStack people={lovedBy} />
          <span className="gem-detail__loved-by-text">
            {sharer.name} + {gem.lovedBy.length} friends
          </span>
        </div>

        {gem.note ? (
          <section className="gem-detail__note">
            <div className="gem-detail__note-header">
              <Avatar src={sharer.avatar} size={28} alt={sharer.name} />
              <span className="gem-detail__note-name text-title">{sharer.name}</span>
              {gem.visits ? <Badge label={`been ${gem.visits}×`} /> : null}
            </div>
            <p className="gem-detail__note-quote text-quote">“{gem.note}”</p>
          </section>
        ) : null}

        {dishes.length ? (
          <section className="gem-detail__ate">
            <h2 className="gem-detail__ate-title text-subhead">what {sharer.name.toLowerCase()} ate</h2>
            <div className="gem-detail__dishes">
              {dishes.map((dish) => (
                <DishChip key={dish.name} dish={dish.name} photo={dish.photo} />
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
