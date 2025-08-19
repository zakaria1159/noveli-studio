import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'tutorial',
  title: 'Tutorial',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      description: 'Short summary of the tutorial',
      type: 'text',
      rows: 3
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published Date',
      type: 'datetime'
    }),
    defineField({
      name: 'estimatedReadingTime',
      title: 'Estimated Reading Time (minutes)',
      type: 'number',
      validation: Rule => Rule.min(1).max(60)
    }),
    defineField({
      name: 'difficulty',
      title: 'Difficulty Level',
      type: 'string',
      options: {
        list: [
          { title: 'Beginner', value: 'beginner' },
          { title: 'Intermediate', value: 'intermediate' },
          { title: 'Advanced', value: 'advanced' }
        ]
      }
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      description: 'Large image to display at the top of the tutorial',
      type: 'image',
      options: { hotspot: true }
    }),
    defineField({
      name: 'mainImage',
      title: 'Main Image',
      description: 'Primary image for the tutorial (used in listings and if no hero image)',
      type: 'image',
      options: { hotspot: true }
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video URL (optional)',
      type: 'url'
    }),
    defineField({
      name: 'body',
      title: 'Content',
      type: 'array',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', type: 'string', title: 'Alt text' },
            { name: 'caption', type: 'string', title: 'Caption' }
          ]
        }
      ]
    }),
    defineField({
      name: 'sideImages',
      title: 'Side Images',
      description: 'Additional images to display in the sidebar',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          {
            name: 'image',
            title: 'Image',
            type: 'image',
            options: { hotspot: true }
          },
          {
            name: 'alt',
            title: 'Alt Text',
            type: 'string'
          },
          {
            name: 'caption',
            title: 'Caption',
            type: 'string'
          }
        ]
      }]
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      description: 'Categories or topics this tutorial relates to',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' }
    }),
    defineField({
      name: 'relatedTutorials',
      title: 'Related Tutorials',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'tutorial' }]
        }
      ]
    }),
    defineField({
      name: 'seo',
      title: 'SEO Metadata',
      type: 'object',
      fields: [
        { name: 'metaTitle', title: 'Meta Title', type: 'string' },
        { name: 'metaDescription', title: 'Meta Description', type: 'text' },
        {
          name: 'keywords',
          title: 'Keywords',
          type: 'array',
          of: [{ type: 'string' }],
          options: { layout: 'tags' }
        }
      ]
    })
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'excerpt',
      media: 'mainImage'
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle: subtitle || 'No excerpt provided',
        media
      }
    }
  }
})