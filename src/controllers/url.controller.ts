import { CacheRepository } from "../repositories/cache.repository";
import { UrlRepository } from "../repositories/url.repository";
import { procedure } from "../routers/trpc/context";
import { URLService } from "../services/url.service";
import { z } from "zod"
import { InternalServerError } from "../utils/error/app.error";
import { NextFunction, Request, Response } from "express";

const urlService = new URLService(new UrlRepository() , new CacheRepository()) ; 

export const urlHandeler = {
    create : procedure
    .input(
        z.object({
            originalUrl : z.string()
        })
    )
    .mutation(async ({ input }) => {
        try {
            console.log(input.originalUrl)
            const result = await urlService.createShortURL(input.originalUrl);
            return result;
        } catch (error) {
            console.error('Error in createShortURL:', error);
            throw new InternalServerError('Failed to create short URL');
        }
    }) , 

    getOriginalUrl: procedure
    .input(z.object({
        shortUrl: z.string().min(1, 'Short URL is required')
    }))
    .query(async ({ input }) => {
        try {
            const result = await urlService.getOriginalUrl(input.shortUrl);
            return result;
        } catch (error) {
            console.error('Error in getOriginalURL:', error);
            throw new InternalServerError('Failed to get original URL');
        }
    })
}

export const redirectHandeler = async (req: Request, res: Response, next: NextFunction) => {
    const { shortUrl } = req.params;

    const url = await urlService.getOriginalUrl(shortUrl);

    if(!url) {
        res.status(404).json({
            success: false,
            message: 'URL not found'
        });
        return;
    }

    await urlService.incrementClicks(shortUrl);

    res.redirect(url.originalUrl);

}

