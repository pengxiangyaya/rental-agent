import axios, { AxiosInstance } from "axios";
import { DEFAULT_LISTING_PLATFORM, RENTAL_API_BASE_URL, RENTAL_USER_ID } from "../config";

export interface HouseSearchParams {
  district?: string;
  area?: string;
  min_price?: number;
  max_price?: number;
  rental_type?: string; // "整租" 或 "合租"
  bedrooms?: string; // "1" 或 "1,2"
  max_subway_dist?: number; // 近地铁可用 800
  commute_to_xierqi_max?: number;
  page?: number;
  page_size?: number;
}

export interface HouseSearchItem {
  house_id: string;
  title: string;
  district: string;
  area: string;
  price: number;
  rental_type: string;
  bedrooms: number;
  subway_distance?: number;
  commute_to_xierqi?: number;
}

export interface HouseSearchResponse {
  code: number;
  message: string;
  data: {
    total: number;
    page: number;
    page_size: number;
    items: HouseSearchItem[];
  };
}

export class RentalApiClient {
  private readonly http: AxiosInstance;

  constructor() {
    this.http = axios.create({
      baseURL: RENTAL_API_BASE_URL,
      timeout: 8000,
      headers: {
        "Content-Type": "application/json",
        "X-User-ID": RENTAL_USER_ID,
      },
    });
  }

  // 每个新 session 建议调用一次
  async resetUserState(): Promise<void> {
    const url = "/api/houses/init";
    await this.http.post(url);
  }

  // /api/houses/by_platform 查询可租房源
  async searchHousesByPlatform(params: HouseSearchParams): Promise<HouseSearchItem[]> {
    const url = "/api/houses/by_platform";
    const resp = await this.http.get<HouseSearchResponse>(url, {
      params: {
        listing_platform: DEFAULT_LISTING_PLATFORM,
        ...params,
      },
    });

    if (resp.data.code !== 0) {
      throw new Error(`house search failed: ${resp.data.message}`);
    }

    return resp.data.data.items || [];
  }

  async rentHouse(houseId: string, listingPlatform = DEFAULT_LISTING_PLATFORM): Promise<any> {
    const url = `/api/houses/${encodeURIComponent(houseId)}/rent`;
    const resp = await this.http.post(url, null, {
      params: { listing_platform: listingPlatform },
    });
    return resp.data;
  }

  async terminateRental(
    houseId: string,
    listingPlatform = DEFAULT_LISTING_PLATFORM,
  ): Promise<any> {
    const url = `/api/houses/${encodeURIComponent(houseId)}/terminate`;
    const resp = await this.http.post(url, null, {
      params: { listing_platform: listingPlatform },
    });
    return resp.data;
  }

  async offlineHouse(
    houseId: string,
    listingPlatform = DEFAULT_LISTING_PLATFORM,
  ): Promise<any> {
    const url = `/api/houses/${encodeURIComponent(houseId)}/offline`;
    const resp = await this.http.post(url, null, {
      params: { listing_platform: listingPlatform },
    });
    return resp.data;
  }
}

