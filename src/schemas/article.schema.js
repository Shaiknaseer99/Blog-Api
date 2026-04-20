import {z} from 'zod';

export const createArticleSchema = z.object({
    body: z.object({
        title: z.string().min(3).max(180),
        content: z.string().min(30),
        author: z.string().min(2).max(100),
        tags: z.array(z.string().min(1).max(30)).optional().default([]),
        published : z.boolean().optional().default(false)
    })
})

export const updateArticleSchema = z.object({
    body: z.object({
        title: z.string().min(3).max(180).optional(),
        content:z.string().min(30).optional(),
        author: z.string().min(2).max(100).optional(),
        tags : z.array(z.string().min(1).max(30)).optional(),
        published: z.boolean().optional()
    })
})

export const articleQuerySchema = z.object({
    query: z.object({
        page: z.coerce.number().int().positive().optional().default(1),
        limit: z.coerce.number().int().positive().max(100).optional().default(10),
        tag : z.string().optional(),
        published: z.enum(['true','false']).optional(),
        search: z.string().optional(),
        sortBy: z.enum(['createdAt','publishedAt','title']).optional().default('createdAt'),
        order: z.enum(['asc','desc']).optional().default('desc')
    }) 
})
