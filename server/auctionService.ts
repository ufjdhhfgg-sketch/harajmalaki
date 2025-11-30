import { Auction, Category, Condition, Governorate, MaterialType } from '@/types/auction';

class AuctionService {
  private baseUrl = '/api/auctions';

  async getAuctions(): Promise<Auction[]> {
    // محاكاة للبيانات - استبدل بـ API حقيقي
    return Promise.resolve([]);
  }

  async createAuction(auction: Omit<Auction, 'id'>): Promise<Auction> {
    const response = await fetch(this.baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(auction),
    });
    return response.json();
  }

  async updateAuction(id: number, auction: Partial<Auction>): Promise<Auction> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(auction),
    });
    return response.json();
  }

  async deleteAuction(id: number): Promise<void> {
    await fetch(`${this.baseUrl}/${id}`, {
      method: 'DELETE',
    });
  }
}

export const auctionService = new AuctionService();