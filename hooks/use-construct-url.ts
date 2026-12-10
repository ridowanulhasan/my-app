

export function useConstructUrl(key: string): string {
    return `https://br-long-fire-bi1uzqgu.storage.c-5.ap-southeast-1.aws.neon.tech/${process.env.NEXT_PUBLIC_S3_BUCKET_NAME_IMAGES}/${key}`;
}
