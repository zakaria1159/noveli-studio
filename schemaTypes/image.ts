// schemas/image.ts
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'image',
  title: 'Image',
  type: 'image',
  options: {
    hotspot: true, // Enables the hotspot UI for selecting what area of an image to crop
  },
  fields: [
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
      description: 'Caption displayed below the image',
    }),
    defineField({
      name: 'alt',
      title: 'Alternative text',
      type: 'string',
      description: 'Important for SEO and accessibility',
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'attribution',
      title: 'Attribution',
      type: 'string',
      description: 'Credit the original source of the image if needed',
    }),
  ],
  preview: {
    select: {
      title: 'caption',
      subtitle: 'alt',
      media: 'asset',
    },
  },
})