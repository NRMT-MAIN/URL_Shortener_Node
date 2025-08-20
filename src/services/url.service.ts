import { serverConfig } from "../config";
import { CacheRepository } from "../repositories/cache.repository";
import { UrlRepository } from "../repositories/url.repository";
import { InternalServerError, NotFoundError } from "../utils/error/app.error";
import { toBase62 } from "../utils/helper/base62";

export class URLService {
    constructor(
        private readonly urlRepository : UrlRepository , 
        private readonly cacheRepository : CacheRepository){
    }

    async createShortURL(originalUrl : string){
        try {
            const nextId = await this.cacheRepository.getNextId() ; 
            console.log(`Next ID: ${nextId}`);
            const shortUrl = toBase62(nextId) ; 
            
            console.log(`Short URL: ${shortUrl}`);
            const url = await this.urlRepository.create({
                originalURL: originalUrl,
                shortURL : shortUrl
            });

            console.log(`Created URL: ${JSON.stringify(url)}`);
            await this.cacheRepository.setUrlMapping(shortUrl , originalUrl) ; 

            return {
                id : url.id.toString() , 
                shortUrl , 
                originalUrl , 
                fullUrl : `${serverConfig.BASE_URL}/${shortUrl}` , 
                createdAt : url.createdAt , 
                updatedAt : url.updatedAt
            }
        } catch (error) {
            console.error('Error in createShortURL:', error);
            throw new InternalServerError('Failed to create short URL');
        }

    }

    async getOriginalUrl(shortUrl : string) {
        const originalUrl = await this.cacheRepository.getUrlMapping(shortUrl) ; 

        if(originalUrl) {
            await this.urlRepository.incrementClicks(shortUrl) ; 
            return {
                originalUrl , 
                shortUrl
            }
        }

        const url = await this.urlRepository.findByShortUrl(shortUrl) ; 

        if(!url) {
            throw new NotFoundError("Url not found") ; 
        }

        await this.cacheRepository.setUrlMapping(shortUrl, url.originalURL);

        return {
            originalUrl: url.originalURL,
            shortUrl
        }
    }

    async incrementClicks(shortUrl: string) {
        await this.urlRepository.incrementClicks(shortUrl);
        return;
    }
}