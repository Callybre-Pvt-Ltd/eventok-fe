import { ArrowRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { photography } from '@/design-system/tokens/photography';
import { photoProps } from '@/utils/images';
import {
  ChooseLabel,
  EditorialGrid,
  Eyebrow,
  GridHeaderMeta,
  LeftColumn,
  MiniLabel,
  MiniThumb,
  MiniTileCard,
  MiniTileGrid,
  ShowcaseInner,
  ShowcaseSection,
  SplitLayout,
  StoryCircleBtn,
  StoryContent,
  StoryDesc,
  StoryEyebrow,
  StoryImg,
  StoryScrim,
  StoryText,
  StoryTile,
  StoryTitle,
  Title,
} from './styled';

const WEDDING_TILES = [
  {
    label: 'Mandap Decoration',
    img: photography.hero.wedding,
    to: `${ROUTES.SHOP}?event=wedding&q=mandap`,
  },
  {
    label: 'Stage Decoration',
    img: photography.weddings[0],
    to: `${ROUTES.SHOP}?event=wedding&q=stage`,
  },
  {
    label: 'Engagement Decor',
    img: photography.weddings[1],
    to: '/category/engagement-ring-ceremony',
  },
  {
    label: 'Haldi',
    img: photography.weddings[2],
    to: '/category/haldi-mehendi',
  },
  {
    label: 'Mehndi',
    img: photography.weddings[3],
    to: '/category/haldi-mehendi',
  },
  {
    label: 'Floral Decor',
    img: photography.gallery[1],
    to: '/category/floral-decor',
  },
  {
    label: 'Entry Gate',
    img: photography.gallery[2],
    to: '/category/entrance-welcome-gate',
  },
  {
    label: 'Photography',
    img: photography.gallery[0],
    to: '/category/photography-videography',
  },
];

const EDITORIAL_STORIES = [
  {
    title: 'Pre Wedding',
    desc: 'Beautiful celebrations before the big day',
    img: photography.gallery[0],
    to: `${ROUTES.SHOP}?event=wedding&q=pre`,
    accent: true,
  },
  {
    title: 'Wedding Day',
    desc: 'Elegant setups for your wedding ceremony',
    img: photography.gallery[4],
    to: `${ROUTES.SHOP}?event=wedding`,
    accent: false,
  },
  {
    title: 'Post Wedding Day',
    desc: 'Graceful setups for post-wedding warmth',
    img: photography.gallery[5],
    to: `${ROUTES.SHOP}?event=wedding&q=floral`,
    accent: false,
  },
  {
    title: 'Reception',
    desc: 'Celebrate the start of your forever',
    img: photography.weddings[0],
    to: `${ROUTES.SHOP}?event=wedding&q=reception`,
    accent: false,
  },
];

export function FeaturedShowcase() {
  return (
    <ShowcaseSection>
      <ShowcaseInner>
        <SplitLayout>
          <LeftColumn>
            <Eyebrow>Wedding Services</Eyebrow>
            <Title>Everything for Your Perfect Wedding</Title>
            <GridHeaderMeta>
              <ChooseLabel>Choose a service</ChooseLabel>
            </GridHeaderMeta>

            <MiniTileGrid>
              {WEDDING_TILES.map(tile => (
                <MiniTileCard key={tile.label} to={tile.to}>
                  <MiniThumb
                    {...photoProps(tile.img, 'thumb')}
                    alt={tile.label}
                    loading="lazy"
                  />
                  <MiniLabel>{tile.label}</MiniLabel>
                </MiniTileCard>
              ))}
            </MiniTileGrid>
          </LeftColumn>

          <EditorialGrid>
            {EDITORIAL_STORIES.map(story => (
              <StoryTile key={story.title} to={story.to}>
                <StoryImg
                  {...photoProps(story.img, 'half')}
                  alt={story.title}
                  loading="lazy"
                />
                <StoryScrim />
                <StoryContent>
                  <StoryText>
                    <StoryEyebrow>Explore</StoryEyebrow>
                    <StoryTitle>{story.title}</StoryTitle>
                    <StoryDesc>{story.desc}</StoryDesc>
                  </StoryText>
                  <StoryCircleBtn>
                    <ArrowRight size={15} />
                  </StoryCircleBtn>
                </StoryContent>
              </StoryTile>
            ))}
          </EditorialGrid>
        </SplitLayout>
      </ShowcaseInner>
    </ShowcaseSection>
  );
}
