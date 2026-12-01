import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Archive } from '../../blocks/ArchiveBlock/config'
import { CallToAction } from '../../blocks/CallToAction/config'
import { ComparisonTable } from '../../blocks/ComparisonTable/config'
import { Content } from '../../blocks/Content/config'
import { FAQ } from '../../blocks/FAQ/config'
import { FeatureGrid } from '../../blocks/FeatureGrid/config'
import { FormBlock } from '../../blocks/Form/config'
import { HowToSwitch } from '../../blocks/HowToSwitch/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { Narrative } from '../../blocks/Narrative/config'
import { Options } from '../../blocks/Options/config'
import { PostsCarousel } from '../../blocks/PostsCarousel/config'
import { ProjectRow } from '../../blocks/ProjectRow/config'
import { ProtocolCTA } from '../../blocks/ProtocolCTA/config'
import { StatsShelf } from '../../blocks/StatsShelf/config'
import { Testimonial } from '../../blocks/Testimonial/config'
import { Thesis } from '../../blocks/Thesis/config'
import { WhySwitch } from '../../blocks/WhySwitch/config'
import { DisciplineTiles } from '../../blocks/DisciplineTiles/config'
import { FeatureCard } from '../../blocks/FeatureCard/config'
import { Newsletter } from '../../blocks/Newsletter/config'
import { Reel } from '../../blocks/Reel/config'
import { StatementBanner } from '../../blocks/StatementBanner/config'
import { StudyCards } from '../../blocks/StudyCards/config'
import { TwoUpCards } from '../../blocks/TwoUpCards/config'
import { hero } from '@/heros/config'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [
                CallToAction,
                Content,
                MediaBlock,
                Archive,
                FormBlock,
                WhySwitch,
                Options,
                ComparisonTable,
                HowToSwitch,
                Testimonial,
                FAQ,
                Thesis,
                FeatureGrid,
                StatsShelf,
                PostsCarousel,
                ProtocolCTA,
                Narrative,
                ProjectRow,
                // Colourway homepage sections
                StatementBanner,
                DisciplineTiles,
                Reel,
                FeatureCard,
                StudyCards,
                TwoUpCards,
                Newsletter,
              ],
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: 'Content',
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'carouselFeature',
      type: 'group',
      label: 'Feature carousel',
      admin: {
        description:
          'Optional. Fill this in so the image/copy is ready to paste into a new Carousel Slide (Collections → Carousel Slides) once this page is ready to feature on the homepage.',
        position: 'sidebar',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          label: 'Feature carousel image',
          relationTo: 'media',
        },
        {
          name: 'eyebrow',
          type: 'text',
          admin: { description: 'Category label, e.g. "Email"' },
        },
        {
          name: 'line',
          type: 'textarea',
          admin: { description: 'One-line essayistic caption' },
        },
      ],
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
