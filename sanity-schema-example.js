/**
 * Sanity CMS Schema Example
 *
 * Copy this to your Sanity Studio schemas folder
 * Location: schemas/product.js
 */

export default {
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Product Name',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      validation: Rule => Rule.required().max(100)
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: Rule => Rule.required().max(300)
    },

    // Pricing
    {
      name: 'price',
      title: 'Pricing',
      type: 'object',
      fields: [
        {
          name: 'amount',
          title: 'Price',
          type: 'number',
          validation: Rule => Rule.required().positive()
        },
        {
          name: 'currency',
          title: 'Currency',
          type: 'string',
          options: {
            list: ['USD', 'EUR', 'GBP']
          }
        },
        {
          name: 'compareAt',
          title: 'Compare At Price',
          type: 'number',
          description: 'Original price (for showing savings)'
        }
      ]
    },

    // Images
    {
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: {
        hotspot: true
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'galleryImages',
      title: 'Gallery Images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true
          }
        }
      ]
    },

    // Benefits
    {
      name: 'benefits',
      title: 'Benefits',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'icon',
              title: 'Icon Name',
              type: 'string',
              description: 'Lucide icon name (e.g., "moon", "brain", "heart")',
              options: {
                list: [
                  { title: 'Moon', value: 'moon' },
                  { title: 'Brain', value: 'brain' },
                  { title: 'Heart', value: 'heart' },
                  { title: 'Zap', value: 'zap' },
                  { title: 'Shield', value: 'shield' },
                  { title: 'Sparkles', value: 'sparkles' }
                ]
              }
            },
            {
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: Rule => Rule.required()
            },
            {
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
              validation: Rule => Rule.required()
            }
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'description'
            }
          }
        }
      ]
    },

    // Timeline
    {
      name: 'timeline',
      title: 'Timeline Steps',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'time',
              title: 'Time Label',
              type: 'string',
              description: 'e.g., "Week 1", "Month 2"',
              validation: Rule => Rule.required()
            },
            {
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: Rule => Rule.required()
            },
            {
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2
            },
            {
              name: 'metrics',
              title: 'Metrics',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    { name: 'label', type: 'string', title: 'Label' },
                    { name: 'value', type: 'string', title: 'Value' }
                  ]
                }
              ]
            }
          ],
          preview: {
            select: {
              title: 'time',
              subtitle: 'title'
            }
          }
        }
      ]
    },

    // Ingredients
    {
      name: 'ingredients',
      title: 'Ingredients',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'name',
              title: 'Ingredient Name',
              type: 'string',
              validation: Rule => Rule.required()
            },
            {
              name: 'scientificName',
              title: 'Scientific Name',
              type: 'string'
            },
            {
              name: 'amount',
              title: 'Amount',
              type: 'string',
              description: 'e.g., "300mg"',
              validation: Rule => Rule.required()
            },
            {
              name: 'image',
              title: 'Image',
              type: 'image'
            },
            {
              name: 'clinicallyStudied',
              title: 'Clinically Studied',
              type: 'boolean',
              initialValue: false
            },
            {
              name: 'benefits',
              title: 'Benefits',
              type: 'array',
              of: [{ type: 'string' }]
            }
          ],
          preview: {
            select: {
              title: 'name',
              subtitle: 'amount',
              media: 'image'
            }
          }
        }
      ]
    },

    // Supplement Facts
    {
      name: 'supplementFacts',
      title: 'Supplement Facts',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'nutrient', type: 'string', title: 'Nutrient' },
            { name: 'amount', type: 'string', title: 'Amount' },
            { name: 'unit', type: 'string', title: 'Unit (mg, g, etc.)' },
            { name: 'dailyValue', type: 'string', title: 'Daily Value %' }
          ]
        }
      ]
    },

    // Reviews
    {
      name: 'reviews',
      title: 'Customer Reviews',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'author', type: 'string', title: 'Author Name' },
            { name: 'avatar', type: 'url', title: 'Avatar URL' },
            {
              name: 'rating',
              type: 'number',
              title: 'Rating',
              validation: Rule => Rule.min(1).max(5)
            },
            { name: 'title', type: 'string', title: 'Review Title' },
            { name: 'content', type: 'text', title: 'Review Content' },
            { name: 'date', type: 'datetime', title: 'Review Date' },
            { name: 'verified', type: 'boolean', title: 'Verified Purchase' }
          ],
          preview: {
            select: {
              title: 'author',
              subtitle: 'title'
            }
          }
        }
      ]
    },

    // SEO
    {
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'SEO Title',
          type: 'string',
          validation: Rule => Rule.max(60)
        },
        {
          name: 'description',
          title: 'SEO Description',
          type: 'text',
          rows: 2,
          validation: Rule => Rule.max(160)
        },
        {
          name: 'keywords',
          title: 'Keywords',
          type: 'array',
          of: [{ type: 'string' }]
        },
        {
          name: 'ogImage',
          title: 'OG Image',
          type: 'image'
        }
      ]
    },

    // Shopify Integration
    {
      name: 'shopify',
      title: 'Shopify',
      type: 'object',
      fields: [
        {
          name: 'productId',
          title: 'Shopify Product ID',
          type: 'string'
        },
        {
          name: 'variantId',
          title: 'Shopify Variant ID',
          type: 'string'
        }
      ]
    }
  ],

  preview: {
    select: {
      title: 'name',
      subtitle: 'tagline',
      media: 'heroImage'
    }
  }
};

/**
 * How to Use:
 *
 * 1. Install Sanity CLI:
 *    npm install -g @sanity/cli
 *
 * 2. Create Sanity project:
 *    sanity init
 *
 * 3. Add this schema to schemas/product.js
 *
 * 4. Import in schemas/schema.js:
 *    import product from './product'
 *    export default createSchema({
 *      name: 'default',
 *      types: schemaTypes.concat([product])
 *    })
 *
 * 5. Query from React:
 *    import { client } from '@/lib/sanity'
 *    const product = await client.fetch(`
 *      *[_type == "product" && slug.current == $slug][0]
 *    `, { slug })
 */
