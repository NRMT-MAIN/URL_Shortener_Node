import { IUrl, Url } from "../models/url.model";


export interface CreateUrl {
    originalURL: string ;
    shortURL: string ; 
}

export interface UrlStats {
    id: string;
    originalUrl: string;
    shortUrl: string;
    clicks: number;
    createdAt: Date;
    updatedAt: Date;
}

export class UrlRepository {
    async create(data: CreateUrl): Promise<IUrl> {
        const url = new Url(data);
        return await url.save();
    }

    async findByShortUrl(shortUrl: string): Promise<IUrl | null> {
        return await Url.findOne({ shortUrl }); 
    }

    async findAll() {
        const urls = await Url.find().select({
            _id: 1,
            originalURL: 1,
            shortURL: 1,
            clicks: 1,
            createdAt: 1,
            updatedAt: 1
        }).sort({ createdAt: -1 });

        return urls.map(url => ({
            id: url._id?.toString() || '',
            originalUrl: url.originalURL,
            shortUrl: url.shortURL,
            clicks: url.clicks,
            createdAt: url.createdAt,
            updatedAt: url.updatedAt
        }));
    }

    async incrementClicks(shortUrl: string): Promise<void> {
         await Url.findOneAndUpdate(
            { shortUrl },
            { $inc: { clicks: 1 } }
        );
        return;
    }

    async findStatsByShortUrl(shortUrl: string): Promise<UrlStats | null> {
        const url = await Url.findOne({ shortUrl }).select({
            _id: 1,
            originalURL: 1,
            shortURL: 1,
            clicks: 1,
            createdAt: 1,
            updatedAt: 1
        });

        if (!url) return null;

        return {
            id: url._id?.toString() || '',
            originalUrl: url.originalURL,
            shortUrl: url.shortURL,
            clicks: url.clicks,
            createdAt: url.createdAt,
            updatedAt: url.updatedAt
        }
    }
}