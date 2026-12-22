export const REPOSITORY = "https://github.com/vskstudio/naht"

export const doc = (slug: string, anchor?: string) =>
    anchor ? `#/docs/${slug}#${anchor}` : `#/docs/${slug}`
